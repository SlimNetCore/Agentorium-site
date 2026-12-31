# Lancer un pipeline

Cette page décrit toutes les façons de faire travailler un pipeline : à la main depuis le Studio, avec des fichiers joints, par un déclencheur ou par l'API. Elle explique aussi ce qu'on voit pendant l'exécution et comment l'arrêter, la reprendre ou la relancer.

## Lancer depuis le Studio

<div class="ag-fig">

![La fenêtre Lancer](images/studio-lancer.png)

*La fenêtre « Lancer » : titre, entrée, fichiers joints, pas à pas, estimation et avertissements.*
</div>


1. Choisissez le pipeline. S'il a des [instances](instances.md), affichez l'onglet de celle à lancer : **c'est l'onglet affiché qui décide**, la fenêtre de lancement ne propose pas de choix.
2. Cliquez sur **Lancer**.
3. Remplissez la fenêtre, puis **Exécuter**.

Le bouton **Lancer** est grisé tant que le pipeline n'a aucun agent. Un pipeline dont l'interrupteur **Actif** est éteint est refusé.

### La fenêtre « Lancer »

| Champ | Rôle |
|---|---|
| **Titre de la tâche** | le nom de l'exécution dans le suivi ; vide, elle s'appelle « Exécution manuelle » |
| **Entrée (ticket, besoin…)** | la demande, en texte libre |
| **Fichiers joints** | voir plus bas |
| **Paramètres** | ceux que le pipeline déclare ; ce qui manque est listé sous « À compléter » |
| **Pas à pas** | pause avant chaque agent, pour voir et corriger sa consigne |

Sous les champs :

- une **estimation** du coût en jetons, d'après les dernières exécutions réussies. Pour un pipeline jamais lancé, elle n'existe pas encore ;
- les **contrôles avant lancement** : une ligne ✖ signale une erreur, une ligne ⚠ un avertissement. Avec une erreur, le bouton devient **Exécuter quand même**.

Il faut un texte d'entrée ou au moins un paramètre pour lancer : des fichiers joints seuls ne suffisent pas.

> Sur une instance, l'estimation et les contrôles sont calculés d'après le mode du pipeline, pas d'après celui de l'instance.

### Joindre des fichiers

Bouton **Joindre des fichiers**, ou glissez-les dans la fenêtre, ou collez-les dans le champ d'entrée.

| | |
|---|---|
| Nombre | 10 fichiers au plus |
| Taille | 20 Mo par fichier, réglable jusqu'à 300 Mo (Paramètres → Quotas et autonomie) ; 350 Mo pour l'ensemble ; un fichier vide est refusé |
| Types | tous |

**Ce que les agents en font.** Les fichiers sont copiés dans le dossier de travail de l'exécution, sous `entrees`, avant le premier agent. La consigne indique où ils sont et cite leur texte : 8 000 caractères par fichier, 24 000 en tout. Au-delà, pour un gros fichier (texte de plus de 2 Mo, PDF ou document Office de plus de 20 Mo) et pour une image, l'agent doit ouvrir le fichier lui-même.

**Confidentialité.** Le texte cité fait partie de la consigne : il passe par les mêmes [garde-fous](securite.md) que le reste avant de partir vers un modèle. Les secrets y sont masqués par défaut ; en mode strict, une donnée détectée bloque l'envoi. Le fichier sur le disque, lui, est copié tel quel.

> Un fichier refusé (trop gros, vide, trop nombreux) est signalé en rouge sous la liste des fichiers joints, par « Non joint : … », qu'il ait été choisi, déposé ou collé.

## Pendant l'exécution

### Sur le canevas

Avec l'interrupteur **Supervision live** allumé, chaque agent montre son état : en cours, en attente, terminé, erreur, avec ses jetons et son coût (précédé de `~` tant que c'est une estimation).

- Dans une **boucle**, une **revue** ou un **dialogue**, seul l'agent qui travaille à ce tour est allumé. Le badge « passage n » compte ses passages.
- Sous un agent au travail : **Console** et **Chat**.
- Les [sous-agents](sous-agents.md) apparaissent en pastilles sous leur agent.

