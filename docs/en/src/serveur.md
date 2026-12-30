# Server mode (no interface, Docker) {#le-mode-serveur-sans-interface-docker}

`agentorium-server` runs Agentorium **without a window**: on a server, in a container, or in the background. It runs the same pipelines as the desktop app, with the same engine:

- pipeline **schedules and triggers** (fixed time, interval, watched folder, Jira, Slack, Teams, email) run continuously;
- an **HTTP API** starts pipelines, follows runs and answers approvals.

The next due time of an interval schedule is saved: a restart does not reset the countdown. A due time that passed while the application was stopped is made up with a single run at startup.

You design and fine-tune your pipelines in the desktop app; the server runs them.

## 1. Prepare the data {#1-préparer-les-données}

The server creates its data folder and an empty database if it finds none. To start from your existing pipelines, put **`agentforge.db`**, the desktop app's database, in that folder (this is optional):

1. Close the desktop app (or use a backup: Connectors & Settings → Space → Backups).
2. Copy `agentforge.db` (or a file from `sauvegardes/`, renamed to `agentforge.db`) into the server's data folder.

**Keys and tokens are not in the database**: they stay in your computer's keychain. The server reads them from environment variables:

| Secret | Variable |
|---|---|
| Model provider key | `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`, `AZURE_OPENAI_API_KEY`, `BEDROCK_API_KEY`, `VERTEX_API_KEY` |
| Token of a global connector | `AGENTORIUM_SECRET_CONNECTOR_GITHUB`, `…_GITLAB`, `…_JIRA`, `…_BRAVE` |
| Token of a named connection | `AGENTORIUM_SECRET_CONNECTOR_CONN_<IDENTIFIANT>` |
| Secret of a [custom tool](outils-maison.md) | `AGENTORIUM_SECRET_TOOL_SECRET_<NOM>` |

## SQLite or PostgreSQL {#sqlite-ou-postgresql}

With no setting, the server stores everything in the `agentforge.db` file (**SQLite**) in its data folder. It uses **PostgreSQL** if the `AGENTORIUM_DATABASE_URL` variable gives the address of a database (`postgres://compte:motdepasse@hôte:port/base`), with the **pgvector** extension enabled. Several servers can then share the same database: they split the runs between them, and one server takes over the runs of another that goes down. The desktop app is always on SQLite.

**Moving from SQLite to PostgreSQL.** Close the application or the server, put `agentforge.db` in the data folder, then, with the variable set and an empty PostgreSQL database:

```sh
agentorium-server migrer-vers-postgresql --data ./serveur-data
```

Pipelines, agents, history, settings and knowledge bases are copied over; `agentforge.db` is not modified. You still have to provide the keys and tokens, as above. Then start the server with the same variable.

**Backing up.** Connectors & Settings → Space → Backups writes a file to `sauvegardes/`, in the same format as on SQLite. On PostgreSQL, no copy is made at start; the card offers **one a day** (off by default; with several servers, only one does it). Otherwise nothing is copied automatically, neither at startup nor every day: ask for a backup, or schedule `pg_dump` (a scheduled task of your operating system), for example every night:

```bash
pg_dump -Fc "$AGENTORIUM_DATABASE_URL" > agentorium-$(date +%F).dump
```

You reload this file with `pg_restore --clean --if-exists -d "$AGENTORIUM_DATABASE_URL" agentorium-AAAA-MM-JJ.dump`, with all servers stopped. Also back up the server's data folder: it holds the encrypted secrets file and the custom tools' data, which the database does not have.

**Restoring on PostgreSQL.** Stop **all** the servers of the database, then:

```sh
agentorium-server restaurer ./serveur-data/sauvegardes/manuelle-20260101-120000.db --data ./serveur-data
```

The whole content of the database is replaced; the old content is first saved to `sauvegardes/avant-restauration-<date>.db`. The command refuses if a server is still working on the database. Run it with the server's variables, including the `AGENTORIUM_MASTER_KEY` key: the [evidence record](confiance.md) will then say why its latest seals disappeared. Runs that were in progress at the time of the backup are marked as failed, to be resumed by hand.

## Several organisations on one machine {#plusieurs-organisations-sur-une-machine}

```sh
agentorium-server --organisations organisations.json --host 0.0.0.0 --port 8788 --tls auto
```

```json
{ "organisations": [
  { "name": "alpha", "hosts": ["alpha.example.com"], "port": 9001 },
  { "name": "beta",  "hosts": ["beta.example.com"],  "port": 9002 }
] }
```

