# Install the desktop app {#installer-le-poste}

This page describes how to install the desktop app, its first launch, and where it stores its data. Check the [requirements](prerequis.md) first.

## Install the application {#installer-lapplication}

The publisher hands you the packages: ask for them from the [Contact](../../contact.html) page.

| System | File |
|---|---|
| Windows | `Agentorium_x.y.z_x64-setup.exe` (recommended) or `.msi` |
| Linux | `.AppImage`, `.deb` or `.rpm` |
| macOS | `.dmg` (Apple Silicon and Intel) |

On Windows:

1. Run `Agentorium_x.y.z_x64-setup.exe`. If Windows shows a warning (the package is not signed), choose to run it anyway.
2. Follow the wizard, which is in English. The installation is for the current user, without administrator rights.
3. Start **Agentorium** from the Start menu.

Starting it a second time does not open a second application: it brings the window that is already open to the front.

## First launch {#premier-lancement}

On a new installation, the Studio shows **"Welcome to Agentorium"** and a three-step path. Everything happens on this page; **Edit** reopens a step you have already passed.

### 1. Connect a model {#1-connecter-un-modèle}

1. Click your provider: Claude (subscription), Anthropic, OpenAI, Google Gemini or Ollama. **Other** opens the settings, for Azure, Bedrock or Vertex.
2. Paste the key if the provider asks for one, then click **Verify the connection**. A refusal shows right away, with its reason.
3. Keep the suggested model or choose another one, then **Continue**.

Later, keys are managed in **Connectors & Settings** → **AI models** → **Providers and keys**.

Cases without a key:

- **Ollama**: install Ollama and download a model (`ollama pull qwen2.5-coder`).
- **Claude Code**: sign in once in a terminal (`claude`, then `/login`). Agentorium then uses the subscription through this tool. The verification checks that the tool is installed; the account sign-in is only checked at the first run.

The keys are stored in the **system keychain** (Windows Credential Manager, macOS Keychain, Linux Secret Service). They are not written to the database, to exports or to backups.

### 2. Choose a team {#2-choisir-une-équipe}

Click a ready-made template. **Writer and reviewer** is made for a first try: two agents, no tools. Already have a team? **Import** opens an Agentorium package, **Empty pipeline** starts from scratch. You can also open the **Assistant** and describe the team you want.

### 3. Run {#3-lancer}

A sample instruction is already written; change it if you like, then click **Run and watch**. The team is created, the Studio opens and the agents come to life. **Open without running** only creates the team. See [The Studio](studio.md).

### The "Getting started" guide {#le-guide--premiers-pas-}

Once you have left this path, a **Getting started** banner stays at the top of the window until four steps are done. Each one checks itself off, based on the actual state of the application:

1. **Connect a model**: a key is saved, or an agent uses Ollama or Claude Code.
2. **Create a pipeline**: the button opens the ready-made templates.
3. **Start a run**: from the Studio, "Run" button.
4. **Read the monitoring**: open the monitoring once a run exists.

If the saved key is refused, the banner says so and offers **Fix the key**. The cross hides the banner; to see it again, open the palette (`Ctrl+K`) and choose **Show the getting-started guide**.

## Where is my data? {#où-sont-mes-données-}

Everything is in the application's data folder, **separate from the program**. On Windows: `%APPDATA%\dev.agentforge.app\`.

| Item | Content |
|---|---|
| `agentforge.db` | the database: agents, pipelines, history, settings, knowledge |
| `sauvegardes\` | copies of the database (see [Operations](exploitation.md#sauvegardes)) |
| `workspace\` | the agents' default working folder; `runs\` contains one folder per run |
| `journaux\` | `agentorium.log` and its three previous files |
| `outils\` | the data and build of custom tools |
| `skills\` | the skill files |
| `moteur-docker\` | the disk of the platform's Docker engine (Windows) |
| `tmp\` | attached files, for the duration of a run |

This folder cannot be moved for the desktop app. What can be moved is the agents' **working folder**: see [First setup](premiere-configuration.md#2-le-dossier-de-travail).

> The `sauvegardes\` folder is on the same disk as the database. Copy it elsewhere regularly.

## Keep the application running in the background {#garder-lapplication-active-en-arrière-plan}

In **Connectors & Settings** → **Application** → **Background**, the "Keep the app running in the background" switch starts Agentorium when you sign in and keeps it running when the window is closed. This is what lets schedules and triggers work with no window open.

With this setting, closing the window does not quit the application: to stop it, use the icon in the notification area, then **Exit**.

## Run from source {#lancer-depuis-les-sources}

For developers. Requirements: [Rust](https://rustup.rs), [Node.js](https://nodejs.org) 20 or later, and the system's [Tauri prerequisites](https://tauri.app/start/prerequisites/).

```powershell
cd ui
npm ci
cd ..
./ui/node_modules/.bin/tauri dev
```

The interface is served at `http://localhost:1420`. Opened in a plain browser, it uses simulated data, useful for working on the interface; the real application uses the local database and real models.

## What next {#et-ensuite}

- [First setup](premiere-configuration.md): working folder, Docker, agent permissions.
- [Go-live checklist](mise-en-service.md).
