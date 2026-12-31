# Team workspace (working together) {#lespace-déquipe-travailler-à-plusieurs}

A **team workspace** is an Agentorium server that several people connect to, each with their own account, to work on **the same agents and the same pipelines**. Runs happen on the server: every connected member sees them progress live.

Each person can access it in one of two ways:

- from a **browser**, at the workspace address;
- from the **desktop app**: Connectors & Settings → Space → *Team* → enter the address → *Join*.

Your local data is never sent or modified: the desktop app shows either your data or the workspace's. *Back to local mode* brings you back to yours.

> **Where are we?** Everything is there: accounts and roles, shared data, real-time Studio, each member's personal subscription, activity feed, invitations by link, groups, pipelines reserved for certain members, and publishing a local pipeline to the workspace.

## 1. Open a workspace {#1-ouvrir-un-espace}

You need a machine the team can reach (a small rented server is enough) and, for access over the Internet, a domain name that points to it.

In the project folder, create a `.env` file:

```
AGENTORIUM_API_KEY=a-long-secret-string
AGENTORIUM_SETUP_TOKEN=a-token-to-create-the-first-account
AGENTORIUM_MASTER_KEY=a-long-string-that-encrypts-the-keys
AGENTORIUM_DOMAIN=agentorium.monequipe.fr
```

then run:

```bash
docker compose --profile https up -d --build
```

Open `https://agentorium.monequipe.fr`: the *Create the team workspace* screen asks for the installation token, your name, your email and a password (at least 10 characters). This first account is an **administrator**.

| Variable | Purpose |
|---|---|
| `AGENTORIUM_SETUP_TOKEN` | Allows the creation of the **first** account. Without it, no one can take over an empty workspace. It is no longer used afterwards. |
| `AGENTORIUM_MASTER_KEY` | Encrypts the model keys and tokens entered in Settings (`secrets.enc`). Without it, secrets can only be provided through environment variables. **Keep it**: if lost, the entered secrets are unreadable. |
| `AGENTORIUM_DOMAIN` | Domain name for which Caddy obtains the HTTPS certificate. |
| `AGENTORIUM_API_KEY` | Key of the [HTTP API](serveur.md) for scripts and services; it acts with the permissions of an operator. |
| `AGENTORIUM_ALLOW_HOST_COMMANDS=1` | Allows agents to run commands directly on the server (see "Limits"). |

The workspace can start from scratch. To start from your existing pipelines, copy your `agentforge.db` into `serveur-data/` **before** the first start ([prepare the data](serveur.md)). You then enter the model keys in Settings.

For a test on your computer, without Docker or HTTPS:

```bash
AGENTORIUM_SETUP_TOKEN=essai AGENTORIUM_MASTER_KEY=essai AGENTORIUM_UI=ui/dist agentorium-server --data ./espace-essai
```

then open `http://127.0.0.1:8788` (after `npm run build` in `ui/`).

## 2. Add members {#2-ajouter-des-membres}

Connectors & Settings → Space → *Team* → *Members* (administrators only): name, email, temporary password, role. Give the person the workspace address, their email and this password; they change it in the same place.

| Role | Can |
|---|---|
| **Reader** | View everything: pipelines, agents, live runs, history. |
| **Operator** | In addition: start and stop runs, answer approvals, query knowledge bases (chat). |
| **Editor** | In addition: create and edit agents, pipelines, skills and knowledge bases; use the Assistant (which creates and edits for you); tune a pipeline (parameters, guardrails, evaluations). |
| **Administrator** | In addition: members, model keys, connectors and connections, MCP servers, email and database triggers, Confluence bases, workspace settings, backups. |

Disabling a member or resetting their password closes their sessions immediately. The workspace always keeps at least one active administrator.

### Personal data (GDPR) {#données-personnelles-rgpd}

On a member's line, an administrator has two buttons:

- **Their data** downloads a JSON file with everything the workspace keeps about them: account, groups, sign-in identities, sessions, actions in the activity feed, runs started, budget. Never their password.
- **Clear** deletes their account, sessions, groups, sign-in identities and personal access rights. What they did stays in the history under the name "Membre effacé" (erased member). You cannot erase yourself, and the last administrator cannot be erased. Erasure cannot be undone, except by restoring a backup; earlier backups still contain the account until they are replaced.

What the platform keeps, and for how long:

| Data | Duration |
|---|---|
| Activity feed and tool audit log | 1 year (`journals` setting: `{"days": n}`, at least 30 days) |
| Runs and their traces | no limit by default; Connectors & Settings → Space → *Files* sets a duration |
| Log of what is sent to models | 30 days; the original texts, encrypted, 7 days |
| Sessions | 7 days without use (`sessions` setting: `{"idle_days": n}`, 0 to disable), 30 days at most after sign-in |

