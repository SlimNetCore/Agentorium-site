# Choose your setup {#choisir-son-installation}

Agentorium can be set up in three ways. They can be combined: a customer may have standalone computers and a team server, and deliver exported applications.

## In short {#en-bref}

| | Single computer | Team server | Exported application |
|---|---|---|---|
| For whom | one person | several people who share agents and pipelines | end users who do not need to know Agentorium |
| What you install | the desktop app | the server, then a browser or the app on each computer | a standalone folder, without Agentorium |
| Where runs take place | on the computer | on the server | on the application's machine |
| Where the data is | on the computer | on the server | in the application's folder |
| Where the model keys are | system keychain, per account | encrypted file on the server | entered at first start |
| Accounts and permissions | none | yes, four roles | an API key if the application is open to the network |

## The single computer {#le-poste-seul}

The desktop app is enough. Everything stays on the computer: the database, the backups, the logs, the Docker engine. No server is opened.

Keep in mind:

- **schedules and triggers** only run if the application is open, or kept running in the background;
- the keys are tied to the person's **Windows account**; another account on the same computer does not see them;
- this is the recommended starting point for a first setup or a demo.

Next: [Install the desktop app](installation.md).

## The team server {#le-serveur-déquipe}

A central server holds the agents, pipelines, runs and keys. Each member connects to it with a browser or with the desktop app, under their own account.

Keep in mind:

- four roles: **Reader**, **Operator**, **Editor**, **Administrator**;
- a computer's local data is not sent to the server: you **publish** a pipeline to the workspace when you want to share it;
- a member's **Claude Code** subscription goes through their desktop app, which must then stay open;
- with SQLite, only one server per database; with PostgreSQL, several servers can share the work and resume a run if one of them goes down.

Next: [Install the team server](installation-serveur.md), then [The team workspace](equipe.md).

## The exported application {#lapplication-exportée}

A pipeline or a knowledge chat becomes a **standalone folder**, to hand over to a customer or put on a server. Agentorium does not need to be installed there.

| | Exported pipeline | Exported chat |
|---|---|---|
| From | the Studio, "Standalone app (server, API, keys)" export | "Knowledge & Chat", "Export as app" button |
| Default port | 8788 | 8787 |
| What the user sees | a launch page and an API | a chat page, an embeddable version and a bubble for a website |

Keep in mind:

- on Windows, you run `cles.bat` once to enter the keys, then `start.bat`;
- in an exported pipeline, the agents work **without human approval** and remain confined to the application's working folder;
- opening the application to the network requires an API key;
- the program delivered is the one for the system where the export was made: for Linux or macOS from a Windows export, you have to rebuild it.

Next: [Export a pipeline as a standalone app](application-pipeline.md) and [Exported application: chat, widget and iframe](application-exportee.md).

## How to choose {#comment-choisir}

- **One person, or a demo**: single computer.
- **Several people on the same pipelines, with permissions and shared monitoring**: team server.
- **A process to run at a customer site, or a chat to put on a website**: exported application.
- **Data that must not leave the customer's network**: any of the three, with Ollama or an internal model gateway; see [Security and privacy](securite.md).
