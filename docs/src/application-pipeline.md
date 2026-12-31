# Exporter un pipeline en application autonome

Un pipeline peut quitter Agentorium sous la forme d'un **dossier qui fait son travail tout seul** : on lui donne une demande, il lance ses agents et rend le résultat, sans interface d'Agentorium et sans personne pour valider.

## Créer l'application

Studio → **Exporter** → outil cible **Application autonome (serveur, API, clés)**. Sélectionnez un seul pipeline, puis :

| Champ | Rôle |
|---|---|
| **Nom de l'application**, **Port** | 8788 par défaut |
| **Demandes traitées en même temps** | 4 par défaut, de 1 à 32 |
| **Jours d’historique gardés** | vide : la durée réglée sur la plateforme, sinon tout est gardé |
| **Serveurs MCP dans l'application** | ceux à emporter |
| **Pipelines compagnons** | d'autres pipelines livrés dans la même application |
| **Outils emportés** | les outils maison à inclure |
| **Sources des bases de connaissance**, **Bases dans PostgreSQL** | consultation seule ou avec mises à jour |
| **Dossier où créer l'application** | |

Ce qui est emporté :

- les agents, leurs instructions, leurs outils et leur modèle ;
- leurs skills approuvés et leurs mémoires ;
- leurs bases de connaissance, déjà indexées ;
- les liens et les réglages du pipeline (mode, objectif, garde-fous, paramètres) ;
- le [masquage](securite.md) de la plateforme : garde-fous généraux et empreintes des documents confidentiels ;
- les serveurs MCP et les connexions (dépôts, tickets), **sans leurs jetons** ;
- les [outils maison](#outils-maison) du pipeline et, au choix, leurs données et des pipelines compagnons.

Ce qui ne l'est jamais : les clés, les jetons et les valeurs des secrets d'outils, l'historique des exécutions, les autres pipelines (sauf les compagnons cochés), le dossier de travail et les connexions « dossier local » de votre poste. Dans l'application, le dossier de travail se choisit dans la page.

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `agentorium-server.exe` | Le moteur d'Agentorium, sans interface |
| `data/agentforge.db` | Le pipeline et son savoir-faire |
| `agentorium-app.json` | Nom, port, pipeline lancé |
| `cles.bat` | Saisie masquée des clés, enregistrées chiffrées pour le compte Windows |
| `start.bat` | Lit les clés, lance le serveur, ouvre la page |
| `docker/docker-compose.yml` | Lancement dans un conteneur (serveur Linux) |
| `LISEZMOI.md` | Mode d'emploi pour celui qui reçoit le dossier |

## Lancer

1. Double-cliquer sur `cles.bat` : chaque clé est demandée sans s'afficher. La liste dépend du pipeline : clé du fournisseur de chaque modèle, jeton de chaque connexion.
2. Double-cliquer sur `start.bat`.

Une clé chiffrée ne se lit que sur le compte Windows et le poste où elle a été saisie.

## Le point d'entrée

L'application a une interface (`http://localhost:<port>/`), en thème clair ou sombre :

- à gauche, un champ par [entrée déclarée](studio.md#entrées-déclarées) du pipeline (une case à cocher pour un oui-non), puis la demande, les fichiers (glisser-déposer) et les exécutions passées, qu'on peut rouvrir ;
- au centre, **Suivi** : les agents rangés par étapes, avec ce que chacun fait en ce moment, sa durée et ses obstacles ;
- à droite, la **Console** : chaque mission, outil, retour, décision et erreur en direct. Elle se filtre par agent (ou en cliquant sa carte), par texte ou sur les seules erreurs ; une ligne s'ouvre d'un clic ; elle s'élargit, se copie et se masque ;
- les **commandes** (Docker, tests) y apparaissent avec leur sortie : en direct tant qu'elles tournent, puis dépliée sous leur retour. Quand Docker télécharge une image, la console donne son nom, les octets reçus sur le total, le pourcentage et chaque couche terminée. La fenêtre de `start.bat` journalise aussi chaque commande, son code de sortie et sa durée ;
- une exécution en échec ou arrêtée se **reprend là où elle s'est arrêtée** (bouton sous la demande, ou `POST /api/tasks/{id}/resume`) : les agents terminés gardent leur résultat. Une exécution coupée ou en attente à la fermeture de l'application [repart seule au redémarrage](#après-un-redémarrage) ;
- à la fin, le **Rapport** : issue, durée, actions, jetons et coût, résultat final (et, quand l'API rend `result`, ce JSON mis en forme avec un bouton **Copier**), déroulé, fichiers produits, puis pour chaque agent son résultat, ses décisions, ses obstacles, ses actions et sa mission. Il se télécharge en Markdown ou en HTML, et s'imprime en PDF.

La même chose se fait par l'API :

```
curl -X POST http://localhost:8788/api/run -H "Content-Type: application/json" -d "{\"input\": \"Votre demande\"}"
```

| Appel | Effet |
|---|---|
| `POST /api/run` | Lance le travail. `input` : le texte. `params` : les valeurs des entrées déclarées, par nom. `files` : des fichiers (`name`, `content_base64`), déposés sous `entrees/` dans le dossier de travail. `wait: true` : attendre le résultat |
| `POST /api/run` avec `pipeline` | Lance un autre pipeline de l’application : un compagnon **sans déclencheur**, désigné par son nom ou son identifiant (`pipelines` dans `GET /api/app`) |
| `GET /api/runs/{id}` | État (`status`, `done`) puis résultat (`output`, et `result` le cas échéant) ou erreur |
| `GET /api/tasks/{id}/steps` | Journal détaillé de l'exécution |
| `POST /api/tasks/{id}/cancel` | Arrêter |
| `GET /api/team` | Les agents et leurs liens |

La documentation interactive est sur `/docs` (Swagger), la description OpenAPI sur `/openapi.json`.

### Les entrées déclarées

Si le pipeline [déclare des entrées](studio.md#entrées-déclarées), elles se donnent par leur nom dans `params`. La page en fait un formulaire, la description OpenAPI les détaille et le `LISEZMOI.md` du dossier en donne un appel prêt à copier. Quand les champs disent tout, `input` peut manquer : il faut alors envoyer `params`.

```
curl -X POST http://localhost:8788/api/run -H "Content-Type: application/json" -d "{\"params\": {\"age\": 42, \"urgent\": true}, \"wait\": true}"
```

Les types sont stricts : `"42"` n'est pas un nombre, `"oui"` n'est pas un oui-non. Un champ facultatif absent prend sa valeur par défaut, sinon reste vide. Tous les écarts sont refusés d'un coup (400), sans rien lancer ; la page affiche chaque ligne de `problems` :

```json
{ "error": "paramètres refusés", "problems": ["champ obligatoire manquant : « nom »", "« age » doit être un nombre", "champ inconnu : « x »"] }
```

**`result`.** Quand le pipeline a une seule étape finale et que sa sortie n'est qu'un objet JSON (éventuellement entre ```` ```json ````), la réponse porte ce même objet dans `result`, prêt à lire. `output` ne change pas. Un tableau, du texte autour de l'objet ou deux étapes finales : pas de `result`.

**Application protégée.** Le détail des champs (libellés, descriptions, choix, valeurs par défaut) n'est donné qu'avec la clé : la page affiche le formulaire une fois la clé saisie ; d'ici là elle le demande, et **Lancer le travail** n'envoie rien (il relit les champs, puis dit ce qui manque), et `/openapi.json` ne publie que les noms, les types et les obligatoires. Une application dont l'espace a des comptes mais pas de clé d'API ne peut pas être utilisée depuis la page, qui le dit : démarrez-la avec `AGENTORIUM_API_KEY`, ou appelez l'API avec un jeton de session.

Un fichier image ou vidéo est **remis aux agents comme fichier** : ils le traitent avec leurs outils (lecture, commandes, serveurs MCP). Il n'est pas envoyé directement au modèle comme image.

## Dossier de travail

En haut à gauche de la page, **Changer** choisit le dossier sur lequel l'application a le droit d'agir (parcourir, ou coller un chemin). Les agents lisent et écrivent directement dedans ; les fichiers envoyés arrivent sous `entrees/`, un sous-dossier par envoi. Sans choix, ils travaillent dans `data/workspace/`, un sous-dossier par exécution.

Hors de ce dossier, l'application ne peut rien faire sur la machine :

- les outils de fichiers refusent tout chemin qui en sort, liens compris ;
- les commandes directes et les nœuds « script » sont désactivés (pour les serveurs MCP, voir ci-dessous) ;
- seules les commandes `docker` passent, et elles ne montent que ce dossier (il faut Docker activé dans le pipeline exporté).

Sont refusés comme dossier de travail : un disque entier, votre profil, les dossiers du système et le dossier de l'application. Le réseau (modèles, web, appels HTTP) reste accessible. `AGENTORIUM_WORKSPACE` impose un dossier au démarrage et verrouille le choix. `AGENTORIUM_ALLOW_HOST_COMMANDS=1` lève le confinement : à vos risques.

## Serveurs MCP

On choisit leur sort **à l'export** :

- **Programmes de la machine, autorisés un par un** : tous désactivés au départ. La page les liste ; cocher un serveur le démarre et le garde autorisé. Un serveur autorisé a les droits de votre compte, **au-delà du dossier de travail** : n'autorisez que ceux dont vous acceptez les actions. Son programme (`npx`, `uvx`…) doit être installé sur la machine.
- **Enfermés dans Docker** : chaque serveur tourne dans un conteneur qui ne voit que le dossier de travail (monté en `/workspace`) et les variables déclarées pour lui. Le réseau reste ouvert. Seuls les serveurs lancés par `npx`, `node`, `uvx`, `uv` ou `python` sont possibles ; les chemins complets de leurs arguments deviennent `/workspace`. Le premier lancement télécharge les images. Sous Windows, Docker désigne le moteur d'Agentorium (WSL), qui doit être installé sur la machine.

Les valeurs des variables d'environnement ne partent pas avec l'application : `cles.bat` les demande. Un serveur non autorisé ne bloque pas le départ d'une exécution : les agents s'en passent.

## Bases de connaissance

Si le pipeline utilise des bases de connaissance, on choisit leur sort **à l'export**, base par base : **garder la source** (l'application la relit telle quelle) ou **source à saisir dans l'application** (l'export n'emporte pas la source ; la base attend qu'on la renseigne dans la page).

La page affiche un bloc **Bases de connaissance** (masqué sans base) : pour chacune, le type et le résumé de la source, un formulaire pour la changer, l'état de la surveillance, l'interrupteur, le **mode**, l'intervalle, **Indexer maintenant** et le **Journal**. La surveillance fonctionne comme dans la plateforme (voir « Surveillance des sources »). Changer une source est refusé tant qu'une exécution tourne ou que la base est en cours d'indexation ; le message du serveur s'affiche tel quel.

- **Mode** : **Surveillance permanente** (par défaut) relit la source en continu ; **Vérification à l'usage** ne la vérifie qu'au lancement d'une exécution, une fois avant le premier agent, pour toutes les bases des agents du pipeline (de nouveau à la reprise d'une exécution). Si la source est à jour, l'exécution démarre sans réindexation ; sinon seuls les documents changés sont réindexés, et l'exécution attend. Dossier, dépôt Git, GitHub, Jira, Confluence, SQLite et SQL avec requête de contrôle sont vérifiés à chaque exécution ; un site web, une base SQL sans requête de contrôle et un serveur MCP au plus une fois par intervalle (15 min par défaut, **À chaque usage** pour toujours vérifier). GitHub, Jira, Confluence, le web, SQLite et SQL avec requête de contrôle sont relus en entier au moins toutes les 24 heures. Le mode part avec la base à l'export et se change dans la page (`PUT /api/knowledge/{id}/watch`, champ `mode` : `permanente` ou `a_l_usage`).
- **Console** : la mise à jour apparaît dans la console de l'exécution et dans la fenêtre de `start.bat`, à l'étape « Bases de connaissance » : une ligne au début (« Mise à jour de la base « X »… ») et une à la fin (« Base « X » à jour : 3 documents réindexés, 1 retiré. »). Une vérification sans changement reste silencieuse. Si la source ne répond pas (aucune réponse au bout de 60 secondes) ou si la base est en erreur ou sans source, l'exécution continue sur le dernier index et la console le dit (« Base « X » : source injoignable (motif). Le dernier index a servi. ») ; les agents trouvent la même note à la fin du résultat de leur outil de recherche.
- **Dossier source** : il peut se trouver **hors du dossier de travail**. Il n'est lu que par l'indexeur, en lecture seule ; les agents restent confinés au dossier de travail. Sont refusés : le dossier de l'application, son dossier de données, un disque entier, votre profil et les dossiers du système.
- **Jetons et mots de passe** : ils ne se saisissent pas dans la page mais avec `cles`, comme les variables des serveurs MCP. La page nomme la variable qui manque, par exemple `AGENTORIUM_SECRET_CONNECTOR_JIRA` (jeton) et `AGENTORIUM_SECRET_CONNECTOR_JIRA_EMAIL` (compte). Pour une base SQL, le mot de passe (`AGENTORIUM_SECRET_CONNECTOR_SQL`) est facultatif et la page ne le signale pas ; il n'y en a qu'**un seul par application**.
- **Routes d'écriture** : changer la source, la surveillance ou lancer une indexation sans clé d'API configurée n'est accepté que depuis la machine locale. Avec une clé d'API, la clé est exigée comme pour les autres routes.
- **Sources MCP** : l'indexeur suit le réglage MCP de l'application, comme les agents. Le serveur doit y être autorisé ; avec l'enfermement Docker, il tourne dans le même conteneur confiné. Sinon la base garde son contenu, n'est pas surveillée, et la page dit pourquoi. La page ne change que le nom du serveur : les appels d'outils et leurs arguments se définissent depuis la plateforme, puis se ré-exportent. Une base MCP « source à saisir » garde ses appels et n'attend que le nom du serveur. Les arguments des appels partent avec l'application (elle en a besoin pour indexer) : ils ne doivent contenir aucun secret, et l'export le rappelle.
- **Application en conteneur** : le dossier source doit être **monté** dans le conteneur (en lecture seule suffit), au même chemin que celui saisi dans la page.
- **Étape « Recherche »** : les bases qu'elle interroge partent avec l'application, même si aucun agent ne les a, sous leur identifiant d'origine (l'étape les retrouve). Dans un paquet `.agentorium.json`, elles voyagent par leur **nom** ; à l'import, une base d'ici portant ce nom prend sa place, une base absente est signalée.

### Bases dans PostgreSQL

Ce qu'est une base dans PostgreSQL, comment la préparer et l'indexer : voir [Grandes bases dans PostgreSQL](grandes-bases.md). Ici, ce qui change à l'export.

Les vecteurs et les extraits d'une base rangée dans PostgreSQL **ne sont pas copiés** : l'application les lit dans la même base PostgreSQL. L'export emporte sa définition, son stockage (hôte, port, base, schéma, comptes) et, avec mises à jour, l'adresse de la source, **jamais un mot de passe**. On choisit à l'export, base par base :

- **Consultation seule** (par défaut) : l'application cherche avec le compte de lecture et **n'indexe jamais** cette base (l'adresse de la source ne part pas, elle ne sert pas) ; « Indexer maintenant », l'API (`POST /api/knowledge/{id}/index`) et la surveillance le refusent en disant « consultation seule ». La plateforme (ou une autre application) la tient à jour.
- **Avec mises à jour** : l'application a aussi le compte d'écriture et indexe, comme la plateforme. **Un seul écrivain à la fois, plateforme comprise** : avant d'écrire, l'indexation prend un droit d'écriture (bail) tenu dans PostgreSQL, valable deux minutes et renouvelé tant qu'elle tourne. Un second écrivain est refusé avec le nom de celui qui écrit et l'heure de fin de son droit ; si l'écrivain a planté, son droit expire et le suivant le reprend. Chaque écriture vérifie, dans sa transaction, que le droit est toujours le sien : un écrivain qui l'a perdu (base injoignable trop longtemps) s'arrête sans rien écrire de plus. Supprimer la base ou changer son modèle d'embedding demande aussi ce droit. L'heure qui compte est celle du serveur PostgreSQL, pas celle des postes. La page et l'API (`GET /api/knowledge`, champ `lease`) disent qui tient le droit et jusqu'à quand.

À configurer sur la machine de l'application :

| Quoi | Où |
|---|---|
| Mot de passe du compte de lecture des vecteurs | `cles.bat` : `AGENTORIUM_SECRET_KB_PG_<BASE>_READ` |
| Mot de passe du compte d'écriture (mises à jour seulement) | `cles.bat` : `AGENTORIUM_SECRET_KB_PG_<BASE>_WRITE` |
| Mot de passe de la source « table » (mises à jour seulement) | `cles.bat` : `AGENTORIUM_SECRET_KB_PG_<BASE>_SOURCE` |
| Adresse de la source, si elle est partie « à saisir » | la page, bloc **Bases de connaissance** (sans compte ni mot de passe dans l'adresse) |
| Adresse de la base des vecteurs (hôte, port, base, schéma, comptes) | la page, même bloc, ou `PUT /api/knowledge/{id}/storage` ; celle de la plateforme est proposée. Elle doit rester distincte de la source ; une base en consultation seule n'y gagne pas de compte d'écriture. Nouveau serveur (hôte, port) ou nouveau compte : le mot de passe connu reste lié à l'ancien et n'est **jamais envoyé** au nouveau (rien n'est effacé du trousseau) ; changez-le avec `cles`, ou, s'il vaut déjà pour le nouveau serveur, redonnez-le dans la même requête (`password_read`, `password_write` : il n'est rangé nulle part) |

`<BASE>` est l'identifiant de la base en majuscules, tirets remplacés par `_` ; le bilan de l'export et le `LISEZMOI.md` donnent les noms exacts. La page nomme les variables qui manquent. Sans adresse de source ou de base des vecteurs, l'indexation refuse de démarrer et dit laquelle manque (une base en consultation seule dit d'abord qu'elle ne s'indexe pas ici). Gardez la même adresse de source que sur la plateforme : une adresse différente fait repartir la lecture de la table depuis le début.

Ces bases ne touchent pas au **dossier de travail** : la source et les vecteurs sont lus par le réseau ; une source « table » SQLite obéit aux règles d'un dossier source. Les agents restent confinés à leur dossier.

## Outils maison

L'application emporte les [outils maison](outils-maison.md) que le pipeline et ses compagnons utilisent. La fenêtre d'export les liste avec leurs accès.

- **Activation** : un outil activé ici l'est dans l'application, tant que son code est celui qui a été relu. Un outil **inactif ne s'y exécutera pas**, et l'export le signale : activez-le, puis exportez de nouveau.
- **Pipelines compagnons** : un réentraînement, un entretien. Cochez-les à l'export (y compris ceux qu'une étape « sous-pipeline » lance) ; leurs planifications et déclencheurs tournent dans l'application, et la page permet de les lancer, suspendre et reprendre. Un dossier surveillé n'est lu que s'il se trouve dans le dossier de travail.
- **Données** : chaque dossier de données peut être emporté. Un nouvel export vers la même application **garde ses données** tant que vous ne confirmez pas leur remplacement ; après remplacement, le bouton **Revenir aux données du…** de la page rend la version précédente. Un dossier vide ici n'efface rien. Elles sont dans `data/outils/donnees/`.
- **Secrets** : sous les noms `AGENTORIUM_SECRET_TOOL_SECRET_<NOM>`. Seul `cles.bat` (Windows) demande les valeurs ; sous Linux ou macOS, écrivez-les à la main dans `cles.sh`.
- **Docker ouvert aux agents** : un outil qui demande des secrets ne tourne pas tant que l'application ouvre Docker à ses agents (ils pourraient lire ces secrets dans le conteneur).
- **Docker** : il en faut sur la machine de l'application. Les images se construisent au premier lancement, avec le réseau ; la page et la fenêtre suivent l'avancement.
  - Windows : bloc **Moteur Docker** de la page, bouton **Installer** (moteur sous WSL). L'installation ne se demande que **depuis le PC de l'application**, même avec une clé d'API ou un compte.
  - Linux : le Docker de la machine, que vous installez.
  - Conteneur : dans `docker/docker-compose.yml`, décommentez l'accès au moteur et `AGENTORIUM_HOST_DATA` (le chemin absolu, **sur le serveur**, du dossier `data` de l'application). Sans lui, un pipeline à outils refuse de démarrer. Voir l'[avertissement sur l'accès au moteur](serveur.md#les-outils-maison-sur-un-serveur).
- **Droits** : la clé d'API suspend, reprend et restaure les données. Pour un membre avec compte, restaurer demande le rôle administrateur, suspendre ou reprendre un compagnon le droit de modifier.

**Réexporter une application en marche est refusé** : son serveur tient le fichier `data/application.lock`, et un second lancement du même dossier est refusé aussi. Fermez l'application avant d'exporter. Une application exportée avec une version plus ancienne ne prend pas ce verrou ; il n'est pas garanti entre un conteneur Docker Desktop et sa machine, ni sur un partage réseau.

L'application contient une copie du programme `agentorium-server` livré avec votre Agentorium. Depuis les sources, reconstruisez-le (`cargo build --release -p forge-runtime`) avant d'exporter : un programme plus ancien ne connaît pas les outils.

> **Non essayé** : aucune application exportée n'a encore exécuté un outil avec un vrai Docker, ni sous Linux, ni dans un conteneur ; l'installation du moteur depuis la page non plus.

## Autonomie

Par défaut, dans une application exportée, toutes les exécutions sont autonomes : une validation humaine est accordée, une action à confirmer est autorisée, une question reçoit pour réponse « décide toi-même ». Le budget, les limites de tours et les règles sur les commandes restent appliqués. N'exportez ainsi que des pipelines dont vous acceptez toutes les actions sans relecture.

### Garder les validations humaines {#garder-les-validations-humaines}

La case **« Garder les validations humaines »**, décochée par défaut, exporte une application où une personne décide :

- la page montre un bloc **« À valider »** : les validations entre étapes, les accords avant une action ou une écriture, et les questions des agents, avec Approuver, Refuser et un commentaire ;
- l'API liste ce qui attend (`GET /api/approvals`) et y répond (`POST /api/approvals/{tâche}/{agent}`, ou `POST /api/questions/{id}` pour une question) ; `GET /api/runs/{id}` porte `"waiting": true` tant qu'une exécution attend ;
- ces routes demandent la même clé ou le même compte que les autres ; une **clé par application** ne peut pas valider : elle lance et lit ses résultats ;
- l'accès aux dossiers de la machine reste refusé aux agents ;
- le réglage « autonome » propre à une instance ne suit pas l'application : c'est la case de l'export qui décide.

Une exécution coupée pendant qu'elle attendait se reprend comme une autre.

La page propose aussi **« Essai à blanc »** quand un pipeline a une [étape qui écrit](studio.md#étapes-qui-écrivent) ; à l'API, `"dry_run": true` dans `POST /api/run`.

## Secrets des étapes HTTP {#secrets-des-étapes-http}

Les secrets `{{secret.NOM}}` des étapes HTTP ne sont **jamais dans le dossier exporté** : seuls leurs noms et leurs hôtes autorisés le suivent. `cles.bat` (ou `cles.sh`) demande leurs valeurs, lues dans les variables `AGENTORIUM_SECRET_HTTP_NOM`. Les [connexions](studio.md#secrets-et-connexions) choisies par les étapes partent avec l'application, sans les mots de passe. Un nouvel export dans le même dossier garde le journal des écritures ; s'il ne se lit pas, l'export est refusé sans rien remplacer. Des écritures d'un pipeline qui n'est plus emporté restent dans l'ancienne base (`data/agentforge-precedent-<n>.db`), relue au prochain export.

## Ouvrir au réseau

Par défaut l'application n'écoute que sur sa machine. Avec `--host 0.0.0.0`, la variable `AGENTORIUM_API_KEY` devient obligatoire, et chaque appel porte l'en-tête `X-API-Key`.

### Une clé par application

`AGENTORIUM_API_KEY` ouvre tout : gardez-la pour l'administration. Pour chaque application qui appelle celle-ci, un administrateur crée une clé à son nom (bouton du compte, **Clés d'API par application**), limitée au besoin à une instance. La clé n'est affichée qu'à sa création ; seule son empreinte est enregistrée.

```bash
curl -X POST https://votre-serveur/api/run -H "X-API-Key: agk_…" -H "Content-Type: application/json" -d '{"input":"Traiter la demande 42","instance":"<identifiant>"}'
curl https://votre-serveur/api/runs/<id> -H "X-API-Key: agk_…"
```

Une telle clé permet seulement de lancer (`POST /api/run`) et de relire **ses** exécutions (`GET /api/runs/{id}`). Limitée à des instances, elle doit nommer l'une d'elles dans `instance`. **Retirer** une clé l'arrête aussitôt, sans toucher aux autres ni redémarrer ; la liste montre son dernier appel. La gestion des clés demande un compte administrateur. Réexporter l'application dans le même dossier **conserve ces clés** (les comptes, eux, sont à recréer) ; une clé limitée à une instance créée dans la page de l'application ne vaut plus, puisque l'instance n'existe plus : créez-en une nouvelle.

Une application déjà exportée garde son ancienne interface : réexportez-la dans le même dossier pour la mettre à jour.

## Demandes simultanées

À l’export, « Demandes traitées en même temps » fixe combien d’exécutions tournent à la fois (4 par défaut, 32 au plus) ; les autres attendent leur tour. Tous les pipelines de l’application partagent ces places.

## Après un redémarrage

Les exécutions en attente ou coupées **repartent seules**, sous le même identifiant : l’appelant continue de suivre la même adresse. Les étapes finies gardent leur résultat.

Une exception : si une étape interrompue a peut-être **déjà agi** (envoi HTTP non marqué « Cette étape écrit dans une application », script, sous-pipeline, outil ayant accès au réseau ou écrivant dans ses données, agent disposant d’outils), l’exécution reste en échec et dit laquelle. Vérifiez, puis « Reprendre ». Après trois reprises automatiques, une exécution n’est plus relancée seule.

## Beaucoup de demandes

- Envoyez avec `wait: false` (le défaut), suivez l’adresse rendue, et réessayez après le délai indiqué si vous recevez `429`.
- Choisissez « Jours d’historique gardés » : sans durée, la base grossit sans fin.
- Marquez les envois « Cette étape écrit dans une application » : une même clé ne part qu’une fois, même après une coupure ou un renvoi de la demande.
- Avec un modèle local, gardez-le en mémoire (variable `OLLAMA_KEEP_ALIVE=-1` sur la machine d’Ollama) et évitez qu’un second modèle local, par exemple celui qui relit les envois pour la confidentialité, ne le chasse : chaque demande attendrait son rechargement.

## Plafonds de débit et de taille

Une application exposée ne se laisse ni inonder, ni remplir la mémoire :

- **120 demandes par minute et par appelant** (par clé d’API, sinon par adresse). Au-delà, `POST /api/run` répond `429` avec l’en-tête `Retry-After` (secondes à attendre).
- **64 Mo par demande**, fichiers compris. Au-delà : `413`.

Les deux se règlent dans le réglage `quotas` de l’application : `max_runs_per_minute` (0 : pas de plafond) et `max_request_mb` (512 au plus).

## Compléments

- **Le dossier** contient aussi `start.sh`, `cles.sh`, `docker/.env.example` et le dossier de travail `data/workspace/`. `start.bat` demande une clé manquante avant de démarrer.
- **`POST /api/run`** accepte aussi `title`, `instance` (l'identifiant de l'instance) et des fichiers. Autres routes : `/api/instances`, `/api/companions`, `/api/workspace`, `/api/folders`, `/api/mcp`, `/api/tools`, `/api/engine`, `/api/data/{nom}`.
- **Instances** : la page de l'application a un bloc « Instance », avec « Gérer » et « + Instance ». Les lancements automatiques vont à l'instance marquée « automatique ». Voir [Les instances](instances.md).
- **Comptes** : l'application peut avoir ses membres et une connexion d'entreprise (SSO), et réserver une instance à certains.
- **Mention IA** : figée à l'export ; `GET /api/runs/{id}` porte alors `ai_generated` et `ai_notice`.
- **Limites** : 120 demandes par minute et par appelant, 64 Mo par demande (réglables). Au-delà : réponses 429 et 413.
- **Réseau** : l'application refuse de démarrer sur une adresse ouverte au réseau sans `AGENTORIUM_API_KEY`.