Refused sign-ins appear in the activity feed, with the targeted account when it exists and the address the attempt came from.

### Invite with a link {#inviter-par-un-lien}

Connectors & Settings → Space → *Team* → *Invitations by link*: choose the role (editor, operator or reader — never administrator: you appoint one from the list of members) and the duration (1, 7 or 30 days), then *Create a link*.

- **Open the workspace through its public address** (the HTTPS one of your domain name, not `localhost`) before creating the link: it reuses the address you are connected through. The token is in the part after the `#`, which the browser does not send with the page; to check it, the application posts it in the body of a request (never in the address), so it does not appear in a proxy's logs.
- **Copy the link right away**: it is displayed only once. The server keeps only a fingerprint of it and cannot retrieve it.
- The person opens the link (or, in the desktop app, pastes it into *Team workspace* → *Join*), chooses their name, email and password: their account is created with the planned role and they are signed in.
- **A link works only once.** Used, expired or revoked, it answers the same as a link that never existed. An email address already taken does not use up the link, and someone who already has an account can choose *I already have an account: sign in* on the landing page. The administrator sees pending invitations and can *revoke* them.

### Groups {#groupes}

*Groups* (same card): create a group and check its members. A group lets you reserve a pipeline for a team without naming each person.

## 3. Working together {#3-travailler-à-plusieurs}

- **Runs**: started by any member, they appear live for everyone (canvas, console, monitoring, notifications, pending approvals).
- **Who is here**: at the top of the Studio, a dot for each connected colleague (faded if they are looking at another page or pipeline) and the number of people online.
- **On the canvas**: the pointer of each colleague on the same pipeline, with their name; the agent they have open has an outline in their color and their name; an agent they are moving moves on your screen as they drag it.
- **Live changes**: an agent, link, note or pipeline created, edited or deleted by a colleague appears on your screen without reloading.
- **Same agent, two people**: each one saves their own fields. If you edit the name while a colleague saves the instructions, both are kept, and their instructions appear on your screen without touching what you are typing. If you both edit the same field, a banner tells you ("Amine has just changed the name…"): *Keep my version* or *Take theirs*. Nothing is silently overwritten.
- **Pipelines**: if two people change the settings of the same pipeline, the second one to save is warned and chooses to reload or to save anyway.
- **Network outage**: the indicator next to your name changes to "Offline…"; the connection resumes on its own and the display updates.
- **Activity**: the *Activity* view (left menu) lists live who did what — "Sara started the pipeline "Support"", "Amine edited the agent "Dev""… — with *Load more* to go back further. Only actions are kept (for one year), never the content of exchanges, instructions or settings. In the details of a run, "Started by Sara" says who started it.
- **Session**: it ends after 7 days without use, and 30 days at most after sign-in; using it pushes back its end. After that time, or if an administrator closes your session, the sign-in screen comes back without the page being reloaded.

### Comments on a pipeline {#commentaires-sur-un-pipeline}

*Studio → Actions → Comments.* Anyone can leave a remark on the whole pipeline or on one of its agents; the
button shows how many are still open. A comment can be marked "handled" (it can still be viewed) and can be deleted
by its author or by an administrator. The Reader role reads comments without writing any.

## Reserve a pipeline for certain members {#réserver-un-pipeline-à-certains-membres}

In the Studio, an administrator opens *Access* on a pipeline and checks the members or groups who can see it. As long as nothing is checked, the whole workspace sees it.

- For other members, the pipeline **does not exist**: it is missing from lists, answers "not found" if requested by its identifier, and its runs, steps, notifications, memory and activity lines do not reach them either (neither live nor through the HTTP API).
- **Administrators always see everything**, listed or not, as does the API key.
- The restriction applies only to the pipeline: agents, skills and knowledge bases remain shared. The overall figures on the dashboard (number of runs, total cost) count the whole workspace.
- Removing an access takes effect within a few seconds, without signing in again. *Open to everyone* lifts the restriction.

## Publish a local pipeline to the workspace {#publier-un-pipeline-local-vers-lespace}

You built a pipeline on your machine and want to give it to the team: in the desktop app, in local mode, Connectors & Settings → Space → *Team* → *Publish a pipeline to a workspace*. Choose the pipeline, enter the workspace address, your email and your password (not kept: the connection lasts only as long as the upload).

