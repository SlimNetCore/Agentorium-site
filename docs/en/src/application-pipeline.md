# Export a pipeline as a standalone application {#exporter-un-pipeline-en-application-autonome}

A pipeline can leave Agentorium as a **folder that does its job on its own**: you give it a request, it runs its agents and returns the result, with no Agentorium interface and no one to approve.

## Create the application {#créer-lapplication}

Studio → **Export** → target tool **Standalone app (server, API, keys)**. Select a single pipeline, then:

| Field | Purpose |
|---|---|
| **Application name**, **Port** | 8788 by default |
| **Requests handled at the same time** | 4 by default, from 1 to 32 |
| **Days of history kept** | empty: the duration set on the platform, otherwise everything is kept |
| **MCP servers in the app** | those to take along |
| **Companion pipelines** | other pipelines delivered in the same application |
| **Bundled tools** | the custom tools to include |
| **Knowledge base sources**, **Knowledge bases in PostgreSQL** | view only or with updates |
| **Folder where the application is created** | |

What is taken along:

- the agents, their instructions, tools and model;
- their approved skills and their memories;
- their knowledge bases, already indexed;
- the pipeline's links and settings (mode, objective, guardrails, parameters);
- the platform's [masking](securite.md): general guardrails and confidential document fingerprints;
- the MCP servers and connections (repositories, issues), **without their tokens**;
- the pipeline's [custom tools](#outils-maison) and, if you choose, their data and companion pipelines.

What is never taken along: keys, tokens and the values of tool secrets, run history, other pipelines (except checked companions), the working folder and the "local folder" connections of your computer. In the application, you choose the working folder in the page.

## Folder contents {#contenu-du-dossier}

| File | Purpose |
|---|---|
| `agentorium-server.exe` | Agentorium's engine, without an interface |
| `data/agentforge.db` | The pipeline and its know-how |
| `agentorium-app.json` | Name, port, pipeline to run |
| `cles.bat` | Hidden key entry, saved encrypted for the Windows account |
| `start.bat` | Reads the keys, starts the server, opens the page |
| `docker/docker-compose.yml` | Running in a container (Linux server) |
| `LISEZMOI.md` | Instructions for whoever receives the folder |

## Run it {#lancer}

1. Double-click `cles.bat`: each key is asked for without being displayed. The list depends on the pipeline: the provider key of each model, the token of each connection.
2. Double-click `start.bat`.

An encrypted key can only be read on the Windows account and computer where it was entered.

## The entry point {#le-point-dentrée}

The application has an interface (`http://localhost:<port>/`), in a light or dark theme:

- on the left, one field per [declared input](studio.md#entrées-déclarées) of the pipeline (a checkbox for a yes-no), then the request, the files (drag and drop) and past runs, which you can reopen;
- in the center, **Monitoring**: the agents arranged by stage, with what each one is doing right now, its duration and its obstacles;
- on the right, the **Console**: every mission, tool, return, decision and error live. You can filter it by agent (or by clicking its card), by text or to errors only; a line opens with one click; it can be widened, copied and hidden;
- **commands** (Docker, tests) appear there with their output: live while they run, then expanded under their return. When Docker downloads an image, the console gives its name, the bytes received out of the total, the percentage and each completed layer. The `start.bat` window also logs each command, its exit code and its duration;
- a failed or stopped run **resumes where it stopped** (button under the request, or `POST /api/tasks/{id}/resume`): finished agents keep their result. A run cut off or still waiting when the application closes [starts again by itself on restart](#after-a-restart);
- at the end, the **Report**: outcome, duration, actions, tokens and cost, final result (and, when the API returns `result`, that JSON formatted with a **Copy** button), timeline, files produced, then for each agent its result, decisions, obstacles, actions and mission. You can download it as Markdown or HTML, and print it to PDF.

You can do the same through the API:

```
curl -X POST http://localhost:8788/api/run -H "Content-Type: application/json" -d "{\"input\": \"Your request\"}"
```

| Call | Effect |
|---|---|
| `POST /api/run` | Starts the work. `input`: the text. `params`: the values of the declared inputs, by name. `files`: files (`name`, `content_base64`), placed under `entrees/` in the working folder. `wait: true`: wait for the result |
| `POST /api/run` with `pipeline` | Starts another pipeline of the application: a companion **without a trigger**, designated by its name or identifier (`pipelines` in `GET /api/app`) |
| `GET /api/runs/{id}` | State (`status`, `done`) then result (`output`, and `result` if applicable) or error |
| `GET /api/tasks/{id}/steps` | Detailed log of the run |
| `POST /api/tasks/{id}/cancel` | Stop |
| `GET /api/team` | The agents and their links |

The interactive documentation is at `/docs` (Swagger), the OpenAPI description at `/openapi.json`.

### Declared inputs {#les-entrées-déclarées}

If the pipeline [declares inputs](studio.md#entrées-déclarées), you provide them by name in `params`. The page turns them into a form, the OpenAPI description details them, and the folder's `LISEZMOI.md` gives a ready-to-copy call. When the fields say everything, `input` can be omitted: you must then send `params`.

```
curl -X POST http://localhost:8788/api/run -H "Content-Type: application/json" -d "{\"params\": {\"age\": 42, \"urgent\": true}, \"wait\": true}"
```

Types are strict: `"42"` is not a number, `"oui"` is not a yes-no. A missing optional field takes its default value, otherwise stays empty. All discrepancies are refused at once (400), without starting anything; the page displays each line of `problems`:

```json
{ "error": "paramètres refusés", "problems": ["champ obligatoire manquant : « nom »", "« age » doit être un nombre", "champ inconnu : « x »"] }
```

**`result`.** When the pipeline has a single final step and its output is just a JSON object (possibly between ```` ```json ````), the response carries that same object in `result`, ready to read. `output` does not change. An array, text around the object or two final steps: no `result`.

**Protected application.** The details of the fields (labels, descriptions, choices, default values) are given only with the key: the page displays the form once the key is entered; until then it asks for it, and **Run the job** sends nothing (it re-reads the fields, then says what is missing), and `/openapi.json` publishes only the names, types and required fields. An application whose workspace has accounts but no API key cannot be used from the page, which says so: start it with `AGENTORIUM_API_KEY`, or call the API with a session token.

An image or video file is **handed to the agents as a file**: they process it with their tools (reading, commands, MCP servers). It is not sent directly to the model as an image.

## Working folder {#dossier-de-travail}

At the top left of the page, **Change** chooses the folder the application is allowed to act on (browse, or paste a path). The agents read and write directly in it; uploaded files arrive under `entrees/`, one subfolder per upload. With no choice, they work in `data/workspace/`, one subfolder per run.

Outside this folder, the application can do nothing on the machine:

- the file tools refuse any path that leaves it, links included;
- direct commands and "script" nodes are disabled (for MCP servers, see below);
- only `docker` commands go through, and they mount only this folder (Docker must be enabled in the exported pipeline).

The following are refused as a working folder: an entire disk, your profile, system folders and the application's folder. The network (models, web, HTTP calls) remains accessible. `AGENTORIUM_WORKSPACE` forces a folder at startup and locks the choice. `AGENTORIUM_ALLOW_HOST_COMMANDS=1` lifts the confinement: at your own risk.

## MCP servers {#serveurs-mcp}

You choose what happens to them **at export time**:

- **Machine programs, allowed one by one**: all disabled to begin with. The page lists them; checking a server starts it and keeps it allowed. An allowed server has the permissions of your account, **beyond the working folder**: allow only those whose actions you accept. Its program (`npx`, `uvx`…) must be installed on the machine.
- **Locked in Docker**: each server runs in a container that sees only the working folder (mounted at `/workspace`) and the variables declared for it. The network stays open. Only servers started by `npx`, `node`, `uvx`, `uv` or `python` are possible; full paths in their arguments become `/workspace`. The first launch downloads the images. On Windows, Docker means Agentorium's engine (WSL), which must be installed on the machine.

The values of environment variables do not go with the application: `cles.bat` asks for them. A server that is not allowed does not block the start of a run: the agents do without it.

## Knowledge bases {#bases-de-connaissance}

If the pipeline uses knowledge bases, you choose what happens to them **at export time**, base by base: **keep the source** (the application re-reads it as is) or **source to be entered in the application** (the export does not take the source; the base waits for you to fill it in on the page).

The page shows a **Knowledge bases** block (hidden when there is no base): for each one, the type and summary of the source, a form to change it, the watching status, the switch, the **mode**, the interval, **Index now** and the **Log**. Watching works as in the platform (see "Source watching"). Changing a source is refused while a run is in progress or while the base is being indexed; the server's message is shown as is.

- **Mode**: **Continuous watching** (default) re-reads the source continuously; **Check on use** checks it only when a run starts, once before the first agent, for all the bases of the pipeline's agents (again when a run is resumed). If the source is up to date, the run starts without reindexing; otherwise only the changed documents are reindexed, and the run waits. A folder, a Git repository, GitHub, Jira, Confluence, SQLite and SQL with a check query are checked on every run; a website, an SQL database without a check query and an MCP server at most once per interval (15 min by default, **On every use** to always check). GitHub, Jira, Confluence, the web, SQLite and SQL with a check query are re-read in full at least every 24 hours. The mode goes with the base at export time and can be changed in the page (`PUT /api/knowledge/{id}/watch`, field `mode`: `permanente` or `a_l_usage`).
- **Console**: the update appears in the run's console and in the `start.bat` window, at the "Knowledge bases" step: one line at the start ("Updating base "X"…") and one at the end ("Base "X" up to date: 3 documents reindexed, 1 removed."). A check with no change stays silent. If the source does not respond (no answer after 60 seconds) or if the base is in error or has no source, the run continues on the latest index and the console says so ("Base "X": source unreachable (reason). The latest index was used."); the agents find the same note at the end of the result of their search tool.
- **Source folder**: it can be located **outside the working folder**. It is read only by the indexer, read-only; the agents remain confined to the working folder. The following are refused: the application's folder, its data folder, an entire disk, your profile and system folders.
- **Tokens and passwords**: you do not enter them in the page but with `cles`, like the MCP server variables. The page names the missing variable, for example `AGENTORIUM_SECRET_CONNECTOR_JIRA` (token) and `AGENTORIUM_SECRET_CONNECTOR_JIRA_EMAIL` (account). For an SQL database, the password (`AGENTORIUM_SECRET_CONNECTOR_SQL`) is optional and the page does not report it; there is only **one per application**.
- **Write routes**: changing the source or watching, or starting an indexing, with no API key configured is accepted only from the local machine. With an API key, the key is required as for the other routes.
- **MCP sources**: the indexer follows the application's MCP setting, like the agents. The server must be allowed there; with Docker confinement, it runs in the same confined container. Otherwise the base keeps its content, is not watched, and the page says why. The page changes only the server's name: the tool calls and their arguments are defined on the platform, then exported again. An MCP base with "source to be entered" keeps its calls and waits only for the server's name. The call arguments go with the application (it needs them to index): they must not contain any secret, and the export reminds you of this.
- **Application in a container**: the source folder must be **mounted** in the container (read-only is enough), at the same path as the one entered in the page.
- **"Search" step**: the bases it queries go with the application, even if no agent has them, under their original identifier (the step finds them again). In an `.agentorium.json` package, they travel by **name**; on import, a local base with that name takes its place, and a missing base is reported.

### Knowledge bases in PostgreSQL {#bases-dans-postgresql}

For what a knowledge base in PostgreSQL is, how to prepare it and how to index it, see [Large knowledge bases in PostgreSQL](grandes-bases.md). Here, what changes at export time.

The vectors and excerpts of a base stored in PostgreSQL **are not copied**: the application reads them from the same PostgreSQL database. The export takes its definition, its storage (host, port, database, schema, accounts) and, with updates, the source address, **never a password**. At export time, you choose base by base:

- **View only** (default): the application searches with the read account and **never indexes** this base (the source address does not go along, it is not used); "Index now", the API (`POST /api/knowledge/{id}/index`) and watching refuse it, saying "view only". The platform (or another application) keeps it up to date.
- **With updates**: the application also has the write account and indexes, like the platform. **Only one writer at a time, platform included**: before writing, indexing takes a write right (lease) held in PostgreSQL, valid for two minutes and renewed while it runs. A second writer is refused with the name of the one writing and the time its right ends; if the writer crashed, its right expires and the next one takes it over. Every write checks, within its transaction, that the right is still its own: a writer that has lost it (database unreachable for too long) stops without writing anything more. Deleting the base or changing its embedding model also requires this right. The time that counts is that of the PostgreSQL server, not of the computers. The page and the API (`GET /api/knowledge`, field `lease`) say who holds the right and until when.

To configure on the application's machine:

| What | Where |
|---|---|
| Password of the vector read account | `cles.bat`: `AGENTORIUM_SECRET_KB_PG_<BASE>_READ` |
| Password of the write account (updates only) | `cles.bat`: `AGENTORIUM_SECRET_KB_PG_<BASE>_WRITE` |
| Password of the "table" source (updates only) | `cles.bat`: `AGENTORIUM_SECRET_KB_PG_<BASE>_SOURCE` |
| Source address, if it was left "to be entered" | the page, **Knowledge bases** block (without account or password in the address) |
| Address of the vector database (host, port, database, schema, accounts) | the page, same block, or `PUT /api/knowledge/{id}/storage`; the platform's address is suggested. It must remain distinct from the source; a view-only base gains no write account this way. New server (host, port) or new account: the known password remains tied to the old one and is **never sent** to the new one (nothing is erased from the keychain); change it with `cles`, or, if it is already valid for the new server, give it again in the same request (`password_read`, `password_write`: it is stored nowhere) |

`<BASE>` is the base's identifier in uppercase, hyphens replaced by `_`; the export summary and `LISEZMOI.md` give the exact names. The page names the missing variables. Without a source address or a vector database address, indexing refuses to start and says which one is missing (a view-only base first says that it is not indexed here). Keep the same source address as on the platform: a different address makes the table be read again from the beginning.

These bases do not touch the **working folder**: the source and the vectors are read over the network; an SQLite "table" source follows the rules of a source folder. The agents remain confined to their folder.

## Custom tools {#outils-maison}

The application takes along the [custom tools](outils-maison.md) that the pipeline and its companions use. The export window lists them with their access.

- **Activation**: a tool enabled here is enabled in the application, as long as its code is the one that was reviewed. An **inactive tool will not run there**, and the export tells you: enable it, then export again.
- **Companion pipelines**: a retraining, a maintenance job. Check them at export time (including those started by a "sub-pipeline" step); their schedules and triggers run in the application, and the page lets you start, suspend and resume them. A watched folder is read only if it is inside the working folder.
- **Data**: each data folder can be taken along. A new export to the same application **keeps its data** as long as you do not confirm replacing it; after a replacement, the page's **Return to the data from…** button brings back the previous version. A folder that is empty here erases nothing. The data is in `data/outils/donnees/`.
- **Secrets**: under the names `AGENTORIUM_SECRET_TOOL_SECRET_<NOM>`. Only `cles.bat` (Windows) asks for the values; on Linux or macOS, write them by hand in `cles.sh`.
- **Docker open to agents**: a tool that requires secrets does not run while the application opens Docker to its agents (they could read those secrets in the container).
- **Docker**: the application's machine needs it. The images are built on first launch, with network access; the page and the window follow the progress.
  - Windows: **Docker engine** block of the page, **Install** button (engine under WSL). Installation can be requested only **from the application's PC**, even with an API key or an account.
  - Linux: the machine's Docker, which you install.
  - Container: in `docker/docker-compose.yml`, uncomment the access to the engine and `AGENTORIUM_HOST_DATA` (the absolute path, **on the server**, of the application's `data` folder). Without it, a pipeline with tools refuses to start. See the [warning about access to the engine](serveur.md#les-outils-maison-sur-un-serveur).
- **Permissions**: the API key suspends, resumes and restores data. For a member with an account, restoring requires the administrator role, suspending or resuming a companion the permission to edit.

**Re-exporting a running application is refused**: its server holds the `data/application.lock` file, and a second launch of the same folder is refused too. Close the application before exporting. An application exported with an older version does not take this lock; it is not guaranteed between a Docker Desktop container and its machine, or on a network share.

The application contains a copy of the `agentorium-server` program delivered with your Agentorium. From the sources, rebuild it (`cargo build --release -p forge-runtime`) before exporting: an older program does not know about tools.

> **Not tested**: no exported app has yet run a tool with a real Docker, neither on Linux nor in a container; neither has installing the engine from the page.

## Autonomy {#autonomie}

By default, in an exported application, every run is autonomous: a human validation is granted, an action to confirm is allowed, a question receives the answer “decide yourself”. Budget, turn limits and command rules still apply. Only export this way pipelines whose every action you accept without review.

### Keeping human validations {#garder-les-validations-humaines}

The **“Keep human validations”** box, unchecked by default, exports an application where a person decides:

- the page shows a block of pending items: validations between steps, approvals before an action or a write, and the agents' questions, with Approve, Refuse and a comment;
- the API lists what is waiting (`GET /api/approvals`) and answers it (`POST /api/approvals/{task}/{agent}`, or `POST /api/questions/{id}` for a question); `GET /api/runs/{id}` carries `"waiting": true` while a run waits;
- these routes need the same key or account as the others; a **per-application key** cannot approve: it starts runs and reads their results;
- access to folders of the machine stays refused to the agents;
- an instance's own “autonomous” setting does not follow the application: the export box decides.

A run cut while it was waiting is resumed like any other.

The page also offers a **dry run** when a pipeline has a [writing step](studio.md#étapes-qui-écrivent); in the API, `"dry_run": true` in `POST /api/run`.

## Secrets of HTTP steps {#secrets-des-étapes-http}

The `{{secret.NAME}}` secrets of HTTP steps are **never in the exported folder**: only their names and allowed hosts follow it. `cles.bat` (or `cles.sh`) asks for their values, read from the `AGENTORIUM_SECRET_HTTP_NAME` variables. The [connections](studio.md#secrets-et-connexions) the steps pick follow the application, without the passwords. Exporting again into the same folder keeps the write journal; if it cannot be read, the export is refused and nothing is replaced. Writes of a pipeline that is no longer included stay in the old database (`data/agentforge-precedent-<n>.db`), read again at the next export.

## Opening to the network {#ouvrir-au-réseau}

By default the application listens only on its own machine. With `--host 0.0.0.0`, the `AGENTORIUM_API_KEY` variable becomes required, and every call carries the `X-API-Key` header.

### One key per application {#une-clé-par-application}

`AGENTORIUM_API_KEY` opens everything: keep it for administration. For each application that calls this one, an administrator creates a key in its name (account button, **API keys per application**), limited to an instance if needed. The key is displayed only when created; only its fingerprint is saved.

```bash
curl -X POST https://votre-serveur/api/run -H "X-API-Key: agk_…" -H "Content-Type: application/json" -d '{"input":"Process request 42","instance":"<identifier>"}'
curl https://votre-serveur/api/runs/<id> -H "X-API-Key: agk_…"
```

Such a key only lets you start runs (`POST /api/run`) and re-read **its own** runs (`GET /api/runs/{id}`). When limited to instances, it must name one of them in `instance`. **Removing** a key stops it immediately, without touching the others or restarting; the list shows its last call. Managing keys requires an administrator account. Re-exporting the application into the same folder **keeps these keys** (accounts, however, have to be recreated); a key limited to an instance created in the application's page no longer works, since the instance no longer exists: create a new one.

An already exported app keeps its old interface: re-export it into the same folder to update it.

## Simultaneous requests {#demandes-simultanées}

At export time, "Requests handled at the same time" sets how many runs run at once (4 by default, 32 at most); the others wait their turn. All the application's pipelines share these slots.

## After a restart

Runs that were waiting or cut off **start again by themselves**, under the same identifier: the caller keeps following the same address. Finished steps keep their result.

One exception: if an interrupted step may **already have acted** (HTTP send not marked "This step writes to an application", script, sub-pipeline, tool with network access or writing its data, agent with tools), the run stays failed and names that step. Check, then "Resume". After three automatic resumes, a run is no longer restarted by itself.

## Many requests

- Send with `wait: false` (the default), follow the returned address, and retry after the given delay if you get `429`.
- Choose "Days of history kept": without a duration, the database grows forever.
- Mark sends "This step writes to an application": a given key is sent only once, even after a cut or a repeated request.
- With a local model, keep it in memory (`OLLAMA_KEEP_ALIVE=-1` on the Ollama machine) and avoid a second local model, such as the one that rereads sends for confidentiality, pushing it out: every request would wait for it to load again.

## Rate and size limits {#plafonds-de-débit-et-de-taille}

An exposed application cannot be flooded, nor have its memory filled:

- **120 requests per minute per caller** (per API key, otherwise per address). Beyond that, `POST /api/run` responds `429` with the `Retry-After` header (seconds to wait).
- **64 MB per request**, files included. Beyond that: `413`.

Both are set in the application's `quotas` setting: `max_runs_per_minute` (0: no limit) and `max_request_mb` (512 at most).

## Additional details {#compléments}

- **The folder** also contains `start.sh`, `cles.sh`, `docker/.env.example` and the working folder `data/workspace/`. `start.bat` asks for a missing key before starting.
- **`POST /api/run`** also accepts `title`, `instance` (the instance identifier) and files. Other routes: `/api/instances`, `/api/companions`, `/api/workspace`, `/api/folders`, `/api/mcp`, `/api/tools`, `/api/engine`, `/api/data/{nom}`.
- **Instances**: the application's page has an "Instance" block, with "Manage" and "+ Instance". Automatic launches go to the instance marked "automatic". See [Instances](instances.md).
- **Accounts**: the application can have its own members and company sign-in (SSO), and reserve an instance for some of them.
- **AI notice**: fixed at export time; `GET /api/runs/{id}` then carries `ai_generated` and `ai_notice`.
- **Limits**: 120 requests per minute per caller, 64 MB per request (adjustable). Beyond that: 429 and 413 responses.
- **Network**: the application refuses to start on an address open to the network without `AGENTORIUM_API_KEY`.