Each organisation has **its own server**, data folder (`<data>/<name>`), accounts and keys; nothing is shared. The program routes each request by domain name. A variable of one organisation is written `AGENTORIUM_ORG_<NAME>__<VARIABLE>` (for example `AGENTORIUM_ORG_ALPHA__AGENTORIUM_MASTER_KEY`); keys and tokens without that prefix are passed to none. To create the first account of an organisation, give it its setup token (`AGENTORIUM_ORG_<NAME>__AGENTORIUM_SETUP_TOKEN`): without it, account creation stays closed.

## Kubernetes {#kubernetes}

The files in `deploy/kubernetes/` deploy a server with its volume, service and HTTPS ingress (see their `README.md`). They have not yet been tried on a real cluster.

## 2. Run with Docker {#2-lancer-avec-docker}

```sh
mkdir serveur-data && cp /chemin/vers/agentforge.db serveur-data/
printf 'AGENTORIUM_API_KEY=a-long-secret-string\nANTHROPIC_API_KEY=...\n' > .env
docker compose up -d --build
curl http://127.0.0.1:8788/api/health
```

Without Compose:

```sh
docker build -t agentorium-server .
docker run -d -p 127.0.0.1:8788:8788 -v "$PWD/serveur-data:/data" \
  -e AGENTORIUM_API_KEY=a-long-secret-string -e ANTHROPIC_API_KEY=... agentorium-server
```

## 3. Run without Docker {#3-lancer-sans-docker}

```sh
cargo build --release -p forge-runtime
./target/release/agentorium-server --data ./serveur-data --port 8788
```

| Option | Variable | Default |
|---|---|---|
| `--data <dossier>` | `AGENTORIUM_DATA` | `./data` |
| `--host <adresse>` | `AGENTORIUM_HOST` | `127.0.0.1` |
| `--port <n>` | `PORT` | `8788` |
| — | `AGENTORIUM_API_KEY` | none |
| — | `AGENTORIUM_DATABASE_URL` | SQLite |
| — | `AGENTORIUM_MASTER_KEY`, `AGENTORIUM_SETUP_TOKEN` | see [Install the team server](installation-serveur.md) |
| — | `AGENTORIUM_UI` | web interface folder |
| — | `AGENTORIUM_TRUSTED_PROXIES` | the local machine only |
| — | `AGENTORIUM_ALLOW_HOST_COMMANDS` | host commands refused |
| — | `AGENTORIUM_TOOLS_DIR` | `outils-deposes` |
| — | `TZ` | time zone of fixed-time schedules |

The provided `docker-compose.yml` passes only the Anthropic and OpenAI keys to the container: add the other variables you need.

As soon as the server listens anywhere other than the local machine (`--host 0.0.0.0`, as in the Docker image), **`AGENTORIUM_API_KEY` is required**: the server refuses to start without it.

## 4. The API {#4-lapi}

All routes except `/api/health` require the key, in the `X-API-Key` or `Authorization: Bearer` header. On a team workspace, a member's session gives access according to their role. Webhooks have their own token; the `X-Agentorium-Delivery` header lets the server ignore a delivery repeated within 24 hours. `GET /api/tasks` accepts `limit` from 1 to 500 (50 by default). Starting a run through the API does not accept attached files.

