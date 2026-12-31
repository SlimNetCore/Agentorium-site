# Requirements {#prérequis}

This page says what you need to gather **before** installing Agentorium at a customer site: the machine, the network, the accounts and the keys. Use it as a preparation list; the installation itself is described on the following pages.

## The machine {#la-machine}

| Item | What you need |
|---|---|
| System | 64-bit Windows, Linux, or macOS (Apple Silicon and Intel). No package is produced for Windows on ARM processors. |
| Display component (Windows) | **WebView2**. It is already present on recent versions of Windows; otherwise the installer downloads it, which requires Internet access. On a computer without Internet, install WebView2 before Agentorium. |
| Disk space | Plan generously: the platform **refuses to start a run with less than 3 GB free**. The Docker engine, if installed, takes several GB on its own (see below). |
| Rights | The `-setup.exe` installer installs for the current user, without administrator rights. Enabling WSL for Docker, however, requires an administrator. |

The product does not set a minimum version of Windows or the memory needed: validate them on a typical computer of the customer before a wide rollout.

> **Warning at installation.** The packages are not signed. Windows and macOS may show a warning the first time the installer is run: tell users in advance, or have the package approved by the customer's security team.

## The network {#le-réseau}

### What the platform calls (outbound) {#ce-que-la-plateforme-appelle-sortie}

Only the services actually used are contacted.

| Use | Addresses |
|---|---|
| Anthropic models | `api.anthropic.com` |
| OpenAI models | `api.openai.com` |
| Google Gemini models | `generativelanguage.googleapis.com` |
| Azure OpenAI | `<ressource>.openai.azure.com` |
| Amazon Bedrock | `bedrock-runtime.<région>.amazonaws.com` |
| Google Vertex AI | `aiplatform.googleapis.com` or `<région>-aiplatform.googleapis.com`, and `oauth2.googleapis.com` |
| Ollama (local models) | `localhost:11434`, nothing leaves the machine |
| Claude Code (subscription) | the traffic is that of the `claude` tool itself |
| Docker engine installation | `dl-cdn.alpinelinux.org`, then the image registry used |
| Connectors, depending on use | GitHub, GitLab, Jira, Confluence, Slack, Microsoft Teams, web search |

### What the platform listens on (inbound) {#ce-que-la-plateforme-écoute-entrée}

| Program | Default address | Good to know |
|---|---|---|
| Desktop app | `127.0.0.1:4517` | Receives webhooks, on the machine only. If the port is already taken, webhooks do not work, and only a line in the log says so. |
| Team server | `127.0.0.1:8788` | To open it to the network, see [Install the team server](installation-serveur.md). |
| Exported chat application | `127.0.0.1:8787` | |

Nothing is open to the network by default: each program listens only on the machine until you decide otherwise.

### Company proxies and certificates {#proxy-et-certificats-dentreprise}

- **Model gateway.** Each provider has a "Proxy URL (optional)" field: this is the address of a gateway that **replaces** the provider's address (an internal API portal, for example). An `http://` address is accepted only toward the machine or the local network.
- **HTTP proxy of the computer.** The platform relies on the system's proxy settings and certificate store. This has not been tried behind a real company proxy: **run a test on one of the customer's computers** ([Health check](exploitation.md#le-bilan-de-santé) page) before rolling out widely.

## Docker: needed or not? {#docker--nécessaire-ou-non-}

Docker is **not** needed to create agents and pipelines and run them. It is needed for:

- **custom tools** (your own Python scripts, run in a container);
- **sandbox tests** launched by agents;
- the **"Commands in a container"** option, which confines the agents' commands.

On Windows, Agentorium installs **its own Docker engine**, in a dedicated WSL distribution. Docker Desktop is neither required nor used. This requires WSL 2 to be allowed on the computer (virtualization enabled, no blocking by group policy) and an administrator to enable it the first time. On Linux and macOS, install Docker yourself.

## The AI models {#les-modèles-dia}

You need at least **one** way to call a model:

| Provider | What to prepare |
|---|---|
| Anthropic, OpenAI, Google Gemini | an API key |
| Azure OpenAI | a key and the resource address; the "model" is the deployment name |
| Amazon Bedrock | a Bedrock API key and the region |
| Google Vertex AI | the JSON file of a service account and the location |
| Ollama | Ollama installed on the machine and a downloaded model; no key |
| Claude Code (subscription) | the `claude` tool installed and signed in on each user's computer |

See [Model providers](providers.md) for details.

## For a team server {#pour-un-serveur-déquipe}

In addition to the above:

- a server machine (Linux recommended) and a **domain name** if the server is reached from other machines;
- a way to serve over **HTTPS**: the Caddy proxy provided, which gets the certificate on its own, your own proxy, or the [HTTPS built into the server](reseau-et-chiffrement.md#https), with your certificate or one created on the spot;
- the choice of database: **SQLite** (default, nothing to install) or **PostgreSQL** with the `pgvector` extension for knowledge bases;
- three secrets to generate: the installation token, the master key and, if the server is open to the network, the API key.

## Preparation list {#liste-de-préparation}

- [ ] Typical customer computer validated (system, disk space, WebView2).
- [ ] Outbound addresses allowed for the chosen providers.
- [ ] Proxy and certificates tested on a real computer.
- [ ] Decision made about Docker, and WSL 2 allowed if needed.
- [ ] API keys or model accounts available.
- [ ] For a team: server, domain, database and secrets ready.