En **mode harnais**, un nœud « Orchestrateur Agentorium » s'affiche tant que l'exécution est active. En mode **graphe fixe**, il n'y a pas d'orchestrateur : chaque agent travaille dans l'ordre des liens.

### La console d'un agent

Elle montre l'état de l'agent, ses jetons, sa tâche, ses fichiers et son journal horodaté. Boutons : **Arrêter l'agent** et **Pause** (cet agent seulement), **Reprendre l'agent**, **Tout arrêter**. Un lien ouvre l'exécution complète dans « Suivi des agents ».

Les consoles ouvertes sont propres à chaque pipeline et à chaque instance : on retrouve les siennes en y revenant.

### Le chat avec un agent au travail

Un message passe avant tout : l'agent s'interrompt le temps de répondre, puis **reprend aussitôt**. Pour le retenir, utilisez **Pause**.

Les ordres sont exécutés, et non pas seulement transmis au modèle :

| Vous écrivez | Ce qui se passe |
|---|---|
| « Arrête », « Stop », « Rends la main », « Termine » | l'action en cours est abandonnée et il n'utilise plus d'outil : il rédige sa réponse avec ce qu'il a, et la suite du pipeline continue |
| « Passe à l'étape de test », « Saute la vérification » | l'action en cours est abandonnée et la demande est appliquée |

Écrit à l'orchestrateur, l'ordre vaut pour les agents qu'il a lancés : avec « passe à… », ils rendent d'abord ce qu'ils ont, puis il enchaîne. Une autre tournure (« c'est bon, laisse tomber ») est lue par le modèle, qui peut déclencher les mêmes commandes : son jugement compte alors, et un petit modèle peut se tromper. « Arrête de relancer les tests » reste une consigne, pas un arrêt. Pour couper un agent **sans attendre de réponse**, utilisez le bouton **Arrêter l'agent**. Un agent que vous avez arrêté ou renvoyé n'est pas redemandé par l'orchestrateur tant que vous ne lui écrivez pas de nouveau.

### Le panneau de droite

Trois onglets : **Inspecteur**, **Activité** et **Échanges**.

### Les demandes des agents

Quand un agent attend une personne, la demande apparaît sur le canevas (« n demande(s) en attente ») et, partout dans l'application, dans **Validations**.

| Demande | Réponses |
|---|---|
| Une question de l'agent | **Répondre**, ou **Laisser l'agent décider** |
| Un accord pour une action sensible | **Autoriser**, **Autoriser pour la session**, **Refuser** |
| Une validation d'étape | **Approuver**, après modification si besoin, ou **Rejeter et faire corriger** |
| Le pas à pas | **Pas suivant**, **Continuer**, **Arrêter** |

## Arrêter, reprendre, relancer

| Bouton | Où | Effet |
|---|---|---|
| **Pause** / **Reprendre** | barre du Studio | tout le pipeline ; l'action en cours se termine d'abord |
| **Arrêter tout** | barre du Studio | l'exécution s'arrête ; ce qui est fait est gardé |
| **Tout arrêter** | console d'un agent | idem |
| **Arrêter l'agent** | console d'un agent, chat (bouton rouge) | cet agent et ceux qu'il a lancés ; les autres continuent. En graphe fixe, les agents qui attendent sa réponse ne démarrent pas. Il se reprend par **Reprendre l'agent** |
| **Arrêter** | Suivi des agents | idem, y compris pour une exécution en attente |
| **Reprendre** | Suivi des agents, exécution en échec ou arrêtée | seuls les agents non terminés repartent |
| **Relancer à l'identique** | barre du Studio, Suivi des agents | une nouvelle exécution : même demande, mêmes paramètres, mêmes fichiers joints, sur la configuration actuelle |
| **Réparer avec l'Assistant** | Suivi des agents, exécution en échec | ouvre l'Assistant sur l'échec |
| **Rejouer** | barre du Studio | rejoue une exécution passée sur le canevas ; **rien n'est exécuté** |