| Method and route | Purpose |
|---|---|
| `GET /api/health` | Server status, number of agents and pipelines |
| `GET /api/pipelines` | List of pipelines |
| `POST /api/pipelines/{id ou nom}/runs` | Starts a pipeline. Body: `{"input": "…", "params": {…}, "instance": "…", "title": "…", "wait": false}` |
| `GET /api/tasks?limit=50` | Latest runs |
| `GET /api/tasks/{id}` | Status, result or error of a run |
| `GET /api/tasks/{id}/steps` | Detailed trace (the agents' steps) |
| `POST /api/tasks/{id}/cancel` | Stops a run |
| `POST /api/tasks/{id}/resume` | Resumes a failed run (`{"from_agent_id": "…"}` optional) |
| `GET /api/approvals` | Approvals and questions waiting for a person |
| `POST /api/approvals/{tâche}/{agent}` | Decides an approval: `{"approve": true, "edited": "…"}` or `{"approve": false, "feedback": "…"}` |
| `POST /api/questions/{id}` | Answers a question from an agent: `{"answer": "…"}` |
| `POST /api/hooks/{id du pipeline}` | **Webhook**: the body of the request becomes the instruction. It opens with the webhook token, not with the API key (see below) |

Example:

```sh
# Start and wait for the result
curl -X POST http://127.0.0.1:8788/api/pipelines/Jira%20%E2%86%92%20MR/runs \
  -H "X-API-Key: $AGENTORIUM_API_KEY" -H "Content-Type: application/json" \
  -d '{"input": "Fix ticket PAY-42", "wait": true}'

# Start without waiting (202 response), then follow
curl -X POST http://127.0.0.1:8788/api/pipelines/<id>/runs -H "X-API-Key: $AGENTORIUM_API_KEY" \
  -H "Content-Type: application/json" -d '{"input": "…"}'
curl http://127.0.0.1:8788/api/tasks/<task id> -H "X-API-Key: $AGENTORIUM_API_KEY"
```

**Choosing an instance.** `instance` (its identifier or name) gives the work to that instance: its space, its settings and its memory. Without this field, the general pipeline does the work. An unknown instance is refused (404): the general pipeline never runs in its place.

```sh
curl -X POST http://127.0.0.1:8788/api/pipelines/<name>/runs -H "X-API-Key: $AGENTORIUM_API_KEY" \
  -H "Content-Type: application/json" -d '{"input": "…", "instance": "Client A", "wait": true}'
```

**Waiting for the result.** With `"wait": true`, the response arrives when the run ends; set your caller's timeout accordingly. For a long job, leave `wait` at `false` and poll `GET /api/tasks/{id}` until `succeeded`, `failed` or `cancelled`.

**When the API refuses.** The code tells you whether it is worth trying again; the reason is in `error`.

| Code | Meaning |
|---|---|
| 400 | Badly written request: missing parameter, forbidden path |
| 401, 403 | Missing key or account; insufficient permission or workspace rule |
| 404 | Pipeline, run or file not found |
| 409 | The current state prevents it: pipeline disabled, pre-run check not passed, run already in progress |
| 500 | Failure: model stopped, disk full, database or secrets vault unreadable. The only one worth retrying |

## 5. Webhook: let a third-party service start a pipeline {#5-webhook--laisser-un-service-tiers-lancer-un-pipeline}

The API key grants every permission. For an external service (Teams through Power Automate, Zapier, GitHub, a form…), use the **webhook** instead: it can only start pipelines whose trigger is "Webhook".

1. In the studio, give the pipeline the **Webhook** trigger and create the token (it is shared by all pipelines).
2. On the server, provide this token in the `AGENTORIUM_SECRET_WEBHOOK_TOKEN` variable.
3. Call the route, with the text of the request as the instruction:

```sh
curl -X POST https://votre-serveur/api/hooks/<pipeline id>   -H "X-Agentorium-Token: $JETON" --data "Summarize the following request: …"
```

The response (202) contains `task_id`. With **Teams**, create in Power Automate a flow "When a new channel message is added" followed by an **HTTP** `POST` action to this address, with the `X-Agentorium-Token` header and the message text as the body.

The **Slack**, **Microsoft Teams** and **email (IMAP)** triggers need no public address: the server polls the channel or mailbox itself. You provide their secrets through `AGENTORIUM_SECRET_CONNECTOR_SLACK` (bot token), `AGENTORIUM_SECRET_CONNECTOR_TEAMS` (Microsoft application secret), `AGENTORIUM_SECRET_TRIGGER_TEAMS_<ID DU PIPELINE>` (channel webhook address, for the reply) and `AGENTORIUM_SECRET_TRIGGER_EMAIL_<ID DU PIPELINE>` (mailbox password; the identifier in uppercase, hyphens replaced by `_`).

## Custom tools on a server {#les-outils-maison-sur-un-serveur}

A pipeline that uses a [custom tool](outils-maison.md) needs a Docker engine. Tools that are enabled stay enabled with the copied database; their data is not in it: also copy the `outils/donnees/` folder into the server's data folder.

- **Without a container, on Linux**: install Docker, start it, and let the server's account use it.
- **Without a container, on Windows**: the server uses Agentorium's WSL engine.
- **In the provided container**: the engine is that of the host machine. In `docker-compose.yml`, uncomment all of the following together:
  - `group_add`, with the number of the machine's `docker` group;
  - the `/var/run/docker.sock` volume;
  - `AGENTORIUM_HOST_DATA`, the absolute path **on the machine** of the folder mounted at `/data` (it starts with `/` and does not contain `:`). The engine cannot see the container's paths; without this variable, a pipeline with tools refuses to start.

> **Giving access to the Docker engine is the same as giving administrator access to the machine.** Anyone who takes control of the Agentorium server, and any agent allowed to run commands, can take advantage of it. Do this only on a machine dedicated to this use, or one where you accept that risk.

> **Not tested**: custom tools have not yet been run with a real Linux Docker or from this container.

## Calling a tool directly {#appeler-un-outil-directement}

To answer many requests at once (a grade, a score, a check), an application can call a tool without starting a pipeline. On the **Tools** page, check **Permanent tool** (its container stays running; "Instances" sets the maximum number, from 1 to 8) and **Callable through the API**, then reactivate the tool. A permanent tool has no secrets, no network and no data writes, and its script defines `main()`, which reads its parameters as JSON from standard input and writes its result to standard output (the script calls it under `if __name__ == "__main__":`, which the test executes). The body of the call is `{"args": {…}}`.

The number, through the direct route:

```bash
curl -X POST http://127.0.0.1:8788/api/tools/noter_dossier/call -H "X-API-Key: $AGENTORIUM_API_KEY" \
  -H "Content-Type: application/json" -d '{"args": {"dossier_id": "12345"}}'
# {"result": {…}, "duration_ms": 42}
```

The written explanation, slower, through the pipeline, without waiting:

```bash
curl -X POST http://127.0.0.1:8788/api/pipelines/<name or identifier>/runs -H "X-API-Key: $AGENTORIUM_API_KEY" \
  -H "Content-Type: application/json" -d '{"input": "Explain file 12345", "wait": false}'
curl http://127.0.0.1:8788/api/tasks/<run id> -H "X-API-Key: $AGENTORIUM_API_KEY"
```

A direct call does not create a run: **no masking and no human approval**. It is recorded in a separate log (tool, caller, success, duration; neither parameters nor result; 20,000 lines). The parameters and the result are checked against the tool's schemas.

| Response | Meaning |
|---|---|
| 200 | `result` (matching the tool's schema) and `duration_ms` |
| 400 | Parameters refused; the response says which ones |
| 401, 403 | Missing key or account, role without permission to run, or a call from another machine with no key configured |
| 404 | No callable tool with that name (missing, inactive or not checked: the response is the same) |
| 429 | Too many requests waiting (200 per tool): try again a little later |
| 502 | The tool failed or its result is invalid |
| 503 | The platform cannot run it: Docker engine missing, image to rebuild (reactivate the tool), shutdown in progress |
| 504 | The tool's timeout exceeded, or 60 seconds in total, including waiting |

- The first instance is prepared when the platform starts and stays running; further ones start when requests pile up and stop after 15 minutes without a call. After Docker restarts, they are replaced automatically.
- An exported app offers the same routes: your application can call the team server and fall back to the exported app if the server does not answer. Each has its own data: a model retrained on one side is not retrained on the other.
- Call from **your server**, never from the browser page: the key would be readable there, and these routes refuse calls from another site.

## Good to know {#à-savoir}

- **Human approvals**: a pipeline that contains an "approval" link, or an agent allowed to ask a question, waits for an answer. On a server, give it through the API (`/api/approvals`, `/api/questions`), otherwise the run stays waiting.
- **Working folder**: `/data/workspace` by default. A Windows path saved in your computer's Settings does not exist in the container: mount a volume and set the working folder accordingly before copying the database.
- **Local webhook**: the desktop app's small webhook server (`/hook/<id>`) listens only on the machine itself; from outside, use server mode's `POST /api/hooks/{id}`.
- **MCP servers and scripts**: the configured commands must exist in the image (add them to your own `Dockerfile` based on this one).
- **Docker sandbox for agents**: it requires access to the host's Docker daemon; it is inactive in the container by default (see the warning above).
- **Permissions on the volume**: in the container, the server runs under an unprivileged account (uid 10001). On Linux, give it the mounted folder: `sudo chown -R 10001 serveur-data`.
- **HTTPS**: off by default. Turn it on with `--tls auto` or with your certificate (see [HTTPS](reseau-et-chiffrement.md#https)), or put the server behind a proxy that encrypts (Caddy, nginx, Traefik); the provided `docker-compose.yml` contains one (`https` profile).
- **Several people**: the same server becomes a [team workspace](equipe.md) as soon as accounts are created on it.
- **With SQLite, only one program per database**: do not run the server and the desktop app on the same `agentforge.db` file.
