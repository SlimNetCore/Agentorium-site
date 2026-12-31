# Install the team server {#installer-le-serveur-déquipe}

The team server runs Agentorium without a window, for several people. This page describes how to set it up: the secrets, startup, the database, HTTPS, the first account. Everyday use of the workspace is described in [The team workspace](equipe.md), and the API in [Server mode](serveur.md).

## Overview {#vue-densemble}

1. Prepare three secrets.
2. Start the server, with Docker (recommended) or without.
3. Choose the database: SQLite or PostgreSQL.
4. Put the server behind HTTPS.
5. Create the first administrator account.
6. Enter the model keys and add members.

## 1. Prepare the secrets {#1-préparer-les-secrets}

| Variable | Purpose | Good to know |
|---|---|---|
| `AGENTORIUM_SETUP_TOKEN` | Allows creation of the **first** account. | Without it, no one can take over an empty workspace. It is not used afterwards. |
| `AGENTORIUM_MASTER_KEY` | Encrypts the model keys and tokens entered in the interface (`secrets.enc` file). | **Keep it in a safe place**: if lost, the secrets entered cannot be read. Without it, the interface refuses to save a key. |
| `AGENTORIUM_API_KEY` | HTTP API key for scripts. It acts with the rights of an operator. | **Required** as soon as the server listens anywhere other than on the machine: it refuses to start without it. |

Generate long, random values, for example:

```sh
openssl rand -hex 32
```

A master key shorter than 32 characters, or too regular, triggers a warning at startup.

## 2. Start the server {#2-démarrer-le-serveur}

### With Docker {#avec-docker}

The `docker-compose.yml` file in the repository builds the server from source: **the repository must be present on the server**. No ready-made image of the team server is published.

In the project folder, create a `.env` file:

```
AGENTORIUM_API_KEY=...
AGENTORIUM_SETUP_TOKEN=...
AGENTORIUM_MASTER_KEY=...
AGENTORIUM_DOMAIN=agentorium.exemple.fr
```

then run:

```sh
docker compose --profile https up -d --build
```

The `https` profile adds the Caddy proxy, which gets and renews the certificate for `AGENTORIUM_DOMAIN`. Ports 80 and 443 must be open.

On Linux, give the data folder to the container's user:

```sh
chown -R 10001 serveur-data
```

### Without Docker {#sans-docker}

```sh
cargo build --release -p forge-runtime
cd ui && npm ci && npm run build && cd ..
AGENTORIUM_UI=ui/dist ./target/release/agentorium-server --data ./serveur-data --port 8788
```

`AGENTORIUM_UI` says where the web interface is; without it, the server only offers the API.

| Option | Variable | Default |
|---|---|---|
| `--data <dossier>` | `AGENTORIUM_DATA` | `./data` |
| `--host <adresse>` | `AGENTORIUM_HOST` | `127.0.0.1` |
| `--port <n>` | `PORT` | `8788` |

The server writes its log to standard output, not to a file: hand it to your service manager. The product does not provide for installation as a Windows service.

### Start from scratch or from an existing database {#partir-de-zéro-ou-dune-base-existante}

The server creates its data folder and an empty database if it finds none: a workspace can start from scratch. To start from existing pipelines, copy `agentforge.db` (or a backup renamed this way) into the data folder **before** the first start, with the desktop app closed.

> Never let the server and the desktop app work on the **same** `agentforge.db` file.

## 3. Choose the database {#3-choisir-la-base}

| | SQLite | PostgreSQL |
|---|---|---|
| Setup | nothing to do | an empty database, the `pgvector` extension |
| Several servers | no, only one per database | yes, they share the runs |
| Recovery if a server goes down | no, "Resume" by hand | yes, by another server |
| Automatic backup | yes, at startup and every day | **no**: schedule it with `pg_dump` |
| Copy before update | yes | **no**: `pg_dump` before each update |

For PostgreSQL, set:

```
AGENTORIUM_DATABASE_URL=postgres://compte:motdepasse@hôte:port/base
```

The `docker-compose.yml` provided does not pass this variable to the container: add it to the service's `environment` section.

Knowledge bases require the `pgvector` extension:

```sql
CREATE EXTENSION vector;
```

**Moving from SQLite to PostgreSQL.** With the server stopped, the PostgreSQL database empty and the variable set:

```sh
agentorium-server migrer-vers-postgresql --data ./serveur-data
```