> « Pause » et « Arrêter tout » sont dans la barre du Studio pendant toute exécution du pipeline affiché, en mode graphe comme en mode harnais.

**Relancer à l'identique** reprend la dernière exécution de l'onglet affiché. Si ses fichiers joints ont été nettoyés entre-temps, la relance est refusée et la fenêtre « Lancer » s'ouvre, déjà remplie : joignez de nouveau les fichiers.

## Plusieurs exécutions à la fois

Plusieurs pipelines, ou plusieurs instances, peuvent tourner en même temps. Le nombre est fixé par **Pipelines exécutés en parallèle** (4 au départ), dans **Quotas et autonomie**. Au-delà, une exécution reste **En attente** jusqu'à ce qu'une place se libère ; aucun rang dans la file n'est affiché.

Chaque pipeline garde son canevas, son orchestrateur et ses consoles.

## Lancer sans cliquer : les déclencheurs

Dans le Studio, bouton **Déclencheur**. Le pipeline doit être **Actif**, et l'application ouverte (ou gardée en arrière-plan), ou le serveur en marche.

| Type | À savoir |
|---|---|
| **Manuel uniquement** | aucun lancement automatique |
| **Planifié** | « Toutes les (minutes) » et/ou « chaque jour à » une heure ; la consigne est celle écrite dans le déclencheur |
| **Nouveau fichier dans un dossier** | regardé toutes les 20 secondes ; pas les sous-dossiers ; les fichiers déjà présents sont ignorés |
| **Webhook** | une requête HTTP avec un jeton obligatoire ; le corps de la requête devient la demande |
| **Message dans un canal Slack** | lu une fois par minute. Après un arrêt, les messages arrivés entre-temps partent aussi, 20 par passage au plus et les plus anciens d'abord. Au-delà de 2 000 messages en attente, les plus anciens ne sont pas lus et la fenêtre du déclencheur le dit |
| **Message dans un canal Microsoft Teams** | comme Slack, avec 1 000 messages au plus |
| **E-mail reçu (IMAP)** | relevé une fois par minute ; les pièces jointes sont ignorées |
| **Tickets Jira (JQL)** | lus une fois par minute, 50 au plus à la fois ; un ticket déjà traité n'est pas relancé. Si la requête peut en rendre davantage, triez-la (`ORDER BY created DESC`) ou restreignez-la |
| **Nouvelle ligne dans une base de données** | requête `SELECT` lue une fois par minute, sans rien modifier ; 20 exécutions au plus par passage au départ ; une ligne modifiée compte comme nouvelle ([détail](studio.md#déclencheurs)) |

Quand le dernier passage d'un déclencheur a échoué (dossier absent, jeton refusé, Jira injoignable), la fenêtre **Déclencheur** en donne la raison.

Si un paramètre obligatoire n'a pas de valeur par défaut utilisable, la fenêtre prévient : « Ce déclencheur sera refusé ».

> Un lancement par déclencheur **ne vérifie pas l'espace disque** et n'est imputé au budget d'aucun membre.

## Lancer par l'API

Sur un [serveur d'équipe](serveur.md) :

```
POST /api/pipelines/{id ou nom}/runs
{"input": "…", "title": "…", "params": {…}, "instance": "…", "wait": false}
```

`instance` accepte l'identifiant ou le nom de l'instance. Cette route n'accepte pas de fichiers joints.

Dans une [application exportée](application-pipeline.md), la route `POST /api/run` accepte, elle, des fichiers.

## Essayer un agent seul

Dans la fiche d'un agent, **Tester** ouvre le **banc d'essai** : une consigne d'essai, puis **Lancer l'essai**. On peut y comparer deux réglages côte à côte. Ces essais n'apparaissent dans le suivi que sous le filtre « Essais d'agent », et ne sont pas annoncés dans les canaux de notification.

## Faire lancer par l'Assistant

L'Assistant peut lancer un pipeline, y compris dans une instance précise : demandez-le-lui. Voir [L'Assistant](assistant.md).
