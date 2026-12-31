# Les outils maison

Un **outil maison** est un script Python à vous, exécuté dans un conteneur Docker, que les agents et les étapes « Outil » appellent. Il sert à ce qu'un modèle de langage fait mal : un calcul exact, une règle métier, la lecture d'une base. Docker est nécessaire pour construire et exécuter un outil ; un pipeline sans outil n'en a pas besoin.

La rubrique **Outils** (`Ctrl+7`) liste les outils. Chacun a trois onglets : **Définition**, **Essai**, **Relecture et activation**.

## Le contrat

- Les paramètres arrivent en **JSON sur l'entrée standard**.
- Le résultat est **un seul objet JSON sur la sortie standard**, sans autre texte, et d'au plus 1 Mio.
- Les messages vont sur la **sortie d'erreur**.
- Un code de sortie différent de 0, un JSON illisible, un résultat hors de son schéma ou un délai dépassé donnent une erreur, avec les 20 dernières lignes de la sortie d'erreur. Sous Windows (moteur WSL), un **délai dépassé** ne rapporte pas la sortie d'erreur : seul le délai est signalé.

Un outil se définit par un nom (2 à 48 caractères : minuscules sans accent, chiffres et `_`, en commençant par une lettre ; les noms des outils de la plateforme sont refusés), une description, un schéma des paramètres, un schéma du résultat, le script `main.py`, d'éventuels autres fichiers, des bibliothèques et des accès.

## Un exemple : `doubler`

Schéma des paramètres :

```json
{ "type": "object", "required": ["n"], "properties": { "n": { "type": "integer" } } }
```

Schéma du résultat :

```json
{ "type": "object", "required": ["double"], "properties": { "double": { "type": "integer" } } }
```

`main.py` :

```python
import json
import sys

params = json.load(sys.stdin)
print("calcul en cours", file=sys.stderr)
print(json.dumps({"double": params["n"] * 2}))
```

Avec `{"n": 21}`, le résultat est `{"double": 42}`.

## Bibliothèques et versions figées

Les outils partent de l'image `python:3.12-slim` et tournent sous un compte non administrateur. Les bibliothèques à installer s'écrivent comme dans un `requirements.txt`, sans options (`-r`, `--index-url`…) ni commentaires.

L'essai comme l'activation partent de cette image désignée par son **empreinte de registre** : une étiquette `python:3.12-slim` fabriquée ou remplacée sur la machine, sans empreinte, est refusée.

À l'**activation**, la plateforme construit l'image, puis **fige** l'image de base (par son empreinte) et la version de chaque bibliothèque installée. Les reconstructions suivantes reprennent ces versions. La construction a besoin du réseau.

Durée d'une exécution : 120 s par défaut (1 s à 1 h). Mémoire : 1024 Mo par défaut (64 à 16 384).

## Réseau et secrets

**Le réseau est coupé par défaut.** Ouvert, l'outil joint internet, le réseau local et la machine du moteur Docker.

Les **secrets** se déclarent par leur nom (`BASE_URL`, `CLE_API`…) dans la liste « Secrets » de la rubrique ; leur valeur se saisit à part et ne ressort jamais. Un nom compte 2 à 64 caractères : majuscules sans accent, chiffres et `_`, en commençant par une lettre. Sont réservés au système, et refusés : `PATH`, `HOME`, `WSLENV`, `WSL_UTF8`, et les noms commençant par `DOCKER_`, `LD_`, `PYTHON` ou `SYSTEMROOT`. Un outil ne reçoit que ceux qu'il demande, en **variables d'environnement**. Les valeurs ne figurent ni dans un paquet, ni dans un export, ni dans la ligne de commande de Docker.