Pipelines, agents, history, settings and knowledge bases are copied; `agentforge.db` is not modified.

## 4. Put the server behind HTTPS {#4-mettre-le-serveur-derrière-https}

At first, the server answers over HTTP. There are two ways to encrypt traffic: a proxy placed in front of it, or the HTTPS built into the server. Choose one or the other, not both.

- **Built-in HTTPS**: start with `--tls-cert` and `--tls-key` (your certificate) or `--tls auto` (certificate created on the spot, to be trusted once on each computer). See [HTTPS and database encryption](reseau-et-chiffrement.md#https).
- **Caddy provided**: nothing more to do than the `https` profile above.
- **Your own proxy**: it must let through the `/api/live` **WebSocket**, which carries the live display, and **write the visitor's address itself** in the `X-Forwarded-For` header. With nginx: `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;`. With HAProxy: `option forwardfor`. Without this, a visitor can announce any address they like and escape the limit on sign-in attempts.
- **Proxy on another machine**: set `AGENTORIUM_TRUSTED_PROXIES` (`private`, or the list of the proxy's addresses). Without this, the server does not believe the source address announced by the proxy, and the limit on sign-in attempts applies to the proxy as a whole.

## 5. Create the first account {#5-créer-le-premier-compte}

1. Open the workspace address. The **"Create the team workspace"** screen appears.
2. Fill in the **Installation token**, your name, your email address and a password of at least 10 characters.
3. Click **"Create the administrator account"**.

This first account is an administrator.

## 6. Enter the keys and add members {#6-saisir-les-clés-et-ajouter-les-membres}

**The model keys.** In **Connectors & Settings** → **AI models** → **Providers and keys**, as on a desktop. They are encrypted in `secrets.enc`. You can also provide them through environment variables:

| Secret | Variable |
|---|---|
| A provider's key | `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`… (`<FOURNISSEUR>_API_KEY`) |
| A connector's token | `AGENTORIUM_SECRET_CONNECTOR_GITHUB`, `…_GITLAB`, `…_JIRA`, `…_BRAVE` |
| A custom tool's secret | `AGENTORIUM_SECRET_TOOL_SECRET_<NOM>` |

**The members.** In **Connectors & Settings** → **Space** → **Team**, "Team workspace" card:

- **Members**: name, email, temporary password, role, then **Add**;
- **Invitations by link**: a role, a validity of 1, 7 or 30 days, then **Create a link**. The link works only once, is shown only once, and never grants the administrator role.

| Role | Can |
|---|---|
| **Reader** | view |
| **Operator** | also: run, stop, respond to approvals, query knowledge bases |
| **Editor** | also: create and edit agents, pipelines, skills and knowledge bases; use the Assistant |
| **Administrator** | also: members, keys, workspace settings, pipeline access, backups, application export |

Sign-in with the company account (SSO OpenID Connect) and account management by the directory (SCIM) are set in the same card; see [Security and privacy](securite.md#comptes-et-droits).

## Connect a computer {#connecter-un-poste}

- **With a browser**: open the workspace address.
- **With the desktop app**: **Connectors & Settings** → **Team**, enter the address or the invitation link, **Join**, then sign in. Without a prefix, `https://` is added: write `http://` for a local test. **Back to local mode** returns to the computer's data.

## What the server limits {#ce-que-le-serveur-limite}

- **Commands on the server machine**: turned off as soon as an account exists. `AGENTORIUM_ALLOW_HOST_COMMANDS=1` restores them; prefer the "Commands in a container" option.
- **Custom tools**: they need the server's Docker engine. Opening it to the container (commented lines in `docker-compose.yml`) amounts to giving the container administrator access to the machine. This setup has not been tried end to end.
- **Sign-in**: five failures block it for fifteen minutes. A session ends after 7 days without use, 30 days at most.
- **Claude Code**: the server cannot use a member's subscription on its own; it goes through that member's desktop app, which must stay open.

## Quick test on one computer {#essai-rapide-sur-un-poste}

Without Docker or HTTPS, to see the team workspace working:

```sh
AGENTORIUM_SETUP_TOKEN=essai AGENTORIUM_MASTER_KEY=essai AGENTORIUM_UI=ui/dist agentorium-server --data ./espace-essai
```

then open `http://127.0.0.1:8788`. These values are only suitable for a test.
