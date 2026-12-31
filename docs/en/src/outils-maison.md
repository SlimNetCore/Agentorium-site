# Custom tools {#les-outils-maison}

A **custom tool** is a Python script of your own, run in a Docker container, that agents and "Tool" steps call. It is for what a language model does badly: an exact calculation, a business rule, reading a database. Docker is required to build and run a tool; a pipeline without tools does not need it.

The **Tools** section (`Ctrl+7`) lists the tools. Each one has three tabs: **Definition**, **Test**, **Review and activation**.

## The contract {#le-contrat}

- Parameters arrive as **JSON on standard input**.
- The result is **a single JSON object on standard output**, with no other text, and no larger than 1 MiB.
- Messages go to **standard error**.
- An exit code other than 0, unreadable JSON, a result that does not match its schema, or a timeout give an error, with the last 20 lines of standard error. On Windows (WSL engine), a **timeout** does not report standard error: only the timeout is reported.

A tool is defined by a name (2 to 48 characters: lowercase letters without accents, digits, and `_`, starting with a letter; the names of the platform's tools are refused), a description, a parameter schema, a result schema, the `main.py` script, optional other files, libraries, and access rights.

## An example: `doubler` {#un-exemple--doubler}

Parameter schema:

```json
{ "type": "object", "required": ["n"], "properties": { "n": { "type": "integer" } } }
```

Result schema:

```json
{ "type": "object", "required": ["double"], "properties": { "double": { "type": "integer" } } }
```

`main.py`:

```python
import json
import sys

params = json.load(sys.stdin)
print("calcul en cours", file=sys.stderr)
print(json.dumps({"double": params["n"] * 2}))
```

With `{"n": 21}`, the result is `{"double": 42}`.

## Libraries and pinned versions {#bibliothèques-et-versions-figées}

Tools start from the `python:3.12-slim` image and run under a non-administrator account. The libraries to install are written as in a `requirements.txt`, without options (`-r`, `--index-url`…) or comments.

Testing and activation both start from this image as identified by its **registry fingerprint**: a `python:3.12-slim` tag made or replaced on the machine, without a fingerprint, is refused.

At **activation**, the platform builds the image, then **pins** the base image (by its fingerprint) and the version of each installed library. Later rebuilds reuse these versions. Building needs the network.

Duration of a run: 120 s by default (1 s to 1 h). Memory: 1024 MB by default (64 to 16,384).

## Network and secrets {#réseau-et-secrets}

**The network is off by default.** When it is on, the tool can reach the internet, the local network, and the machine of the Docker engine.

**Secrets** are declared by name (`BASE_URL`, `CLE_API`…) in the "Secrets" list of the section; their value is entered separately and never comes out again. A name is 2 to 64 characters long: uppercase letters without accents, digits, and `_`, starting with a letter. The following are reserved for the system, and refused: `PATH`, `HOME`, `WSLENV`, `WSL_UTF8`, and names starting with `DOCKER_`, `LD_`, `PYTHON`, or `SYSTEMROOT`. A tool receives only those it asks for, as **environment variables**. The values appear neither in a package, nor in an export, nor on the Docker command line.

Secret values are masked (`***`) in the result and in standard error; the output is then not shown live. This masking has limits: a value of fewer than 4 characters, or transformed by the script (base64, URL encoding…), is not recognized.

> **A tool that asks for secrets does not run while Docker is open to agents.** An agent that has access to Docker can read the secrets of running containers (`docker inspect` is enough), even those of tools it is not allowed to call; masking does not change this. The platform therefore refuses to run the tool, with a message that says what to do: close Docker to agents in the Settings, or remove the secrets from the tool.

## Reach a database on the machine {#joindre-une-base-de-la-machine}

With the network on, the engine's machine is called **`host.docker.internal`** from inside the container (for example `postgresql://…@host.docker.internal:5432/base`). `localhost` refers to the container itself.

The name is not enough; the database must also accept the connection:

- **Windows**: the firewall must allow incoming connections from the WSL network. During a test on a Windows computer, a container reached a program that the firewall allowed, but not a PostgreSQL that was listening on all addresses (the connection timed out). An inbound rule on the database port, limited to the WSL interface, will probably be needed, along with allowing the `172.16.0.0/12` range in `pg_hba.conf`: these two settings have not been tried. The platform changes neither of them.
- **Linux** (not tried): the connection arrives through the Docker bridge. A database that listens only on `127.0.0.1` (the PostgreSQL default) will not be reachable: it must also listen on the bridge address.

## Data folder {#dossier-de-données}

A tool can declare a **data folder**, mounted at **`/data`**: a trained model, a reference table. Several tools can share the same folder, for reading or writing.

- **Only one writer at a time**: the others wait their turn.
- A writer works on a **copy**, published all at once at the end. A reader always sees a complete version.
- A tool that **fails** (or exceeds its timeout) publishes nothing.
- A tool that succeeds but returns **`"publier": false`** in its result does not publish either: to keep the old model when the new one is not as good, for example.
- The platform keeps the current version and the previous one. In the platform, the tool's **Restore previous version** button goes back; the same button undoes that. In an exported application, the button is called **Revert to the data of…** (date and size of the previous version).
- A **test never publishes**. To create the first data, enable the tool, then run it in a pipeline.

Each write doubles the space used by the folder while the copy is made. Locks apply within a single process: do not have two Agentorium instances (desktop and server) work on the same data folder.

A step that writes and is replayed (retries, loop, resumption of a run) **writes again**.

## Test, review, enable {#essayer-relire-activer}

A tool **never runs for an agent, a step, or an application until it is enabled**.

- **Test** (Test tab) runs the saved version, enabled or not, after showing its access rights. It is the only way to run an inactive tool, and only a person can ask for it.
- **Review** shows the description, the access rights, the script, the files, the libraries, and the schemas. Hidden or misleading characters are flagged, and refused when saving.
- **Enable** applies to the reviewed version. **Any change** (one letter of the script, a file, a library, a secret, the network, the description) **disables** the tool. Going back **exactly** to the enabled version **enables it again**, without a new review (unless the change comes from a proposal by the Assistant).

The [Assistant](assistant.md) can **propose** a tool (*Write with the Assistant* button): it arrives inactive, and the Assistant cannot enable it, test it, or replace a tool it did not propose.

In a [team workspace](equipe.md), enabling, managing secrets, and restoring data are reserved for administrators; so is testing a tool that has secrets, the network, libraries, or a data folder, and building a tool that has libraries.

## Use it in a pipeline {#sen-servir-dans-un-pipeline}

### Through an agent {#par-un-agent}

Check the tool in the agent's **Allowed tools**. The model chooses the parameters and receives the result presented as computed data. An agent that has "all tools" receives the active tools if Docker responds. An active tool **named explicitly** in the agent's instructions or in one of its skills is also granted to it, without being checked.

### Through a "Tool" step {#par-une-étape--outil-}

The step calls the tool **without a model**. Each parameter is a [template](reference.md#gabarits-des-nœuds-sans-ia) (`{{param.nom}}`, `{{sortie.champ}}`…), converted to the type the schema expects. The output of the step is the JSON of the result. The forbidden tools, confirmations, and masking of the pipeline's [guardrails](tutoriels/10-equipe-complexe.md#la-validation-humaine-pas-à-pas) apply as for an agent call.

### Take up an exact figure after an agent {#reprendre-un-chiffre-exact-après-un-agent}

An agent that copies a result can change a figure. `{{sortie.champ}}` reads the output of **the previous step**: if it is an agent, that is its answer. For the result of the tool itself, name the step:

```
{{sortie:NomOutil:champ}}
```

`NomOutil` is the name of the "Tool" **step** in the pipeline (not necessarily that of the tool). Add `|json` to insert a JSON literal, with its quotation marks when it is text.

Example: a "Tool" step named *Calcul*, an agent *Comment*, then a transformation that returns the final answer:

```
{"double": {{sortie:Calcul:double|json}}, "commentaire": {{sortie|json}}}
```

`double` comes from the tool, `commentaire` from the agent's text.

In a pipeline that has a "Tool" step (itself, its parent, or a sub-pipeline), these variables read the outputs recorded by the engine: a heading "# Sortie de …" ("Output of …") written by an agent or slipped into the request does not fool them. This protection does not cover a pipeline where the tool is called **only by an agent**: if a figure must be exact, go through a "Tool" step.

## Use it in a knowledge base chat {#sen-servir-dans-le-chat-dune-base-de-connaissance}

Any custom tool that is **enabled and read-only** can be used in *Knowledge & Chat*: ask the question, and the agent calls the right tool and shows the call under its answer. "Chat tools", above the knowledge bases, gives the list for the chosen agent and says why the others are not in it.

- A tool without network or secrets is offered automatically.
- A read tool that uses the **network** or a **secret** must be checked in the agent's tools (Studio).
- With a **local** model (Ollama), check the tool too: some of these models refuse tools, and the chat would fail.
- A tool that **writes data**, that a rule forbids, or that requires a person's approval is never offered.

When you export the chat as an application, choose the tools to take along: those checked for the agent are already selected. A tool takes its data folder with it and requires Docker on the application's machine.

## When Docker is missing {#quand-docker-manque}

A pipeline in which a step or an agent's tool list names a custom tool **refuses to start** if the tool is not enabled or if Docker does not respond, and says what to do. The **Health check** (Connectors & Settings → Space → Health check) has a "Custom tools" line: number of active tools and Docker's response.

- **Windows**: Agentorium uses its own engine, under WSL, without Docker Desktop (Health check → *Install Docker*). Its disk is the file `moteur-docker\disque\ext4.vhdx` in the data folder. The platform keeps its own footprint in check: at most every six hours while it runs, it removes:
  - images unused for 7 days, and after **one day** a tool version replaced by a newer one; for a tool that still exists, only its **last built version** is always kept, and a deleted image is rebuilt, identically, if it is used again;
  - stopped containers and unnamed volumes;
  - build cache more than a week old, and beyond 2 GB.

  It then returns the freed space to Windows. If more than 4 GB of empty space remain that Windows never got back (freed before the disk could return it), the platform tries to recover it in the background: it fills then empties the free space of the machine, never leaving less than 5 GB free on `C:`, which can take several tens of minutes and happens at most once a week. The gain is not always complete. Nothing the machine holds is deleted. **Clean up the engine** (Connectors & Settings → Space → Disk space) does the same cleanup right away. Enabling a new version of a tool removes the images of its old versions; deleting a tool removes its own.
- **Linux**: the machine's Docker, installed and started, usable by the account that runs Agentorium.
- **Agentorium in a container**: see [server mode](serveur.md#les-outils-maison-sur-un-serveur).

## Packages and exported applications {#paquets-et-applications-exportées}

A [package](export-import.md) takes a pipeline's tools with it, and they arrive **inactive**. A [standalone application](application-pipeline.md#outils-maison) keeps their activation.

## What has been tried {#ce-qui-a-été-essayé}

Actual execution (input and outputs, variables, timeout, build, pinned versions, data folder, masking) has been tried on **Windows with the platform's WSL engine**. The following **have not been tried with a real Docker**: Linux, Agentorium in a container, an exported application that runs a tool, and the complete path from the interface.

## The drop folder {#le-dossier-de-dépôt}

A tool can also arrive as a **file**, without going through the screen.

| Installation | Folder |
|---|---|
| Server | `outils-deposes` in the data folder |
| Desktop | the installation's `outils` folder if it is writable, otherwise `outils-deposes` in the data |
| Both | the `AGENTORIUM_TOOLS_DIR` variable replaces these locations |

- The folder is reread every 3 seconds. Accepted files: `.py` (with, if needed, a first line `# agentorium: {json}`) or `.json`, 2 MB at most.
- A dropped tool arrives **inactive**: you have to enable it. **Editing the file disables it**; removing the file deletes the tool (a copy goes to `corbeille`).
- Tools created in the application are written there too. On a desktop installation, **Open folder** takes you to it.
- An exported application does not watch this folder.

## Import, export, build {#importer-exporter-construire}

- **Import** a `.json` or a `.py`: the tool arrives inactive. **Export** writes `<nom>.outil.json`, without the secrets, the data, or the activation.
- **Compile** checks the syntax only. **Build without enabling** prepares the image without giving the tool to agents. **Disable** takes it away.
- **Fingerprint of this version** and **Pinned library versions** say exactly what was enabled.

## Tools in the knowledge chat {#les-outils-dans-le-chat-de-connaissance}

The **Chat tools** panel lists what the chat can use, and the reason for a refusal.

- A tool that only reads, without network or secrets, is offered, unchecked.
- A tool with network or secrets, or any tool when the chat runs on a local model, must be checked.
- A tool that writes is never offered.