- The workspace receives a **copy** (pipeline, agents, skills, links, pipeline settings) under new identifiers. Your local pipeline does not change. If the name already exists in the workspace, the copy is called "Support (2)": nothing is ever overwritten.
- **All or nothing**: if the upload fails partway, nothing is left in the workspace.
- **Not sent**: API keys and tokens, the memories of the agents and of the pipeline, and your machine's settings (workspace, sandbox, web access). MCP servers and connections are not imported: an administrator adds them in Settings with their tokens. Enter the model keys in the workspace's Settings.
- You need permission to edit (editor or administrator). A pipeline triggered by a mailbox or a database can only be published by an administrator.

## Your own Claude subscription {#votre-propre-abonnement-claude}

Each member can run their runs with **their** Claude subscription, without a shared API key.

- Choose the **Claude Code (subscription)** provider for an agent. On the computer, install Claude Code and sign in once (`claude` then `/login`).
- Open the **desktop app** and connect it to the workspace: under your name, "Claude subscription: active" appears (or "claude CLI not found").
- When you start a pipeline, the server sends each model call of **your** run to **your** application, which executes it with your CLI. A colleague's subscription is never used for your run, or the reverse.
- Leave the application open while the run is in progress: if it closes or loses the connection, the run fails right away with a clear message.
- **Triggers** (webhook, schedule, email, folder) and runs started with the API key have no member: a "subscription" agent fails there with a clear message. Give these pipelines agents with a provider that uses an API key.
- A browser alone cannot relay: you need the desktop app.

## Limits of a team workspace {#limites-dun-espace-déquipe}

- **Claude Code (subscription)**: see "Your own Claude subscription" above. Outside pipelines started by a member (agent test, Assistant, knowledge chat, triggers), use a provider with an API key.
- **Keys are never displayed again**: an administrator can replace or delete them, not re-read them.
- **Commands on the server**: the `shell_run` tool and *script* nodes are refused, because they would run on the shared machine. A server administrator can reopen them with `AGENTORIUM_ALLOW_HOST_COMMANDS=1`. Another way for `shell_run`, without reopening anything: turn on **Commands in a container** (Settings → Programs and Docker). Build and test commands then run in a disposable Docker container limited to the working folder; `git` and `gh`, which would run on the server, remain refused.
- **Files**: importing/exporting packages, restoring a backup from the interface and "open in explorer" exist only in local mode. On PostgreSQL, a backup is restored [on the server](serveur.md#sqlite-ou-postgresql).
- **Export as app**: an administrator exports a pipeline or a chat as usual. The application is created on the server, in `applications/` in its data folder, then downloaded as a `.zip`. The delivered program is the server's: exported from a Linux server, it runs on a Linux machine. Keys are never in the archive.
- **Knowledge base folders**: they are taken from the server's workspace. To give a pipeline to the team, use "Publish a pipeline to a workspace" instead (above).
- **Watched folders**: the folder of a "folder" trigger is located in the server's workspace, like those of knowledge bases.
- **HTTP API**: as soon as the workspace has accounts, the `/api/…` routes of [server mode](serveur.md) require the API key or a member's session token.
- **Security**: always expose the workspace over HTTPS (provided `https` profile). Five failed sign-ins from the same source block that account for it for a quarter of an hour.

- A knowledge base with a "table" source or PostgreSQL storage, testing a PostgreSQL storage and estimating a table are reserved for administrators: see [Large knowledge bases in PostgreSQL](grandes-bases.md#espace-déquipe).

## Directory, budgets and workspace rules {#annuaire-budgets-et-règles-de-lespace}

**Company sign-in (SSO).** In the "Team workspace" card, OpenID Connect: "Provider address", "Application (client) ID", "Application secret", "Public address of this server". Return address to declare with the provider: `<adresse>/api/team/sso/callback`. Only members and invited people can get in, unless the directory creates the accounts. An existing member confirms their password once.

**Company directory.** "Directory groups" maps a directory group to a role, to an Agentorium group, or both; the broadest role wins, and the last administrator keeps theirs. Options: create the account at first sign-in, restrict SSO to the listed groups.

**Accounts managed by the directory (SCIM).** "Enable and create the token" (displayed only once), "Role of created accounts". The directory creates and disables accounts; it never deletes them.

**Reserved instances.** The **Access** button, with an instance displayed, hides it from others along with its runs, memory and files. Administrators see everything. Deleting a group is refused if it is the only access to a pipeline.

**Monthly budgets.** Connectors & Settings → Agents → **Workspace policy** → "Monthly budgets, per member and per group": a budget in dollars per member and an alert threshold. When the budget is used up, runs are refused; it resets on the 1st of the month. Runs started by a trigger or by the API key are charged to no one.

**Workspace rules.** The same card sets the allowed models, the tools forbidden everywhere and those requiring approval. The **audit log** can be sent to a security tool. See [Security and privacy](securite.md).

**A member's Claude subscription.** Each model call relayed by the member's desktop app has at most 15 minutes to answer.
