# First setup {#première-configuration}

Once the application is installed, this page goes through the settings to make before handing the platform to its users. Everything is in **Connectors & Settings**. The "Search a setting" field finds a section by its name.

In a team workspace, these settings are reserved for administrators.

## The screen layout {#le-plan-de-lécran}

| Group | Sections |
|---|---|
| **AI models** | Providers and keys, Pricing, Audio and video |
| **Connections** | Agent connections, Jira, GitLab, GitHub, Confluence, "Slack, Teams, webhook", MCP servers |
| **Agents** | Working folder, Programs and Docker, Folder access, Sandbox tests, Web access, General guardrails, Workspace policy, Audit log to a security tool, AI notice, Quotas and autonomy |
| **Space** | Health check, Team, Disk space, Files, Backups, Telemetry |
| **Application** | Display, Notifications, Background |

## 1. The models {#1-les-modèles}

**AI models** → **Providers and keys**. For each provider you use: the key, **Save**, then **Test connection**.

| Provider | What to fill in |
|---|---|
| Anthropic, OpenAI, Google Gemini | the API key |
| Ollama | nothing; the default address is `http://localhost:11434/v1` |
| Claude Code | nothing here: the `claude` tool must be installed and signed in on the computer |
| Azure OpenAI | the key and the "Resource address"; the model is the deployment name |
| Amazon Bedrock | the key and the "AWS region" (empty: `us-east-1`) |
| Google Vertex AI | the service account's JSON file and the "Location" (empty: `global`) |

The "Proxy URL (optional)" field is used to go through an internal gateway instead of the provider's address.

If a model does not appear in a list, the pencil "Type a model name by hand" lets you write it.

## 2. The working folder {#2-le-dossier-de-travail}

**Agents** → **Working folder**. This is where agents read and write their files.

- Empty field: the application's `workspace` folder.
- To work on an existing project: give its folder.
- Keep the **"One subfolder per run"** option when several runs can take place at the same time: they will not get mixed up.

A folder on a network path cannot be used with Docker.

## 3. Docker {#3-docker}

Do this only if you use custom tools, sandbox tests or commands in a container.

On Windows: **Space** → **Health check**, **"Install Docker"** or **"Enable WSL and install Docker"** button.

1. If WSL is not enabled, Windows asks for administrator permission.
2. A Windows restart may be requested; the installation resumes on its own the next time the application starts.
3. Allow a few minutes and about 500 MB.

The engine starts on demand and stops with the application.

## 4. What agents are allowed to do {#4-ce-que-les-agents-ont-le-droit-de-faire}

These settings are detailed in [Security and privacy](securite.md). The starting values are cautious:

| Setting | Starting value |
|---|---|
| Programs agents may run | a basic list; any program not on it is refused |
| Commands in a container | off |
| Docker for agents | off |
| Sandbox tests | off |
| Web access | off |
| Folder access requests | allowed, each request waits for an answer |
| Secret masking | on |
| Personal data masking | off |

At a minimum, decide: the programs to add, web access, and masking of personal data.

## 5. The limits {#5-les-limites}

**Agents** → **Quotas and autonomy**.

| Setting | Starting value | Effect |
|---|---|---|
| Pipelines run in parallel | 4 | beyond that, a run waits for a slot; taken into account at the next start |
| Max tokens per run | 0 = unlimited | the run stops, "Resume" remains possible |
| Max cost per run in $ | 0 = unlimited | same |
| Repeats of the same call before stepping in | 8 | keeps an agent from going round in circles |
| Sub-agents | 2 levels, 4 at the same time | |

Set a **maximum cost per run** before opening the platform to others: it is the simplest safeguard against a runaway run. A pipeline can have its own budget, in its "Run mode" window.

## 6. The connections {#6-les-connexions}

**Connections**: Jira, GitLab, GitHub, Confluence, MCP servers, depending on what the agents need to reach. See [Skills, knowledge and connectors](skills-knowledge.md).

**Slack, Teams, webhook**: the "Notifications to a channel" card announces run endings and pending approvals in a channel. Use the **Send a test** button to check.

## 7. Check {#7-vérifier}

**Space** → **Health check** → **Run the check**. In about twenty seconds, without using any tokens, it checks the models, Docker, the programs, the connections and disk space, and offers a repair for whatever is wrong.

Then move on to the [go-live checklist](mise-en-service.md).
