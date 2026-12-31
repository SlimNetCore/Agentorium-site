# Le mode serveur (sans interface, Docker)

`agentorium-server` fait tourner Agentorium **sans fenêtre** : sur un serveur, dans un conteneur, ou en tâche de fond. Il exécute les mêmes pipelines que l'application de bureau, avec le même moteur :

- les **planifications et déclencheurs** des pipelines (heure fixe, intervalle, dossier surveillé, Jira, Slack, Teams, e-mail) tournent en continu ;
- une **API HTTP** lance des pipelines, suit les exécutions et répond aux validations.

L'échéance d'une planification à intervalle est enregistrée : un redémarrage ne fait pas repartir le compte. Une échéance passée pendant que l'application était arrêtée est rattrapée par une seule exécution au démarrage.

On conçoit et on met au point ses pipelines dans l'application de bureau ; le serveur les exécute.

## 1. Préparer les données

Le serveur crée son dossier de données et une base vide s'il n'en trouve pas. Pour partir de vos pipelines existants, placez-y **`agentforge.db`**, la base de l'application de bureau (c'est facultatif) :

1. Fermez l'application de bureau (ou utilisez une sauvegarde : Connecteurs & Paramètres → Espace → Sauvegardes).
2. Copiez `agentforge.db` (ou un fichier de `sauvegardes/`, renommé `agentforge.db`) dans le dossier de données du serveur.

Les **clés et jetons ne sont pas dans la base** : ils restent dans le trousseau de votre poste. Le serveur les lit dans des variables d'environnement :

| Secret | Variable |
|---|---|
| Clé d'un fournisseur de modèles | `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`, `AZURE_OPENAI_API_KEY`, `BEDROCK_API_KEY`, `VERTEX_API_KEY` |
| Jeton d'un connecteur global | `AGENTORIUM_SECRET_CONNECTOR_GITHUB`, `…_GITLAB`, `…_JIRA`, `…_BRAVE` |
| Jeton d'une connexion nommée | `AGENTORIUM_SECRET_CONNECTOR_CONN_<IDENTIFIANT>` |
| Secret d'un [outil maison](outils-maison.md) | `AGENTORIUM_SECRET_TOOL_SECRET_<NOM>` |

## SQLite ou PostgreSQL

Sans réglage, le serveur range tout dans le fichier `agentforge.db` (**SQLite**) de son dossier de données. Il utilise **PostgreSQL** si la variable `AGENTORIUM_DATABASE_URL` donne l'adresse d'une base (`postgres://compte:motdepasse@hôte:port/base`), avec l'extension **pgvector** activée. Plusieurs serveurs peuvent alors partager la même base : ils se répartissent les exécutions, et un serveur reprend celles d'un autre qui tombe. L'application de bureau, elle, est toujours sur SQLite.

**Passer de SQLite à PostgreSQL.** Fermez l'application ou le serveur, placez `agentforge.db` dans le dossier de données, puis, avec la variable définie et une base PostgreSQL vide :

```sh
agentorium-server migrer-vers-postgresql --data ./serveur-data
```

Pipelines, agents, historique, réglages et bases de connaissance sont recopiés ; `agentforge.db` n'est pas modifié. Les clés et jetons restent à fournir, comme ci-dessus. Démarrez ensuite le serveur avec la même variable.

**Sauvegarder.** Connecteurs & Paramètres → Espace → Sauvegardes écrit un fichier dans `sauvegardes/`, du même format que sur SQLite. Sur PostgreSQL, aucune copie n'est faite au démarrage ; la carte propose d'en faire **une par jour** (éteint au départ ; avec plusieurs serveurs, un seul la fait). Vous pouvez aussi planifier `pg_dump` (tâche planifiée du système), par exemple chaque nuit :

```bash
pg_dump -Fc "$AGENTORIUM_DATABASE_URL" > agentorium-$(date +%F).dump
```

Ce fichier se recharge avec `pg_restore --clean --if-exists -d "$AGENTORIUM_DATABASE_URL" agentorium-AAAA-MM-JJ.dump`, tous les serveurs arrêtés. Sauvegardez aussi le dossier de données du serveur : il contient le fichier des secrets chiffrés et les données des outils maison, que la base n'a pas.

**Restaurer sur PostgreSQL.** Arrêtez **tous** les serveurs de la base, puis :

