# Security and privacy {#sécurité-et-confidentialité}

This page describes what protects your data and your machine: what is masked before going to a model, what agents are allowed to do, who has access to what, and what is kept on record. It also says, each time, **what the protection does not cover**.

Unless stated otherwise, the settings are in **Connectors & Settings**, **Agents** group.

## Guardrails: mask or block {#les-garde-fous--masquer-ou-bloquer}

### The general setting {#le-réglage-général}

**General guardrails** section. It applies to the whole platform and takes effect right away, without a restart.

| Switch | Effect | Default |
|---|---|---|
| **Mask secrets** | API keys, tokens, passwords, private keys | on |
| **Mask personal data** | emails, phone numbers, IBANs, bank cards, social security numbers, dates of birth, postal addresses, names preceded by a title | off |
| **Strict mode: block instead of masking** | sending is refused instead of being cleaned | off |
| **Custom patterns** | your own regular expressions, one per line | empty |

A masked item is replaced with a marker such as "[masqué : e-mail]" and the call goes on. In strict mode, the call is refused and the agent receives a message saying which data was detected.

### The fine settings {#les-réglages-fins}

In the same section, an administrator configures the gateway in detail. Everything below is off by default.

| Setting | Effect |
|---|---|
| **Kinds** | under each switch, each kind of data can be unchecked ("IP address", "name"…). Hover over a kind to see its explanation and examples that are actually masked |
| **Mask random strings** | masks any long run of letters and digits that looks randomly generated, even with no word announcing it. Catches unknown keys; also catches harmless technical identifiers |
| **Defeat workarounds** | invisible or look-alike characters are normalized; base64 text is decoded and examined |
| **Company dictionary** | your own terms, one per line (clients, projects, internal codes), masked wherever they appear, ignoring capitalization |
| **Read attached images** | the text of a screenshot or scan attached to the Assistant is read on the computer (Windows). An image that shows protected data is not shown to the model |
| **Do not mask toward a model on this computer** | what goes to a model installed on the computer (Ollama on "localhost") is no longer masked, chat and indexing: the data does not leave the machine. The sending is still recorded in the outputs log. Another machine on the network and outside providers remain protected, as do the rules specific to a pipeline or a knowledge base |

A password typed in a common way ("password: …", "pwd = …") is masked before sending, and the person is told: notice under the answer, badge in the Assistant, alert bell.

### Secrets typed on screen {#secrets-tapés}

In the **Assistant** and the **knowledge base chat**, a password, key or token you type is replaced **before it is shown, sent or saved** (conversation title included), as long as “Mask secrets” is on. In strict mode, the message is refused. “pwd WORD” and “mdp WORD”, with no “:” and no digit, are recognised when the word ends the line.

Good to know: recognition follows patterns, so a secret written in an unusual way can get through. Messages saved before this feature keep their text: delete the conversations concerned.

### The local detector {#le-détecteur-local}

The ordinary rules recognize **shapes**: an email, a number. The **Local detector** adds a model installed on the computer (Ollama), which rereads what people write and spots what has no fixed shape: names written without a title, addresses, health and pay information.

- The Ollama address is that of the computer or the private network: an outside address is refused.
- The model points out passages of the text: nothing it makes up is masked.
- **Your own kinds**: what it should also spot, with a name and a one-sentence description (twelve at most), for example "employee number".
- Two checkboxes: also reread agent instructions and tool results (safer, but each send waits for the local model); **send nothing if the local AI does not respond**.

A local model is sometimes wrong: measure it on your own examples with the test bench.

### Confidential documents {#les-documents-confidentiels}

**Protect confidential documents**: an administrator marks a document (PDF, office file, text). The document is read once on the computer, then erased: only unreadable fingerprints are kept, never its text. From then on, any passage that repeats a few of its words in a row is masked before being sent to a model.

- **Passage length**: from 3 to 10 significant words, 5 by default. Shorter: stricter, but common expressions may be masked. A passage shorter than this length is not recognized. The choice applies to documents marked afterwards.
- **Also recognise reworded passages**: a local embedding model (bge-m3 is recommended) compares the meaning of sentences. The **required similarity** is adjustable: the lower it is, the more rewordings are recognized, but an ordinary sentence on the same subject may be masked.

### The test bench {#le-banc-de-mesure}

