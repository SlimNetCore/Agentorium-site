# Installer le serveur d'équipe

Le serveur d'équipe fait tourner Agentorium sans fenêtre, pour plusieurs personnes. Cette page décrit sa mise en place : les secrets, le démarrage, la base, le HTTPS, le premier compte. L'usage quotidien de l'espace est décrit dans [L'espace d'équipe](equipe.md), et l'API dans [Le mode serveur](serveur.md).

## Vue d'ensemble

1. Préparer trois secrets.
2. Démarrer le serveur, avec Docker (conseillé) ou sans.
3. Choisir la base : SQLite ou PostgreSQL.
4. Mettre le serveur derrière HTTPS.
5. Créer le premier compte administrateur.
6. Saisir les clés des modèles et ajouter les membres.

## 1. Préparer les secrets

| Variable | Rôle | À savoir |
|---|---|---|
| `AGENTORIUM_SETUP_TOKEN` | Autorise la création du **premier** compte. | Sans elle, personne ne peut s'approprier un espace vide. Elle ne sert plus ensuite. |
| `AGENTORIUM_MASTER_KEY` | Chiffre les clés des modèles et les jetons saisis dans l'interface (fichier `secrets.enc`). | **Conservez-la en lieu sûr** : perdue, les secrets saisis sont illisibles. Sans elle, l'interface refuse d'enregistrer une clé. |
| `AGENTORIUM_API_KEY` | Clé de l'API HTTP pour les scripts. Elle agit avec les droits d'un opérateur. | **Obligatoire** dès que le serveur écoute ailleurs que sur la machine : il refuse de démarrer sans elle. |

Générez des valeurs longues et aléatoires, par exemple :

```sh
openssl rand -hex 32
```

Une clé maîtresse de moins de 32 caractères, ou trop régulière, déclenche un avertissement au démarrage.

## 2. Démarrer le serveur

### Avec Docker

Le fichier `docker-compose.yml` du dépôt construit le serveur depuis les sources : **le dépôt doit être présent sur le serveur**. Aucune image prête à l'emploi du serveur d'équipe n'est publiée.

Dans le dossier du projet, créez un fichier `.env` :

```
AGENTORIUM_API_KEY=...
AGENTORIUM_SETUP_TOKEN=...
AGENTORIUM_MASTER_KEY=...
AGENTORIUM_DOMAIN=agentorium.exemple.fr
```

puis lancez :

```sh
docker compose --profile https up -d --build
```

Le profil `https` ajoute le proxy Caddy, qui obtient et renouvelle le certificat pour `AGENTORIUM_DOMAIN`. Les ports 80 et 443 doivent être ouverts.

Sous Linux, donnez le dossier de données à l'utilisateur du conteneur :

```sh
chown -R 10001 serveur-data
```

### Sans Docker

```sh
cargo build --release -p forge-runtime
cd ui && npm ci && npm run build && cd ..
AGENTORIUM_UI=ui/dist ./target/release/agentorium-server --data ./serveur-data --port 8788
```

`AGENTORIUM_UI` indique où se trouve l'interface web ; sans elle, le serveur n'offre que l'API.

| Option | Variable | Défaut |
|---|---|---|
| `--data <dossier>` | `AGENTORIUM_DATA` | `./data` |
| `--host <adresse>` | `AGENTORIUM_HOST` | `127.0.0.1` |
| `--port <n>` | `PORT` | `8788` |

Le serveur écrit son journal sur la sortie standard, pas dans un fichier : confiez-le à votre gestionnaire de services. L'installation en service Windows n'est pas prévue par le produit.

### Partir de zéro ou d'une base existante

Le serveur crée son dossier de données et une base vide s'il n'en trouve pas : un espace peut partir de zéro. Pour partir de pipelines existants, copiez `agentforge.db` (ou une sauvegarde renommée ainsi) dans le dossier de données **avant** le premier démarrage, application de bureau fermée.

> Ne faites jamais travailler le serveur et l'application de bureau sur le **même** fichier `agentforge.db`.

## 3. Choisir la base

| | SQLite | PostgreSQL |
|---|---|---|
| Mise en place | rien à faire | une base vide, l'extension `pgvector` |
| Plusieurs serveurs | non, un seul par base | oui, ils se partagent les exécutions |
| Reprise si un serveur tombe | non, « Reprendre » à la main | oui, par un autre serveur |
| Sauvegarde automatique | oui, au démarrage et chaque jour | **non** : à planifier avec `pg_dump` |
| Copie avant mise à jour | oui | **non** : `pg_dump` avant chaque mise à jour |

Pour PostgreSQL, définissez :

```
AGENTORIUM_DATABASE_URL=postgres://compte:motdepasse@hôte:port/base
```

Le `docker-compose.yml` fourni ne transmet pas cette variable au conteneur : ajoutez-la à la section `environment` du service.

Les bases de connaissance demandent l'extension `pgvector` :

```sql
CREATE EXTENSION vector;
```

**Passer de SQLite à PostgreSQL.** Serveur arrêté, base PostgreSQL vide, variable définie :

```sh
agentorium-server migrer-vers-postgresql --data ./serveur-data
```

Pipelines, agents, historique, réglages et bases de connaissance sont recopiés ; `agentforge.db` n'est pas modifié.