```sh
agentorium-server restaurer ./serveur-data/sauvegardes/manuelle-20260101-120000.db --data ./serveur-data
```

Tout le contenu de la base est remplacé ; l'ancien est d'abord enregistré dans `sauvegardes/avant-restauration-<date>.db`. La commande refuse si un serveur travaille encore sur la base. Lancez-la avec les variables du serveur, clé `AGENTORIUM_MASTER_KEY` comprise : le [dossier de preuve](confiance.md) dira alors pourquoi ses derniers scellés ont disparu. Les exécutions qui étaient en cours au moment de la sauvegarde sont marquées en échec, à reprendre à la main.

## Plusieurs organisations sur une machine

```sh
agentorium-server --organisations organisations.json --host 0.0.0.0 --port 8788 --tls auto
```

```json
{ "organisations": [
  { "name": "alpha", "hosts": ["alpha.exemple.com"], "port": 9001 },
  { "name": "beta",  "hosts": ["beta.exemple.com"],  "port": 9002 }
] }
```

Chaque organisation a **son propre serveur**, son dossier de données (`<données>/<nom>`), ses comptes et ses clés ; rien n'est partagé. Le programme aiguille chaque demande d'après le nom de domaine. Une variable propre à une organisation s'écrit `AGENTORIUM_ORG_<NOM>__<VARIABLE>` (par exemple `AGENTORIUM_ORG_ALPHA__AGENTORIUM_MASTER_KEY`) ; les clés et jetons sans ce préfixe ne sont transmis à aucune. Pour créer le premier compte d'une organisation, donnez-lui son jeton d'installation (`AGENTORIUM_ORG_<NOM>__AGENTORIUM_SETUP_TOKEN`) : sans lui, la création reste fermée.

## Kubernetes

Les fichiers de `deploy/kubernetes/` déploient un serveur avec son volume, son service et son entrée HTTPS (voir leur `README.md`). Ils n'ont pas encore été essayés sur un cluster réel.

## 2. Lancer avec Docker

```sh
mkdir serveur-data && cp /chemin/vers/agentforge.db serveur-data/
printf 'AGENTORIUM_API_KEY=une-longue-chaine-secrete\nANTHROPIC_API_KEY=...\n' > .env
docker compose up -d --build
curl http://127.0.0.1:8788/api/health
```

Sans Compose :

```sh
docker build -t agentorium-server .
docker run -d -p 127.0.0.1:8788:8788 -v "$PWD/serveur-data:/data" \
  -e AGENTORIUM_API_KEY=une-longue-chaine-secrete -e ANTHROPIC_API_KEY=... agentorium-server
```

## 3. Lancer sans Docker

```sh
cargo build --release -p forge-runtime
./target/release/agentorium-server --data ./serveur-data --port 8788
```