At the bottom of the section, the **Test bench** applies your setting to your own examples and shows what is masked and what stays in clear text. A saved set is replayed on its own after each update of the application: the history shows whether the new version detects better or worse.

### Where masking applies {#où-le-masquage-sapplique}

| What goes out | Treatment |
|---|---|
| Everything sent to a model: messages, tool results and arguments | masked, or refused in strict mode |
| Knowledge base indexing and image generation | same filter |
| Arguments of tools that leave the computer: web, agent browser (address opened, text typed into a page), Jira, GitHub, GitLab, MCP servers, external agents, custom tools with network access | masked, or refused in strict mode |
| A pipeline's HTTP step, going outside the private network | address and body masked, or refused |
| Notifications, Slack and Teams replies, telemetry | masked, never refused |
| Tool results | masked and recorded in the audit log |

Only exception: the "Do not mask toward a model on this computer" setting, when an administrator has turned it on.

### What masking does not cover {#ce-que-le-masquage-ne-couvre-pas}

- **Images, audio and video** are not analyzed. They are noted in the log of sent items, and refused in strict mode. Only exception: the text of images attached to the Assistant, when "Read attached images" is on. [Voice transcribed by the local engine](voix-images-economies.md#transcription) does not leave the machine: strict mode does not block it.
- **A custom tool's network traffic**: only its arguments are filtered, not what its own code sends.
- **The HTTP step to the private network or the machine** goes out as is; its headers are never masked.
- **The arguments of `shell_run` and `git_push`** do not go through this filter.
- **Detection relies on known shapes.** Personal data written in an unusual way may get through. Add your own patterns or your dictionary for in-house identifiers (file number, employee number), and turn on the [local detector](#le-détecteur-local) for names and addresses.
- **Strict mode with nothing checked**: it blocks nothing.

### Per pipeline and per instance {#par-pipeline-et-par-instance}

In the Studio, **Guardrails** button:

- the same switches, for this pipeline. What the general setting enforces is locked: a pipeline can be stricter, not looser;
- the **Tools** section: each tool is **Free**, subject to **Approval**, or **Forbidden**;
- the **Audit log** tab.

With an instance selected, the same button sets that instance's guardrails. **They replace those of the pipeline** for its runs: an instance can therefore be less strict than its pipeline. The general setting and the workspace policy still always apply.

### Knowledge {#la-connaissance}

- **Knowledge & Chat** → **Privacy**: the same switches for the knowledge chat and its export, and the access log. They **add to** the general setting: turned off here, they cancel nothing that it enforces. Indexing and pipeline agents that search a knowledge base do not follow this window, but the general setting (and, for an agent, its pipeline's guardrails).
- **Sensitive knowledge base**: on a knowledge base's card, the checkbox "Sensitive knowledge base (health, personal data): never send it to a remote model". Only agents on a local model (Ollama, on the machine) can then query it.

### See what was masked {#voir-ce-qui-a-été-masqué}

**Agent monitoring** → **Outputs** button, or a run's **Outputs** tab:

- **Masking summary**: date, action, kind of data, agent, model, source. The value itself is never kept.
- **Sent items** (administrators): each send as it went out. "View before masking" shows the original, kept encrypted for 7 days; "Mask from now on" adds the chosen text to the general patterns.

What tools and connectors send does not appear there yet, except what goes to an [external agent](#agents-extérieurs-a2a).

## Workspace policy {#la-politique-de-lespace}

**Workspace policy** section. It applies to all pipelines.

| Field | Effect |
|---|---|
| **Allowed models** | only these models can be used (empty: all) |
| **Tools forbidden everywhere** | the tool is refused in all pipelines |
| **Tools needing approval everywhere** | each call waits for a person's approval |
| **Instructions hidden in what tools read** | "Warn the agent" (default), "Hold the result" or "Do nothing" |
| **"HTTP" step to the company network** | "Allow" (default) or "Deny": a pipeline's HTTP step can no longer reach the machine or a private address |
| **Monthly budgets, per member and per group** (team) | once the budget is used up, runs are refused |

> **Approval or forbidden?** In **autonomous mode**, and in any exported application, approvals are given automatically. For a tool to really never be used, put it under "Tools forbidden everywhere".

Detection of hidden instructions recognizes known phrasings, in French and English; it does not replace caution about the sources agents read.

The HTTP step is often used to call an internal service: it therefore stays open by default. On a team server, where anyone who edits a pipeline chooses the address called, prefer "Deny" if your network contains services without a password. The address where a cloud server hands out its own keys (`169.254.169.254`) is refused in all cases.

## What agents can run {#ce-que-les-agents-peuvent-lancer}

### Commands {#les-commandes}

The `shell_run` tool runs only **one command at a time**, with no chaining or redirection, and only an allowed program.

**Programs and Docker** section, "Agent programs" card:

- **Always allowed**: the basic list.
- **Added programs**: type a name, then **Allow**. A program not on this page is refused, even if it is installed.
- Can never be added: interpreters, and deletion, network and system tools.

By default, these commands run **on the machine**, in the working folder.

Paths given to a simple read (`cat`, `type`, `ls`, `dir`…), to `git`, or to `gh` to publish a file stay within this folder: a path that leaves it is refused, whether written with `..`, in full (`C:\…`), with a variable (`%USERPROFILE%`), with braces or through a link. Run from a subfolder, a command can go up with `..` as far as the working folder, no higher. Options that make the command launch another program are checked too.

Each word is verified as the program will receive it. The following are therefore refused, with what to write instead: on Windows, a `^` outside quotes; on Linux and macOS, a wildcard or braces that would produce an option; everywhere, an unusual space (non-breaking, for example) outside quotes. With `gh`, the action comes right after `gh` (`gh pr view 12 --repo équipe/projet`), and no command can display your token.

> **What these rules do not do.** They stop a hijacked command, not a program: a script that the agent writes and then runs can read everything your account can read. To prevent this, turn on containers, below.

### Commands in a container {#commandes-dans-un-conteneur}

Same card, off by default. Once on, build and test commands run in a disposable container that sees **only the working folder**.

- "Network in the container": on by default, to download dependencies.
- "Enforced image": optional.
- `git`, `gh`, simple reads and added programs stay on the machine. They are then called by their name alone (`git`, not `./git`).

This is the setting to turn on when agents build or test code you do not control.

**Git in container mode.** Git needs your credentials: it stays on the machine. But a program in the container can write to the repository. To keep it from getting back onto the machine that way:

- the repository's hooks are never run, pre-commit checks included;
- a repository whose configuration can launch a program or redirect a connection is refused, with the offending line (a credential helper with options, for example). If that line is yours, put it in your personal configuration: `git config --global`;
- a folder that points to another repository on the machine is refused;
- a remote repository is written `https://…` or `git@…`: a folder on the machine is refused;
- submodules are neither fetched nor updated: do it yourself;
- `git push` of a Git LFS repository is refused, because Git LFS sends its files through a hook: do that push yourself.

Git 2.31 or later is required. A hook written by a program in the container stays in the folder: review `.git/hooks` before using Git there by hand.

### Docker for agents {#docker-pour-les-agents}

Same card, off by default. Agents can then run `docker`, with some refusals: privileged mode, host network, access to the engine, mounts outside the working folder, pushing images. The interface says so itself: **it is a safeguard, not a sandbox**.

A compose file is read in full and each option is compared with an allowed list. An option not on the list, a path containing a variable or a file that cannot be read cause the command to be refused; the message names the option.

- A path is written with `/`: a backslash is refused. A compose file chosen with `-f` is written `./dossier/compose.yml`; anything that looks like an address is refused.
- An image name starts in plain text. A variable is allowed for the registry, the end of the name and the version: `${REGISTRE}/mon-app-${MODE}:${VERSION}`.
- An environment file can set the project name and profiles, not designate other compose files or another engine.
- The check is made just before launch: a container already running that sees the working folder can change a file at that moment.

### Sandbox tests {#tests-en-bac-à-sable}

**Sandbox tests** section. "Allow agents to run tests" gives them the `run_tests` tool: a disposable container, **with no network**, limited in memory and duration.

### Folder access {#accès-aux-dossiers}

**Folder access** section. An agent can ask to read a folder outside its working folder. The request offers **Always**, **This session** or **Deny**.

- Access is **read-only**.
- The agent can read the whole content of the folder, passwords included: grant only project folders.
- Can never be shared: a whole disk, the whole home folder, key folders (`.ssh`, `.aws`…), the application's data.
- In a team workspace, only an administrator grants access.

**Confidentiality labels.** In the same section, a folder can carry a label:

| Label | Effect |
|---|---|
| **Forbidden to agents** | no agent receives it |
| **Local models only** | only an agent whose model runs on this computer (Ollama) receives it: its content does not go to a provider |

The label applies to the whole content of the folder, takes precedence over an approval already given, and forbids sharing a folder that contains it. It also applies to an agent's working folder, and to a knowledge base indexed from this folder: "local models only" makes it sensitive, "forbidden to agents" closes it to all agents.

### Documents from outside {#documents-venus-de-lextérieur}

A PDF that is attached, indexed or opened by an agent is read by a separate program, which has none of your keys. It is stopped beyond 1 GB of memory or if it no longer makes progress: see [Reading PDFs](skills-knowledge.md). Office documents are limited to 100 MB of text once uncompressed.

### Web access {#accès-web}

**Web access** section, off by default. "Allow agents to read web pages", and a Brave Search key for searching. Local and private addresses are always refused.

### Applications on this computer {#applications-du-poste}

*Settings → Applications on this computer*, reserved for the administrator, off by default. On Windows, an agent can
then drive applications installed on the computer, with the tools `desktop_windows`, `desktop_open`,
`desktop_read`, `desktop_click`, `desktop_type`, `desktop_key` and `desktop_screenshot`.

- The agent reads a window the way a screen reader does: the names of buttons, fields and texts, numbered. It does not
  "see" the image; a screenshot is saved in the working folder, for you.
- It only touches the applications you list (the program name: `notepad`, `excel`…). Each click and each
  keystroke entry checks who owns the targeted spot.
- Password fields are neither read nor filled in.
- Consoles and system tools (`cmd`, `powershell`, the terminal, the registry editor, the file explorer…) cannot
  be allowed: they would give the agent what the command rules deny it.
- These tools exist neither on a team server without a screen, nor in an exported application.

Put these tools under human approval (*Workspace policy*) until you have seen the agent use them: one click
in business software can confirm an entry.

### External agents (A2A) {#agents-extérieurs-a2a}

*Settings → External agents*, reserved for the administrator. You register agents from other platforms that
speak the A2A protocol: a name, an address, what they can do, an access token if needed (kept in
the keychain, never displayed again). Your agents then receive `a2a_send` (send a request and wait for the answer)
and `a2a_result` (check again on a request still in progress).

- An agent only talks to registered agents: it never chooses an address itself.
- What goes out passes through the gateway, like what goes to a model, and appears in the outputs log.
- In the other direction, a pipeline with a webhook trigger can answer the A2A protocol; on the team server
  as on a desktop, this listening happens on the machine only (127.0.0.1): expose it through your proxy.

### MCP servers {#serveurs-mcp}

An MCP server gives tools to your agents, and what it announces can change without warning. *Settings → MCP servers*:

- **Tool fingerprint**: it is recorded at first use. If the server later announces other tools, other
  descriptions or other parameters, the agents no longer receive any of them until an administrator has
  accepted the change. The anomaly appears in the diagnostics.
- **Allowed tools**: an optional list per server. The other tools, including those the server might add
  later, are not given to agents.
- **Booby-trapped descriptions**: a tool description that tries to give orders to the model is held back.
- Servers that arrived with an imported package wait for approval.

## Human approval {#la-validation-humaine}

| Where | What it does |
|---|---|
| An **Approval** link between two agents | the run stops and waits |
| On an agent, "Actions needing confirmation" | the agent asks before these actions |
| Pipeline guardrails, tool set to **Approval** | each call of this tool waits |
| Workspace policy, "Tools needing approval everywhere" | same, in all pipelines |

The requests arrive in **Approvals**. Depending on the case: **Allow**, **Allow for the session**, **Deny**, or **Approve** a step, after editing it if needed. A rejection sends the agent back to work with your remarks.

In a team workspace, you must be at least **Operator** to respond.

When an approval is always given, the platform can suggest that an administrator lift the request, and restores it after negative feedback: see [Earned autonomy](confiance.md#autonomie-qui-se-gagne). Each approval, given or refused, is recorded in the run's [proof record](confiance.md#dossier-de-preuve).

**Autonomous mode** (Studio → **Mode** → **Harness** → "Autonomous mode") grants approvals on its own. The budget, turn limits and command rules remain in force; folder access requests still wait for a person. An exported application is always autonomous.

## Accounts and permissions {#comptes-et-droits}

Accounts exist only on a [team server](installation-serveur.md). **Team** section, "Team workspace" card.

- **Four roles**: Reader, Operator, Editor, Administrator.
- **Per member**: change the role, reset the password (their sessions close), deactivate, export their data, erase it.
- **Passwords**: at least 10 characters. Five failures block sign-in for fifteen minutes.
- **Two-factor authentication**: each member can turn it on in the "Team workspace" card. A six-digit code, read from an authenticator app, is then asked for after the password. Lost phone: an administrator removes it for that member, who signs in again with their password and turns it back on.
- **Sessions**: end after 7 days without use, 30 days at most.
- **Company sign-in (SSO)**: OpenID Connect. Only members and invited people can get in, unless the directory creates the accounts.
- **Company directory**: mapping between directory groups and roles, and account management through SCIM.

### SAML 2.0 {#saml-20}

**SAML** card (Team). Give your identity provider's sign-in address, identifier and certificate, and the server's public address. Give it back the identifier and reply address shown (or `…/api/team/saml/metadata`). The response must be **signed**; encrypted assertions are not supported (the HTTPS link protects them).

### LDAP (Active Directory, OpenLDAP) {#ldap-active-directory-openldap}

**LDAP** card (Team). `ldaps://…` address, search account, search base. The sign-in page then offers “Directory identifier”. The password is checked by the directory and not kept; an unencrypted link to another machine is refused.

As with SSO, only members and invited people get in, unless the directory creates accounts. Both connections were tried with simulated responses and a simulated directory: test with your provider before opening it to everyone.

### Restrict a pipeline {#réserver-un-pipeline}

In the Studio, **Access** button (administrators). Check the groups or members, then **Save**. For the others, the pipeline no longer exists: not in the list, not in the runs, not in the activity. **Open to everyone** lifts the restriction.

> A member from whom at least one pipeline is hidden **can no longer use the Assistant**, as long as the restriction exists.

## Secrets {#les-secrets}

| Setup | Where the keys are |
|---|---|
| Desktop | system keychain, specific to the account |
| Team server | `secrets.enc` file, encrypted with the master key |
| Exported application | environment variables; on Windows, `cles.bat` keeps them encrypted for the account and computer |

- An **exported package** never contains any key or token.
- A **backup** does not contain the keys: on another machine, you must enter them again.
- **MCP server variables** are encrypted in the database, with a key kept in the vault. They must be entered again on another machine.
- **The database is not encrypted until you ask for it** (see [HTTPS and encryption](reseau-et-chiffrement.md)); the other files of the data folder still need system protection.

## Logs {#les-journaux}

| Log | Content | Where to read it |
|---|---|---|
| **Audit log** | each tool call: date, agent, tool, masked arguments, result, duration | Studio → Guardrails → "Audit log", with CSV export |
| **Activity** (team) | sign-ins and refusals, invitations, permission changes, run starts, approvals, creations and deletions; never the content | **Activity** menu |

Both are kept for **one year**.

**To a security tool.** **Audit log to a security tool** section: the https address of a collector and the expected header. Events are sent every minute, from the moment it is turned on. "Download the log (30 days)" gives a file with one JSON line per event, limited to the last 5,000 tool calls and the last 2,000 actions.

## Telemetry {#la-télémétrie}

**Telemetry** section (Space group). **Off by default.** Nothing is sent to the publisher: traces go only to the OpenTelemetry collector you specify.

Each finished run produces a trace: agents, tools, durations, statuses, model, tokens, cost, run title, pipeline name, and error messages. The "Include content" option adds the instructions and results, masked.

## What to know before you commit {#ce-quil-faut-savoir-avant-de-sengager}

- The installation packages **are only signed when a certificate is provided** at publication (see [Signing](signature-et-mises-a-jour.md)).
- HTTPS is **off by default**: turn it on on the server, or put a proxy in front.
- Agent commands run on the machine as long as "Commands in a container" is off.
- Masking is a help, not a guarantee: for data that must not go out, use a local model and a knowledge base marked as sensitive.