Les valeurs des secrets sont masquées (`***`) dans le résultat et dans la sortie d'erreur ; la sortie n'est alors pas montrée en direct. Ce masquage a des limites : une valeur de moins de 4 caractères, ou transformée par le script (base64, encodage d'URL…), n'est pas reconnue.

> **Un outil qui demande des secrets ne tourne pas tant que Docker est ouvert aux agents.** Un agent à qui Docker est ouvert peut lire les secrets des conteneurs en cours (`docker inspect` suffit), même ceux d'outils qu'il n'a pas le droit d'appeler ; le masquage n'y change rien. La plateforme refuse donc de lancer l'outil, avec un message qui dit quoi faire : fermer Docker aux agents dans les Paramètres, ou retirer les secrets de l'outil.

## Joindre une base de la machine

Avec le réseau ouvert, la machine du moteur s'appelle **`host.docker.internal`** depuis le conteneur (par exemple `postgresql://…@host.docker.internal:5432/base`). `localhost` désigne le conteneur lui-même.

Le nom ne suffit pas, la base doit aussi accepter la connexion :

- **Windows** : le pare-feu doit autoriser l'entrée depuis le réseau de WSL. Lors de l'essai sur un poste Windows, un conteneur joignait un programme que le pare-feu autorisait, mais pas un PostgreSQL qui écoutait sur toutes les adresses (la connexion expirait). Il faudra vraisemblablement une règle entrante sur le port de la base, limitée à l'interface WSL, et autoriser la plage `172.16.0.0/12` dans `pg_hba.conf` : ces deux réglages n'ont pas été essayés. La plateforme n'en change aucun.
- **Linux** (non essayé) : la connexion arrive par le pont de Docker. Une base qui n'écoute que sur `127.0.0.1` (le réglage par défaut de PostgreSQL) ne sera pas joignable : elle doit écouter aussi sur l'adresse du pont.

## Dossier de données

Un outil peut déclarer un **dossier de données**, monté dans **`/data`** : un modèle entraîné, une table de référence. Plusieurs outils peuvent partager le même dossier, en lecture ou en écriture.

- **Un seul écrivain à la fois** : les autres attendent leur tour.
- Un écrivain travaille sur une **copie**, publiée d'un bloc à la fin. Un lecteur voit toujours une version complète.
- Un outil qui **échoue** (ou dépasse son délai) ne publie rien.
- Un outil qui réussit mais rend **`"publier": false`** dans son résultat ne publie pas non plus : pour garder l'ancien modèle quand le nouveau est moins bon, par exemple.
- La plateforme garde la version actuelle et la précédente. Dans la plateforme, le bouton **Restaurer la version précédente** de l'outil revient en arrière ; le même bouton annule ce retour. Dans une application exportée, le bouton s'appelle **Revenir aux données du…** (date et taille de la version précédente).
- Un **essai ne publie jamais**. Pour créer les premières données, activez l'outil puis lancez-le dans un pipeline.

Chaque écriture double la place du dossier le temps de la copie. Les verrous valent dans un seul processus : ne faites pas travailler deux Agentorium (bureau et serveur) sur le même dossier de données.

Une étape qui écrit et qu'on rejoue (nouvelles tentatives, boucle, reprise d'une exécution) **écrit de nouveau**.

## Essayer, relire, activer

Un outil **ne s'exécute jamais pour un agent, une étape ou une application tant qu'il n'est pas activé**.

- **Essayer** (onglet Essai) lance la version enregistrée, active ou non, après affichage de ses accès. C'est la seule exécution possible d'un outil inactif, et seule une personne peut la demander.
- **Relire** montre la description, les accès, le script, les fichiers, les bibliothèques et les schémas. Les caractères cachés ou trompeurs sont signalés, et refusés à l'enregistrement.
- **Activer** vaut pour la version relue. **Toute modification** (une lettre du script, un fichier, une bibliothèque, un secret, le réseau, la description) **désactive** l'outil. Revenir **exactement** à la version activée le **réactive**, sans nouvelle relecture (sauf si la modification vient d'une proposition de l'Assistant).

L'[Assistant](assistant.md) peut **proposer** un outil (bouton *Rédiger avec l'Assistant*) : il arrive inactif, et l'Assistant ne peut ni l'activer, ni l'essayer, ni remplacer un outil qu'il n'a pas proposé.

