# Exported app: chat, widget and iframe {#application-exportée--chat-widget-et-iframe}

*Export as a standalone application* (the **Export as app** button on the Knowledge & Chat screen; the chat's "Export" button, on the other hand, saves the conversation) creates a folder that works without Agentorium: the chosen agents, their indexed knowledge bases, and `agentorium-serve`, a server that contains everything. At export time, you choose the language model (each agent's own, or a single one for all), the theme, the icon and the chat logo. The folder's `cles.bat` file receives the expected variables: paste your key there. Each agent takes with it the knowledge bases marked "in chat · exported" in the Knowledge panel.

You can deliver this folder in three ways, with the **same chat interface**.

| Delivery | Address | Use |
|---|---|---|
| Standalone app | `http://hôte:port/` | Full chat page, with conversation history |
| Iframe | `http://hôte:port/embed` | The chat inside an existing page or intranet |
| Widget (script) | `http://hôte:port/widget.js` | A floating chat bubble to add to any web application |

The REST API and its Swagger documentation (`/docs`) remain available for a custom integration.

## Chat features {#les-fonctions-du-chat}

These are the same as in Agentorium's knowledge chat:

- **streamed** answers, with clickable `[n]` citations that open the excerpt (file, lines); the **rewritten question** used for the search is shown under the answer;
- **file filter**: limit the search to certain files, with a search box in the list;
- **knowledge bases queried**: among the agent's bases (all by default), plus *more context* (25 excerpts instead of 10) and *re-ranking* by the model;
- **edit** a sent question, **regenerate** (also with more context), **stop**, **copy**, rate 👍 / 👎;
- **export** the conversation as Markdown;
- conversation **history**, kept in the user's browser (40 at most); light or dark theme;
- **[answer recall](confiance.md#rappel-des-réponses)**: when a conversation is reopened, a note appears under the answers whose document has changed (not in the widget);
- several agents: a selector appears as soon as there are two or more.

## Embed the chat in an existing application {#intégrer-le-chat-dans-une-application-existante}

In the export window, the **Integration into other applications (optional)** section asks for:

- the **allowed origins**: the pages (`https://intranet.exemple.fr`, `https://crm.exemple.fr`…) that will be able to display the chat; an origin is written `https://hôte[:port]`, without a path;
- the bubble's **title** and its accent **color** (optional).

The export generates a random **widget key** and shows the two snippets to copy; the folder's `integration.html` file repeats them.

```html
<!-- Chat bubble: paste before </body> -->
<script src="https://assistant.exemple.fr/widget.js" data-key="CLÉ" defer></script>

<!-- Or the chat inside the page -->
<iframe src="https://assistant.exemple.fr/embed#k=CLÉ" title="Assistant" style="width:100%;height:640px;border:0"></iframe>
```

Replace the address with that of your server (behind an HTTPS proxy in production). The script accepts `data-title`, `data-accent` (color) and `data-position="left"`. The chat opens in an iframe: your page's styles do not affect it, and it does not affect yours.

### Security {#sécurité}

- The **widget key** is public by nature (it is in your application's page). It opens only the chat (`/api/info`, `/api/agents`, an agent's files, `/api/chat`, `/api/chat/stream`): never raw search, the list of knowledge bases or reindexing, which remain reserved for the API key (`AGENTORIUM_API_KEY`). In the iframe, it travels in the URL fragment (`#k=…`): it is never sent in a page request.
- The server checks the **allowed origins**: a browser request that comes neither from the server itself nor from a declared origin is refused (403), and CORS headers are returned only for declared origins. The `/embed` page accepts being framed only by these origins (`frame-ancestors`); the `/` page does not accept it from anyone but itself.
- **`AGENTORIUM_API_KEY` is required** as soon as the server listens anywhere other than the local machine (`--host 0.0.0.0`, as in the Docker image): it refuses to start without it. On the local machine, without a key, the API stays open and the widget key is not required.
- You can change the origins afterwards in `agentorium-app.json`, `widget` block (`key`, `origins`, `title`, `accent`, `greeting`, `position`); restart the server. To change the key, replace `key` (and the `data-key` value in the pages).
- A chat user sees all of the agent's knowledge bases, and only those: access is never widened by the request (a base outside the access is ignored).

## Knowledge bases and watching {#bases-de-connaissance-et-surveillance}

**At export time.** For each knowledge base, the export window asks what becomes of its source: **keep** it (the settings and indexed content go along, and the application watches the source as soon as it starts; addresses are stripped of any identifier, and passwords and tokens never go along) or **ask** for it (the base goes empty, with its type and its privacy fields, and the source is entered in the application). *Sensitive* bases keep their mark.

**The panel.** In the standalone app, the **Knowledge bases** button (absent from the `/embed` page and from the widget) opens a panel: for each base, its name, the "sensitive" badge if applicable, the type and summary of the source, the watching status ("Checked 3 min ago · next in 12 min", "Error: …", "Source to be defined"), the source form (path for a folder or a Git repository; address, depth and number of pages for the web; address, email and space for Confluence; repository, issues and pull requests for GitHub; JQL query for Jira; file or address for SQL), **Save source**, **Index now**, the watching switch, the **mode** (continuous watching or check on use), the interval and the **log** (last 50 lines). The type of a base does not change in the application. The privacy fields of an SQL source (readable tables, masked columns, queries, number of rows) are shown read-only: you set them on the platform, then export again.

**Continuous watching** (default mode). A remote source is checked at the chosen interval: 1 min, 5 min, 15 min (default), 1 h, 6 h or 24 h. A local folder or Git repository is checked every 20 seconds, with no interval choice. When the content has changed, the base is reindexed automatically.

**Check on use.** The source is checked only when the base is used: before the chat answers (page, widget, `/api/chat`, `/api/chat/stream`) and before a search (`/api/search`). The answer waits for the update to finish, and only what has changed is reindexed. A folder, a Git repository, GitHub, Jira, Confluence, an SQLite database and an SQL database with a check query are checked on every use; a website and an SQL database without a check query at most once per interval (15 min by default, **On every use** to always check). GitHub, Jira, Confluence, the web, SQLite and SQL with a check query are also re-read in full at least every 24 hours, on the first use after that deadline. The first indexing of a base and the replacement after a source change are still done right away, whatever the mode. During the update, the answer bubble shows "Updating base "X"…" with the number of files processed, then a line under the answer ("Base "X" up to date: 2 documents reindexed."); the server window shows a timestamped line at the start and at the end. The `/api/chat/stream` stream carries this information in the `updating` and `notice` events; the `/api/search` response does not change shape. The mode, pause and interval set on the platform go along with the base at export time.

**Source that does not respond.** Nothing is blocked: a network request with no answer after 60 seconds counts as unreachable, and the answer is based on the latest index. The chat says so under the answer ("Base "X": source unreachable (reason). The latest index was used."), and the log records the error only once for the series. In both modes, a base in error or without a source that is queried by the chat reports it the same way; a paused base gives no warning.

**Protected index.** An unreachable source (network down, folder unmounted, token refused) never empties the index: the old documents remain searchable, the error is shown and logged, and the base updates as soon as the source comes back ("Source restored").

**Log.** Each base keeps the events of its watching: change detected, reindexing (files indexed and removed, duration), error, source restored or modified, watching stopped or resumed, with the origin (watching, manual, or use for a check made when the base was used). No secret is written there.

**Tokens and keys.** A Confluence, GitHub, Jira or SQL-by-address source needs a token, which is not included in the export. Enter it with `cles` (or `cles.bat`); the panel shows "Key to enter with cles: NOM" for each missing key, for example `AGENTORIUM_SECRET_CONNECTOR_JIRA` and `AGENTORIUM_SECRET_CONNECTOR_JIRA_EMAIL` for Jira, while the password of an SQL database (`AGENTORIUM_SECRET_CONNECTOR_SQL`) is optional and is not reported by the panel.

**Who can change settings.** The write routes (`PUT /api/knowledge/{id}/source`, `PUT /api/knowledge/{id}/watch`, `POST /api/knowledge/{id}/index`) require the API key (`AGENTORIUM_API_KEY`). With no API key configured, they respond only from the local machine (`localhost`): from another computer, the server answers 403 and the panel shows its message. The widget key never opens them.

**Forbidden folders.** The path must be complete. As a source, the server refuses an entire disk, a folder that contains the user's whole profile, system or application folders, as well as the application's folder and its data folder. An address that contains an identifier or a password is refused: you enter the secret with `cles`.

**MCP knowledge bases.** A base whose source is an MCP server keeps its indexed content but is not watched in this application, which has no MCP servers: the panel says so and offers no form. At export time, such a base therefore does not offer "Source to be entered in the application", and the arguments of its calls are not taken along.

**Knowledge bases in PostgreSQL.** The vectors of a base stored in PostgreSQL are never copied into the export: the chat application reads them on the server, always view only. See [Large knowledge bases in PostgreSQL](grandes-bases.md#application-exportée--consultation-seule-ou-mises-à-jour) and [Export a pipeline as a standalone application](application-pipeline.md#bases-dans-postgresql).

**Container.** In a container (Docker), the source folder must be mounted (`-v /chemin/hôte:/données:ro`), then entered in the panel with its path inside the container; otherwise the source cannot be found.

## What the server adds to the API {#ce-que-le-serveur-ajoute-à-lapi}

- `GET /api/agents/{id}/files`: the indexed files the agent can query (for the filter).
- `POST /api/chat` and `/api/chat/stream` also accept `files`, `kbs`, `wide` and `rerank` (see `/docs`).
- `/api/chat/stream` sends, before the answer, `updating` (update of a base in check on use: `kb_name`, `files_done`, `files_total`) and `notice` (`text`: base updated, in error or without a source).
- `PUT /api/knowledge/{id}/watch` accepts `mode`: `permanente` or `a_l_usage` (absent: current mode; unknown: 400), and `interval_secs` set to 0 for "on every use".
- `X-Widget-Key` header: the widget key, in addition to `X-API-Key` / `Authorization: Bearer`.

## Additional details {#compléments}

**The exported folder.** `agentorium-serve` (the server), `data/agentforge.db`, `agentorium-app.json`, `start` and `cles` (as `.bat` and `.sh`), `integration.html`, `LISEZMOI.md`, and a `docker/` folder. Default port: 8787.

**Keys.** On Windows, double-click `cles.bat`: typing is hidden and the key is kept encrypted for that Windows account and computer.

**The bubble.** In addition to the title and color: an icon, a logo, a theme (classic, ocean, forest, dusk, earth, slate), the position (`right`, `left`, `top-right`, `top-left`) and the "Advanced search in the widget" option, off to begin with.

**Update an already exported app.** In the export window, this option replaces only the server. Stop the application first.

**AI notice.** If it is active in Connectors & Settings → Agents → AI notice **at the time of the export**, the application displays it and `/api/chat` answers carry `ai_generated` and `ai_notice`. See [Compliance](conformite.md).

**Network.** The application refuses to start on an address open to the network without `AGENTORIUM_API_KEY`. `AGENTORIUM_CORS_ORIGIN` sets the allowed origins.

**Limit.** At most 60 questions to the model per minute: shared among those who have the API key, otherwise per visitor. Beyond that, the response is `429`, and the `Retry-After` header gives the wait in seconds. You change the number in `agentorium-app.json` (`chats_per_minute`; `0`: no limit). Behind a proxy installed on another machine, also set `AGENTORIUM_TRUSTED_PROXIES` (`private`, or the list of its addresses): without it, all visitors count as one.

**Other routes.** `/api/health`, `/api/matches`, `/api/passage`, `/api/followups`, and, per base, `/api/knowledge/{id}/storage`, `compare`, `vote`, `votes`, `unanswered`. `/api/chat` also accepts `search_only` (search without calling the model), `picked` and `docs`.