## 4. Mettre le serveur derrière HTTPS

Au départ, le serveur répond en HTTP. Deux façons de chiffrer les échanges : un proxy placé devant lui, ou le HTTPS intégré au serveur. Choisissez l'une ou l'autre, pas les deux.

- **HTTPS intégré** : démarrez avec `--tls-cert` et `--tls-key` (votre certificat) ou `--tls auto` (certificat créé sur place, à accepter une fois sur chaque poste). Voir [HTTPS et chiffrement de la base](reseau-et-chiffrement.md#https).
- **Caddy fourni** : rien d'autre à faire que le profil `https` ci-dessus.
- **Votre propre proxy** : il doit laisser passer la **WebSocket** `/api/live`, qui porte l'affichage en direct, et **écrire lui-même** l'adresse du visiteur dans l'en-tête `X-Forwarded-For`. Avec nginx : `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;`. Avec HAProxy : `option forwardfor`. Sans cela, un visiteur annonce l'adresse de son choix et échappe à la limite des tentatives de connexion.
- **Proxy sur une autre machine** : réglez `AGENTORIUM_TRUSTED_PROXIES` (`private`, ou la liste des adresses du proxy). Sans cela, le serveur ne croit pas l'adresse d'origine annoncée par le proxy, et la limite des tentatives de connexion s'applique au proxy entier.

## 5. Créer le premier compte

1. Ouvrez l'adresse de l'espace. L'écran **« Créer l'espace d'équipe »** s'affiche.
2. Renseignez le **Jeton d'installation**, votre nom, votre adresse e-mail et un mot de passe de 10 caractères au moins.
3. Cliquez sur **« Créer le compte administrateur »**.

Ce premier compte est administrateur.

## 6. Saisir les clés et ajouter les membres

**Les clés des modèles.** Dans **Connecteurs & Paramètres** → **Modèles d'IA** → **Fournisseurs et clés**, comme sur un poste. Elles sont chiffrées dans `secrets.enc`. Vous pouvez aussi les fournir par variables d'environnement :

| Secret | Variable |
|---|---|
| Clé d'un fournisseur | `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`… (`<FOURNISSEUR>_API_KEY`) |
| Jeton d'un connecteur | `AGENTORIUM_SECRET_CONNECTOR_GITHUB`, `…_GITLAB`, `…_JIRA`, `…_BRAVE` |
| Secret d'un outil maison | `AGENTORIUM_SECRET_TOOL_SECRET_<NOM>` |

**Les membres.** Dans **Connecteurs & Paramètres** → **Espace** → **Équipe**, carte « Espace d'équipe » :

- **Membres** : nom, e-mail, mot de passe provisoire, rôle, puis **Ajouter** ;
- **Invitations par lien** : un rôle, une durée de 1, 7 ou 30 jours, puis **Créer un lien**. Le lien ne sert qu'une fois, n'est affiché qu'une fois, et ne donne jamais le rôle d'administrateur.

| Rôle | Peut |
|---|---|
| **Lecteur** | consulter |
| **Opérateur** | en plus : lancer, arrêter, répondre aux validations, interroger les bases de connaissance |
| **Éditeur** | en plus : créer et modifier agents, pipelines, skills et bases ; utiliser l'Assistant |
| **Administrateur** | en plus : membres, clés, réglages de l'espace, accès aux pipelines, sauvegardes, export d'applications |

La connexion par le compte de l'entreprise (SSO OpenID Connect) et la tenue des comptes par l'annuaire (SCIM) se règlent dans la même carte ; voir [Sécurité et confidentialité](securite.md#comptes-et-droits).

## Connecter un poste

- **Par navigateur** : ouvrir l'adresse de l'espace.
- **Par l'application de bureau** : **Connecteurs & Paramètres** → **Équipe**, saisir l'adresse ou le lien d'invitation, **Rejoindre**, puis se connecter. Sans préfixe, `https://` est ajouté : écrivez `http://` pour un essai local. **Revenir au mode local** ramène aux données du poste.

## Ce que le serveur limite

- **Commandes sur la machine du serveur** : coupées dès qu'un compte existe. `AGENTORIUM_ALLOW_HOST_COMMANDS=1` les rétablit ; préférez l'option « Commandes dans un conteneur ».
- **Outils maison** : ils ont besoin du moteur Docker du serveur. L'ouvrir au conteneur (lignes commentées du `docker-compose.yml`) équivaut à lui donner un accès administrateur à la machine. Ce montage n'a pas été essayé de bout en bout.
- **Connexion** : cinq échecs bloquent quinze minutes. Une session s'arrête après 7 jours sans usage, 30 jours au plus.
- **Claude Code** : le serveur ne peut pas utiliser l'abonnement d'un membre par lui-même ; il passe par l'application de bureau de ce membre, qui doit rester ouverte.

## Essai rapide sur un poste

Sans Docker ni HTTPS, pour voir l'espace d'équipe fonctionner :

```sh
AGENTORIUM_SETUP_TOKEN=essai AGENTORIUM_MASTER_KEY=essai AGENTORIUM_UI=ui/dist agentorium-server --data ./espace-essai
```

puis ouvrez `http://127.0.0.1:8788`. Ces valeurs ne conviennent qu'à un essai.