Dans un [espace d'équipe](equipe.md), activer, gérer les secrets et restaurer des données sont réservés aux administrateurs ; de même pour essayer un outil qui a des secrets, le réseau, des bibliothèques ou un dossier de données, et pour construire un outil qui a des bibliothèques.

## S'en servir dans un pipeline

### Par un agent

Cochez l'outil dans les **outils autorisés** de l'agent. Le modèle choisit les paramètres et reçoit le résultat présenté comme une donnée calculée. Un agent qui a « tous les outils » reçoit les outils actifs si Docker répond. Un outil actif **nommé en toutes lettres** dans la consigne ou dans un skill de l'agent lui est aussi accordé, sans être coché.

### Par une étape « Outil »

L'étape appelle l'outil **sans modèle**. Chaque paramètre est un [gabarit](reference.md#gabarits-des-nœuds-sans-ia) (`{{param.nom}}`, `{{sortie.champ}}`…), converti dans le type que le schéma attend. La sortie de l'étape est le JSON du résultat. Les outils interdits, les confirmations et le masquage des [garde-fous](tutoriels/10-equipe-complexe.md#la-validation-humaine-pas-à-pas) du pipeline s'appliquent comme à un appel d'agent.

### Reprendre un chiffre exact après un agent

Un agent qui recopie un résultat peut changer un chiffre. `{{sortie.champ}}` lit la sortie de **l'étape précédente** : si c'est un agent, c'est sa réponse. Pour le résultat de l'outil lui-même, nommez l'étape :

```
{{sortie:NomOutil:champ}}
```

`NomOutil` est le nom de **l'étape** « Outil » dans le pipeline (pas forcément celui de l'outil). Ajoutez `|json` pour insérer un littéral JSON, avec ses guillemets quand c'est un texte.

Exemple : une étape « Outil » nommée *Calcul*, un agent *Commentaire*, puis une transformation qui rend la réponse finale :

```
{"double": {{sortie:Calcul:double|json}}, "commentaire": {{sortie|json}}}
```

`double` vient de l'outil, `commentaire` du texte de l'agent.

Dans un pipeline qui a une étape « Outil » (lui, son parent ou un sous-pipeline), ces variables lisent les sorties enregistrées par le moteur : un titre « # Sortie de … » écrit par un agent ou glissé dans la demande ne les trompe pas. Cette protection ne couvre pas un pipeline où l'outil n'est appelé **que par un agent** : si un chiffre doit être exact, passez par une étape « Outil ».

## S'en servir dans le chat d'une base de connaissance

Tout outil maison **activé et en lecture seule** est utilisable dans *Connaissance & Chat* : posez la question, l'agent appelle l'outil utile et montre l'appel sous sa réponse. « Outils du chat », au-dessus des bases, donne la liste pour l'agent choisi et dit pourquoi les autres n'y sont pas.

- Un outil sans réseau ni secret est proposé d'office.
- Un outil en lecture qui utilise le **réseau** ou un **secret** doit être coché dans les outils de l'agent (Studio).
- Avec un modèle **local** (Ollama), cochez aussi l'outil : certains de ces modèles refusent les outils, et le chat échouerait.
- Un outil qui **écrit des données**, qu'une règle interdit, ou qui demande l'accord d'une personne n'est jamais proposé.

À l'export du chat en application, choisissez les outils à emporter : ceux cochés pour l'agent le sont déjà. Un outil emporte son dossier de données et demande Docker sur la machine de l'application.

## Quand Docker manque

Un pipeline dont une étape ou la liste d'outils d'un agent nomme un outil maison **refuse de démarrer** si l'outil n'est pas activé ou si Docker ne répond pas, et dit quoi faire. Le **bilan de santé** (Connecteurs & Paramètres → Espace → Bilan de santé) a une ligne « Outils maison » : nombre d'outils actifs et réponse de Docker.

- **Windows** : Agentorium utilise son propre moteur, sous WSL, sans Docker Desktop (bilan de santé → *Installer Docker*). Son disque est le fichier `moteur-docker\disque\ext4.vhdx` du dossier de données. La plateforme tient elle-même sa place : toutes les six heures au plus, pendant qu’elle tourne, elle supprime :
  - les images sans usage depuis 7 jours, et au bout d’**un jour** une version d’outil remplacée par une plus récente ; pour un outil qui existe, seule sa **dernière version construite** est toujours gardée, et une image effacée est reconstruite, à l’identique, si elle resert ;
  - les conteneurs arrêtés et les volumes sans nom ;
  - le cache de construction de plus d'une semaine, et au-delà de 2 Go.

  Elle rend ensuite la place libérée à Windows. S’il reste plus de 4 Go de place vide que Windows n’a pas reprise (libérée avant que le disque sache la rendre), elle tente de la reprendre en tâche de fond : elle remplit puis vide la place libre de la machine, sans jamais laisser moins de 5 Go libres sur `C:`, ce qui peut durer plusieurs dizaines de minutes et se fait au plus une fois par semaine. Le gain n’est pas toujours complet. Rien de ce que la machine contient n’est supprimé. **Nettoyer le moteur** (Connecteurs & Paramètres → Espace → Espace disque) fait le même nettoyage tout de suite. Activer une nouvelle version d'un outil retire les images de ses anciennes versions ; supprimer un outil retire les siennes.
- **Linux** : le Docker de la machine, installé et démarré, utilisable par le compte qui lance Agentorium.
- **Agentorium dans un conteneur** : voir [le mode serveur](serveur.md#les-outils-maison-sur-un-serveur).

## Paquets et applications exportées

Un [paquet](export-import.md) emporte les outils d'un pipeline, qui arrivent **inactifs**. Une [application autonome](application-pipeline.md#outils-maison) garde leur activation.

## Ce qui a été essayé

L'exécution réelle (entrée et sorties, variables, délai, construction, versions figées, dossier de données, masquage) a été essayée sous **Windows avec le moteur WSL de la plateforme**. **N'ont pas été essayés avec un vrai Docker** : Linux, Agentorium dans un conteneur, une application exportée qui exécute un outil, et le parcours complet depuis l'interface.

## Le dossier de dépôt

Un outil peut aussi arriver sous forme de **fichier**, sans passer par l'écran.

| Installation | Dossier |
|---|---|
| Serveur | `outils-deposes` dans le dossier de données |
| Poste | le dossier `outils` de l'installation s'il est inscriptible, sinon `outils-deposes` dans les données |
| Les deux | la variable `AGENTORIUM_TOOLS_DIR` remplace ces emplacements |

- Le dossier est relu toutes les 3 secondes. Fichiers acceptés : `.py` (avec, si besoin, une première ligne `# agentorium: {json}`) ou `.json`, 2 Mo au plus.
- Un outil déposé arrive **inactif** : il faut l'activer. **Modifier le fichier le désactive** ; retirer le fichier supprime l'outil (une copie part dans `corbeille`).
- Les outils créés dans l'application y sont écrits aussi. Sur un poste, **Ouvrir le dossier** y conduit.
- Une application exportée ne surveille pas ce dossier.

## Importer, exporter, construire

- **Importer** un `.json` ou un `.py` : l'outil arrive inactif. **Exporter** écrit `<nom>.outil.json`, sans les secrets, les données ni l'activation.
- **Compiler** vérifie la syntaxe seulement. **Construire sans activer** prépare l'image sans donner l'outil aux agents. **Désactiver** le retire.
- **Empreinte de cette version** et **Versions figées des bibliothèques** disent exactement ce qui a été activé.

## Les outils dans le chat de connaissance

Le panneau **Outils du chat** liste ce que le chat peut utiliser, et la raison d'un refus.

- Un outil qui ne fait que lire, sans réseau ni secret, est proposé, non coché.
- Un outil avec réseau ou secret, ou tout outil quand le chat tourne sur un modèle local, doit être coché.
- Un outil qui écrit n'est jamais proposé.