| Option | Variable | Défaut |
|---|---|---|
| `--data <dossier>` | `AGENTORIUM_DATA` | `./data` |
| `--host <adresse>` | `AGENTORIUM_HOST` | `127.0.0.1` |
| `--port <n>` | `PORT` | `8788` |
| — | `AGENTORIUM_API_KEY` | aucune |
| — | `AGENTORIUM_DATABASE_URL` | SQLite |
| — | `AGENTORIUM_MASTER_KEY`, `AGENTORIUM_SETUP_TOKEN` | voir [Installer le serveur d'équipe](installation-serveur.md) |
| — | `AGENTORIUM_UI` | dossier de l'interface web |
| — | `AGENTORIUM_TRUSTED_PROXIES` | la machine seule |
| — | `AGENTORIUM_ALLOW_HOST_COMMANDS` | commandes sur l'hôte refusées |
| — | `AGENTORIUM_TOOLS_DIR` | `outils-deposes` |
| — | `TZ` | fuseau des planifications à heure fixe |

Le `docker-compose.yml` fourni ne transmet au conteneur que les clés Anthropic et OpenAI : ajoutez les autres variables dont vous avez besoin.

Dès que le serveur écoute ailleurs que sur la machine locale (`--host 0.0.0.0`, comme dans l'image Docker), **`AGENTORIUM_API_KEY` est obligatoire** : le serveur refuse de démarrer sans elle.

## 4. L'API

Toutes les routes sauf `/api/health` exigent la clé, dans l'en-tête `X-API-Key` ou `Authorization: Bearer`. Sur un espace d'équipe, la session d'un membre donne accès selon son rôle. Les webhooks ont leur propre jeton ; l'en-tête `X-Agentorium-Delivery` permet d'ignorer un envoi répété dans les 24 heures. `GET /api/tasks` accepte `limit` de 1 à 500 (50 par défaut). Le lancement par l'API n'accepte pas de fichiers joints.

| Méthode et route | Rôle |
|---|---|
| `GET /api/health` | État du serveur, nombre d'agents et de pipelines |
| `GET /api/pipelines` | Liste des pipelines |
| `POST /api/pipelines/{id ou nom}/runs` | Lance un pipeline. Corps : `{"input": "…", "params": {…}, "instance": "…", "title": "…", "wait": false}` |
| `GET /api/tasks?limit=50` | Dernières exécutions |
| `GET /api/tasks/{id}` | Statut, résultat ou erreur d'une exécution |
| `GET /api/tasks/{id}/steps` | Trace détaillée (étapes des agents) |
| `POST /api/tasks/{id}/cancel` | Arrête une exécution |
| `POST /api/tasks/{id}/resume` | Reprend une exécution échouée (`{"from_agent_id": "…"}` facultatif) |
| `GET /api/approvals` | Validations et questions en attente d'une personne |
| `POST /api/approvals/{tâche}/{agent}` | Décide d'une validation : `{"approve": true, "edited": "…"}` ou `{"approve": false, "feedback": "…"}` |
| `POST /api/questions/{id}` | Répond à une question d'un agent : `{"answer": "…"}` |
| `POST /api/hooks/{id du pipeline}` | **Webhook** : le corps de la requête devient la consigne. S'ouvre avec le jeton de webhook, pas avec la clé de l'API (voir ci-dessous) |

Exemple :

```sh
# Lancer et attendre le résultat
curl -X POST http://127.0.0.1:8788/api/pipelines/Jira%20%E2%86%92%20MR/runs \
  -H "X-API-Key: $AGENTORIUM_API_KEY" -H "Content-Type: application/json" \
  -d '{"input": "Corrige le ticket PAY-42", "wait": true}'

# Lancer sans attendre (réponse 202), puis suivre
curl -X POST http://127.0.0.1:8788/api/pipelines/<id>/runs -H "X-API-Key: $AGENTORIUM_API_KEY" \
  -H "Content-Type: application/json" -d '{"input": "…"}'
curl http://127.0.0.1:8788/api/tasks/<id de la tâche> -H "X-API-Key: $AGENTORIUM_API_KEY"
```

**Choisir une instance.** `instance` (son identifiant ou son nom) confie le travail à cette instance : son espace, ses réglages et sa mémoire. Sans ce champ, c'est le pipeline général. Une instance inconnue est refusée (404) : le pipeline général ne tourne jamais à sa place.

```sh
curl -X POST http://127.0.0.1:8788/api/pipelines/<nom>/runs -H "X-API-Key: $AGENTORIUM_API_KEY" \
  -H "Content-Type: application/json" -d '{"input": "…", "instance": "Client A", "wait": true}'
```

**Attendre le résultat.** Avec `"wait": true`, la réponse arrive à la fin de l'exécution ; réglez le délai de votre appelant en conséquence. Pour un traitement long, laissez `wait` à `false` et interrogez `GET /api/tasks/{id}` jusqu'à `succeeded`, `failed` ou `cancelled`.

**Quand l'API refuse.** Le code dit s'il est utile de réessayer ; la raison est dans `error`.

| Code | Sens |
|---|---|
| 400 | Demande mal écrite : paramètre manquant, chemin interdit |
| 401, 403 | Clé ou compte manquant ; droit insuffisant ou règle de l'espace |
| 404 | Pipeline, exécution ou fichier introuvable |
| 409 | L'état du moment l'empêche : pipeline désactivé, contrôle avant lancement non passé, exécution déjà en cours |
| 500 | Panne : modèle arrêté, disque plein, base ou coffre de secrets illisible. La seule qui mérite un nouvel essai |

## 5. Webhook : laisser un service tiers lancer un pipeline

La clé de l'API donne tous les droits. Pour un service extérieur (Teams via Power Automate, Zapier, GitHub, un formulaire…), utilisez plutôt le **webhook** : il ne peut que lancer les pipelines dont le déclencheur est « Webhook ».

1. Dans le studio, donnez au pipeline le déclencheur **Webhook** et créez le jeton (il est commun à tous les pipelines).
2. Sur le serveur, fournissez ce jeton dans la variable `AGENTORIUM_SECRET_WEBHOOK_TOKEN`.
3. Appelez la route, le texte de la requête étant la consigne :

```sh
curl -X POST https://votre-serveur/api/hooks/<id du pipeline>   -H "X-Agentorium-Token: $JETON" --data "Résume la demande suivante : …"
```

La réponse (202) contient `task_id`. Avec **Teams**, créez dans Power Automate un flux « Lorsqu'un nouveau message est publié dans un canal » suivi d'une action **HTTP** `POST` vers cette adresse, avec l'en-tête `X-Agentorium-Token` et le texte du message pour corps.

Les déclencheurs **Slack**, **Microsoft Teams** et **e-mail (IMAP)** n'ont besoin d'aucune adresse publique : le serveur interroge lui-même le canal ou la boîte. Leurs secrets se fournissent par `AGENTORIUM_SECRET_CONNECTOR_SLACK` (jeton du bot), `AGENTORIUM_SECRET_CONNECTOR_TEAMS` (secret de l'application Microsoft), `AGENTORIUM_SECRET_TRIGGER_TEAMS_<ID DU PIPELINE>` (adresse du webhook du canal, pour la réponse) et `AGENTORIUM_SECRET_TRIGGER_EMAIL_<ID DU PIPELINE>` (mot de passe de la boîte ; l'identifiant en majuscules, tirets remplacés par `_`).

## Les outils maison sur un serveur

Un pipeline qui utilise un [outil maison](outils-maison.md) a besoin d'un moteur Docker. Les outils activés le restent avec la base copiée ; leurs données ne sont pas dedans : copiez aussi le dossier `outils/donnees/` dans le dossier de données du serveur.

- **Sans conteneur, sous Linux** : installez Docker, démarrez-le, et donnez-en l'usage au compte du serveur.
- **Sans conteneur, sous Windows** : le serveur utilise le moteur WSL d'Agentorium.
- **Dans le conteneur fourni** : le moteur est celui de la machine hôte. Dans `docker-compose.yml`, décommentez ensemble :
  - `group_add`, avec le numéro du groupe `docker` de la machine ;
  - le volume `/var/run/docker.sock` ;
  - `AGENTORIUM_HOST_DATA`, le chemin absolu **sur la machine** du dossier monté dans `/data` (il commence par `/` et ne contient pas `:`). Le moteur ne voit pas les chemins du conteneur ; sans cette variable, un pipeline à outils refuse de démarrer.

> **Donner l'accès au moteur Docker équivaut à donner un accès administrateur à la machine.** Quiconque prend la main sur le serveur Agentorium, et tout agent autorisé à lancer des commandes, peut en profiter. Ne le faites que sur une machine dédiée à cet usage, ou dont vous acceptez ce risque.

> **Non essayé** : les outils maison n'ont pas encore été exécutés avec un vrai Docker Linux ni depuis ce conteneur.

## Appeler un outil directement

Pour répondre à beaucoup de demandes à la fois (une note, un score, une vérification), une application peut appeler un outil sans lancer de pipeline. Dans la page **Outils**, cochez **Outil permanent** (son conteneur reste allumé ; « Instances » dit combien au plus, de 1 à 8) et **Appelable par l'API**, puis réactivez l'outil. Un outil permanent n'a ni secret, ni réseau, ni écriture de données, et son script définit `main()`, qui lit ses paramètres en JSON sur l'entrée standard et écrit son résultat sur la sortie standard (le script l'appelle sous `if __name__ == "__main__":`, ce que l'essai exécute). Le corps de l'appel est `{"args": {…}}`.

Le nombre, par la route directe :

```bash
curl -X POST http://127.0.0.1:8788/api/tools/noter_dossier/call -H "X-API-Key: $AGENTORIUM_API_KEY" \
  -H "Content-Type: application/json" -d '{"args": {"dossier_id": "12345"}}'
# {"result": {…}, "duration_ms": 42}
```

L'explication rédigée, plus lente, par le pipeline, sans attendre :

```bash
curl -X POST http://127.0.0.1:8788/api/pipelines/<nom ou identifiant>/runs -H "X-API-Key: $AGENTORIUM_API_KEY" \
  -H "Content-Type: application/json" -d '{"input": "Explique le dossier 12345", "wait": false}'
curl http://127.0.0.1:8788/api/tasks/<id de l'exécution> -H "X-API-Key: $AGENTORIUM_API_KEY"
```

L'appel direct ne crée pas d'exécution : **ni masquage, ni validation humaine**. Il est noté dans un journal à part (outil, appelant, réussite, durée ; ni paramètres ni résultat ; 20 000 lignes). Les paramètres et le résultat sont contrôlés par les schémas de l'outil.

| Réponse | Sens |
|---|---|
| 200 | `result` (conforme au schéma de l'outil) et `duration_ms` |
| 400 | Paramètres refusés ; la réponse dit lesquels |
| 401, 403 | Clé ou compte manquant, rôle sans droit de lancer, ou appel d'une autre machine sans clé configurée |
| 404 | Pas d'outil appelable de ce nom (absent, inactif ou non coché : la réponse est la même) |
| 429 | Trop de demandes en attente (200 par outil) : réessayer un peu plus tard |
| 502 | L'outil a échoué ou son résultat est invalide |
| 503 | La plateforme ne peut pas l'exécuter : moteur Docker absent, image à reconstruire (réactivez l'outil), arrêt en cours |
| 504 | Délai de l'outil dépassé, ou 60 secondes au total, attente comprise |

- La première instance est préparée au démarrage de la plateforme et reste allumée ; les suivantes démarrent quand les demandes s'accumulent et s'arrêtent après 15 minutes sans appel. Après un redémarrage de Docker, elles sont remplacées toutes seules.
- Une application exportée propose les mêmes routes : votre application peut appeler le serveur d'équipe et se rabattre sur elle s'il ne répond pas. Les deux ont chacun leurs données : un modèle réentraîné d'un côté ne l'est pas de l'autre.
- Appelez depuis **votre serveur**, jamais depuis la page du navigateur : la clé y serait lisible, et ces routes refusent les appels d'un autre site.

## À savoir

- **Validations humaines** : un pipeline qui contient un lien « validation », ou un agent autorisé à poser une question, attend une réponse. Sur un serveur, donnez-la par l'API (`/api/approvals`, `/api/questions`), sinon l'exécution reste en attente.
- **Dossier de travail** : par défaut `/data/workspace`. Un chemin Windows enregistré dans les Paramètres du poste n'existe pas dans le conteneur : montez un volume et réglez le dossier de travail en conséquence avant de copier la base.
- **Webhook local** : le petit serveur de webhook de l'application de bureau (`/hook/<id>`) n'écoute que sur la machine elle-même ; depuis l'extérieur, utilisez `POST /api/hooks/{id}` du mode serveur.
- **Serveurs MCP et scripts** : les commandes configurées doivent exister dans l'image (ajoutez-les à votre propre `Dockerfile` basé sur celui-ci).
- **Bac à sable Docker des agents** : il demande l'accès au démon Docker de l'hôte ; il est inactif dans le conteneur par défaut (voir l'avertissement ci-dessus).
- **Droits sur le volume** : dans le conteneur, le serveur tourne sous un compte sans privilèges (uid 10001). Sous Linux, donnez-lui le dossier monté : `sudo chown -R 10001 serveur-data`.
- **HTTPS** : éteint au départ. Allumez-le avec `--tls auto` ou avec votre certificat (voir [HTTPS](reseau-et-chiffrement.md#https)), ou placez le serveur derrière un proxy qui chiffre (Caddy, nginx, Traefik) ; le `docker-compose.yml` fourni en contient un (profil `https`). Avec le vôtre, lisez d'abord [ce qu'il doit transmettre](installation-serveur.md#4-mettre-le-serveur-derrière-https).
- **À plusieurs** : le même serveur devient un [espace d'équipe](equipe.md) dès qu'on y crée des comptes.
- **Avec SQLite, un seul programme par base** : ne faites pas tourner le serveur et l'application de bureau sur le même fichier `agentforge.db`.
