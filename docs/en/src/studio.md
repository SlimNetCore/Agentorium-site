# The Studio {#le-studio}

The Studio is the design screen. On the left, the list of **agents**; in the middle, the **canvas**; at the top, the pipeline's action bar.

## Build a pipeline {#construire-un-pipeline}

1. **Create or choose a pipeline** in the picker at the top (*Pipeline* button), or start from a **Template**.
2. **Add agents**: *Agent* button (card at the top left of the canvas). The agent is added to the pipeline and selected right away. Click an agent to open its editor (prompt, model, skills, tools, behavior).
3. **Connect them**: drag from one connection point to another. Click a link to open its inspector and change its **type**, its number of iterations, its **stop condition**.
4. **Tidy up**: the **Arrange** button lays out the graph automatically in execution order.
5. **Run**: *Run* button, type the input. The canvas comes to life (a timer for each agent, status) if *Live monitoring* is on.

## The Studio buttons {#les-boutons-du-studio}

<div class="ag-fig">

![The Actions panel of the Studio](images/studio-actions.png)

*The "Actions" panel and its three groups.*
</div>


The Studio has two tabs, **Pipeline** and **Skills**. The bar keeps the pipeline picker, **Active**, **Live monitoring**, **Actions**, **Replay** and **Run**; the other buttons are in the **Actions** panel, arranged in three groups.

| Group | Button | Effect |
|---|---|---|
| **Build** | **Import** | Import a pipeline, skills or a complete bundle ([see](export-import.md)) |
| | **Library** | Pipelines shared in a common Git repository |
| | **Templates** | Start from a ready-made pipeline, or save the open pipeline as a template |
| **Pipeline** | **Advice** | Optimization advice: tokens, speed, skills that are too long, MCP servers |
| | **Evaluate** | Evaluation sets and scoring of the pipeline |
| | **Settings** | The pipeline's [declared inputs](#entrées-déclarées) |
| | **Model** | Set all agents to the same provider and model at once |
| | **Mode** | Fixed graph or [harness](harness.md), pipeline limits and budget |
| | **Guardrails** | Masking, strict mode, tools that need approval or are forbidden, audit log ([see](securite.md)) |
| | **Shared memory** | The notes shared by the pipeline's agents |
| | **Trigger** | Run automatically ([details](#déclencheurs)) |
| | **History** | Versions of the pipeline, go back to an earlier one |
| | **Comments** | Leave a remark on the pipeline or on one of its agents, and mark it as handled; the button shows how many are still open ([see](equipe.md#commentaires-sur-un-pipeline)) |
| | **To all** | Send a message to all agents at work |
| | **Instances** | Create and manage [instances](instances.md) |
| **Share** | **Export** | Export the pipeline, or turn it into a standalone application |
| | **Access** | Restrict the pipeline to certain members (team workspace, administrators) |
| | **Duplicate** | Copy the pipeline |
| | **Git** | [Version the pipeline in Git](#pipelines-versionnés-dans-git) |
| | **Lifecycle** | [Test, staging, production](#cycle-de-vie--essai-recette-production) |

In the bar:

| Button | Effect |
|---|---|
| **Active** | An inactive pipeline cannot be run, either by hand or by a trigger |
| **Live monitoring** | The canvas follows the current run |
| **Run** | Opens the run window ([see](lancer.md)) |
| **Pause**, **Stop all**, **Run again unchanged** | Depending on the state of the run ([see](lancer.md#arrêter-reprendre-relancer)) |
| **Replay** | Replays a past run on the canvas, without executing anything |

When the pipeline has instances, these buttons act on the instance tab that is shown.

### Around the canvas {#autour-du-canevas}

- At the top left: **Pipeline**, **Agent**, and **More** ("Add a non-AI node", "Add an existing agent").
- At the top right: **Details**, **Activity** and **Exchanges**, which open the right panel (Inspector, Activity, Exchanges tabs).
- At the bottom: Note, Group, Group together, Arrange, Lanes, Links, "Go to…", then undo, redo, copy, paste and the legend.

### Shortcuts {#raccourcis}

`Ctrl+K` opens the command palette: go to a screen, a pipeline or an agent, search runs and knowledge, change the display. `?` shows the list of shortcuts. In the Studio: `Ctrl+Z`, `Ctrl+Y`, `Ctrl+C`, `Ctrl+V`, and Shift + drag to select several nodes. `Ctrl+.` hides the menu and panels so you can focus on the canvas.

## Triggers {#déclencheurs}

An "Active" pipeline can start on its own. The **Trigger** button offers:

| Type | What starts a run |
|---|---|
| **Scheduled** | An interval in minutes and/or a fixed time every day |
| **New file in a folder** | A new or modified file; its path and content become the request |
| **Webhook** | An HTTP request carrying the token; in server mode, usable from Teams (Power Automate), Zapier, GitHub… ([see](serveur.md)) |
| **Message in a Slack channel** | A message posted in the channel (can be filtered by keyword); the result can be sent back in the thread |
| **Message in a Microsoft Teams channel** | A message posted in the channel (can be filtered by keyword); the result can be posted in the channel |
| **E-mail received (IMAP)** | A new message in the mailbox (can be filtered by sender and subject); sender, subject and text become the request |
| **Jira tickets (JQL)** | A ticket matching the query, only once per ticket |
| **New row in a database** | A row never seen before in the result of an SQL query; the row becomes the request |

**Slack**: create an app on api.slack.com with the `channels:history` (`groups:history` for a private channel) and `chat:write` scopes, install it in the workspace, invite the bot to the channel, then paste its token (`xoxb-…`) and the channel ID. The channel is read once a minute.

**Microsoft Teams**: register an app in Microsoft Entra, give it the `ChannelMessage.Read.All` application permission (Microsoft Graph) with administrator consent, create a secret for it, then enter the tenant, the application ID, its secret and the IDs of the team and channel (you can read them in "Get link to channel"). The channel is read once a minute. Microsoft does not let an application reply in a message thread: to receive the result, create a Workflows flow "Post to a channel when a webhook request is received" in the channel and paste its address; the result arrives as a new message that quotes the request.

**E-mail**: enter the IMAP server (encrypted connection, port 993), the user name and a password — Gmail, Outlook and most providers require an "app password". The mailbox is read once a minute in read-only mode: nothing is marked as read, moved or deleted. Attachments are ignored.

**Database**: choose SQLite (a file), PostgreSQL or MySQL (an address without the password; the password is kept separately, with the secrets), then write the **Watched query**, for example:

```sql
SELECT id, subject FROM request WHERE status = 'new'
```

- The database is read once a minute and never modified: only a `SELECT` query is accepted. **Test the query** shows the first row without starting anything.
- Each new row starts a run. An **instruction placed before the row** tells the agent what to do with it.
- **A row in which a value changes counts as new**, and so does a row that leaves the result and then comes back. If a change must not start anything again, select only the columns that identify the event, such as the ID.
- By default, 500 rows are read per pass and at most 20 runs are started; the rest start on the next passes. If the query can return more rows, narrow it or sort it, most recent first: rows beyond the limit are not seen.
- Changing the database or the query starts afresh: rows already there do not start anything.
- In a team workspace, only an administrator chooses the database, and an SQLite file must be in the server's workspace.

In all cases, messages and rows already there when you turn the trigger on do not start anything, the same message is never processed twice, and the test button checks access before saving. If a check fails (token rejected, server unreachable…), the error is shown at the top of the Trigger window.

## Declared inputs {#entrées-déclarées}

The **Settings** button declares what the pipeline expects. Each input has a **label** (shown in the form), a stable **name** used by templates and the API (suggested from the label: "Target audience" gives `target_audience`; it no longer changes when the label changes), a type, and if needed a description, a default value and the **Required** flag.

| Type | Value |
|---|---|
| Short text | 1,000 characters at most, unless another maximum length is set |
| Long text | 100,000 characters at most, unless another maximum length is set |
| Number | decimals with a point |
| List of choices | one of the choices, separated by commas |
| Yes-no | `true` or `false` |

**Manual run**: a form. The values are stored separately with the run. Agents receive them in a "Run parameters" block, each line quoted: they are data, never instructions. In an exported application or through the API, they are passed in `params` ([details](application-pipeline.md#les-entrées-déclarées)).

**Runs without a form** (schedule, folder, webhook, Slack, e-mail, Jira, sub-pipeline): default values apply. If a required field has no default, or if a default does not match its type, the run is refused: a trigger shows this at the top of the **Trigger** window, the webhook answers 400, the "sub-pipeline" step fails.

**Old format**: parameters saved before declared inputs are read as they are, with a name taken from the label. Until they are saved again, they do not block any run without a form. Values provided by a form or by `params` are, however, always checked. These values are no longer added to the request: a non-AI node that read them in `{{tache}}` must ask for them with `{{param.nom}}`. A pipeline without declared inputs does not change, except that a field sent in `params` is rejected as unknown.

### In the templates of non-AI nodes {#dans-les-gabarits-des-nœuds-sans-ia}

| Variable | Replaced by |
|---|---|
| `{{param.nom}}` | the value of the input `nom` |
| `{{sortie:Nom:champ}}` | a field of the JSON returned by the step "Nom" (`{{sortie:Extracteur:client.ville}}`) |
| `{{…\|json}}` | the same value written as JSON: text in quotes and escaped, a number stays a number, an object or array as is |

`{{param.nom}}` and `|json` work in the templates of Transformation, Condition, HTTP request and Sub-pipeline nodes (its request), not in an agent's system prompt, which already receives the parameter block. `{{sortie:Nom:champ}}` works in both places.

A value inserted by a template into a sub-pipeline's request becomes part of the request text: the agents of the sub-pipeline read it like the rest of the request, not as quoted data.

To assemble JSON, and therefore for the **body of an HTTP request**, always write `|json`, without adding quotes: otherwise a text containing quotes or line breaks would break the document, or add fields to it.

```
{"client": {{param.client|json}}, "age": {{param.age|json}}, "avis": {{sortie:Rédacteur|json}}}
```

In an **HTTP request**, a parameter:

- cannot provide the host, the port or the whole address: write them directly, and put the parameter after the `/`, `?` or `#` that follows the host (it is encoded there);
- cannot form a `.` or `..` path segment, nor, if it is empty, leave an empty segment;
- cannot contain a line break in a header.

## Organize the canvas {#organiser-le-canevas}

The small bar at the bottom of the canvas makes it easier to read; nothing it adds changes the run.

- **Note**: a sticky note (free text, color, adjustable size) to explain a choice or leave an instruction for the team.
- **Group**: a titled, colored frame — a team, a step, a lane. Moving the group by its header takes the agents and notes inside it along; the chevron **collapses** it and hides its content, with its links, to lighten a large pipeline.
- **Undo / Redo** (`Ctrl+Z`, `Ctrl+Y`): apply to the layout — moves, automatic arrangement, notes and groups. Creating or deleting agents and links is not included (use the version **History**).
- **Copy / Paste** (`Ctrl+C`, `Ctrl+V`): copies the selected agent or node with its settings (model, prompt, options, allowed tools, connections) and pastes it into this pipeline or another one, under a distinct name. Links are not copied.

The **minimap** (bottom right) and the **Arrange** button (automatic layout in columns) complete the set.

### Large pipelines {#grands-pipelines}

Beyond about a dozen links, the canvas lightens itself: links become thin and their labels only show on request.

- **Hover** (pipelines with more than 10 agents): move the mouse over an agent (or over the card of a collapsed group). The links through which it **delegates** light up in cyan, those through which **others delegate to it** in pink, and the rest fades. With up to 10 agents, hovering changes nothing.
- **Highlight**: click an agent. It, its links and its direct neighbors stay sharp, the rest fades. Click on empty space to restore everything.
- **Group together** (canvas bar): creates one collapsed group per family of agents, meaning those whose names share a word ("Symfony", "Council"…, at least three agents). Links between two collapsed boxes are merged into a single line that shows their count. A group opens on top of its neighbors, like a folder; collapse it to get the overview back. The operation replaces existing groups and can be undone with Ctrl+Z.
- **Arrange**: puts agents in columns, one per step, placing each one level with those it is connected to in order to reduce crossings. A step with more than eight agents wraps into several columns; a loop no longer stretches the graph.

- **Far view**: when you zoom out below 50%, each node shows only its name, in large type, and group titles grow too. A colored dot marks agents that have a piece of advice.
- **Go to…** (canvas bar): type part of a name or role, and Enter centers the view on the agent and opens it in the inspector. If it is inside a collapsed group, the group opens.
- **Multiple selection**: Shift + drag draws a rectangle, Ctrl + click adds an agent. Selected agents move together (a single Ctrl+Z undoes it), and the **Group** button surrounds them with a frame.
- **Links**: switches between curves and right angles, which are easier to read when there are many links. The choice is kept on your computer.
- **Snap**: nodes settle on a 10 px grid, which aligns them effortlessly.

- **Color by team**: each agent wears the color of its team (border, icon, background in far view, minimap), and links inside a team take it too. A team is a group created by "Group together" or around a selection; failing that, the agents whose names share a word and that are connected to each other ("Reviewer Symfony", "Tester Symfony"…).
- **Team legend** (bottom of the canvas): hovering over a chip highlights the team; clicking it **filters** the canvas, which keeps only its agents and links, and frames the view on them. Ctrl + click adds another team; "Show all" (or a second click) restores everything.
- **Groups**: a group created by "Group together" or around a selection always surrounds its agents. Click its header to see it full screen (if collapsed, it opens): the rest fades, and **Arrange group** tidies only that group. With no group chosen, **Arrange** tidies everything while keeping each group whole. On hover: choose the color, delete. No agent leaves its group with a simple move: the frame grows to follow it. **Alt + drag** takes it out; dropping a free agent inside a frame puts it in.
- **Lanes** (canvas bar): a numbered vertical band behind each column of agents, titled with the word its agents share ("Analyst", "Reviewer"…) or "Step N". You can edit the title in place. Lanes follow the columns: arrange the agents first with **Arrange**.

The right panel and the canvas stay in sync: the node shows the name, role and model while you type them (saving is still done with the **Save** button), and its chips and the advice light bulb are recalculated as soon as a skill, tool, connection or setting changes.

## Write an agent's instructions {#écrire-les-instructions-dun-agent}

The **System prompt** field on an agent's sheet helps you write and check the instructions.

**Variables.** Type `{{`: the list of variables opens, filtered as you write (arrows to choose, Enter or Tab to insert, Esc to close). The engine replaces them when the agent starts:

| Variable | Replaced by |
|---|---|
| `{{tache}}` | the task's request, without the outputs of previous agents |
| `{{sortie}}` | the output of the previous agent (or the task if there is none) |
| `{{sortie:Nom}}` | the output of a specific previous agent |
| `{{sortie.champ}}` | a field of the JSON returned by the previous agent, for example `{{sortie.client.nom}}` |
| `{{sortie:Nom:champ}}` | a field of the JSON returned by a specific previous agent |
| `{{entree}}` | everything the agent receives |
| `{{date}}`, `{{heure}}` | the date and time of the run |
| `{{agent}}`, `{{role}}`, `{{modele}}`, `{{pipeline}}` | the agent's name, its role, its model, the pipeline's name |

An unknown variable, or a field missing from what the agent received, is left as is in the text: the agent starts anyway. The field flags in amber the variables it does not recognize.

**Counter.** Below the field, the number of characters and an estimate of the tokens (about 4 characters per token).

**Preview and try.** The button opens a larger window, with on the right:

- **Final prompt**: what the model really receives at each call, broken down by origin (your instructions, the rules added by the platform, memory, skills, tool definitions) with the weight of each part. An optional sample request fills `{{tache}}` and `{{sortie}}` in the preview.
- **Immediate test**: the agent runs alone on your request with the instructions you are writing, even unsaved. This is a real model call.

## Read a node at a glance {#lire-un-nœud-dun-coup-dœil}

Each node on the canvas summarizes the agent without opening its editor:

- **During and after a run** (live monitoring): its state and duration, the tokens sent (↑) and produced (↓), the cost of the pass if prices are configured, then the start of its latest answer.
- **Outside a run**: its averages per pass taken from history (duration, tokens, cost), preceded by `~`.
- **Light bulb** at the top right: the advisor has a remark about this agent (amber if it is important). Hover to read it, click to open **Advice**.

## Non-AI nodes {#nœuds-sans-ia}

"Add a non-AI node" puts a deterministic step in the pipeline, with no model and no cost: **Condition** (routes what follows on `[[VRAI]]` / `[[FAUX]]`), **Transformation** (template), **HTTP request**, **Script**, **Wait**, **Sub-pipeline**, **Tool** (see [Custom tools](outils-maison.md)) and **Search**.

The **Sub-pipeline** node runs another pipeline as a single step: choose the pipeline and, if needed, the request to pass to it (by default, the data received). It runs as a separate execution, visible in monitoring with its trace, approvals and cost; the node waits for it to finish and returns its result. If it fails, the node fails, and stopping the parent run stops it too. A pipeline cannot call itself, even indirectly, and nesting is limited to 5 levels. This node only works in graph mode (not in the test bench or in harness mode).

### The Search node {#le-nœud-recherche}

The **Search** node queries knowledge bases with no model and no cost, and returns the rows found. It is the only way a custom tool accesses knowledge: the search happens in this step, then its result is passed to a "Tool" step.

Four settings:

- **Knowledge bases**: one or more knowledge bases (by ID; an exact name is also accepted). A base that cannot be found, that has never been indexed (local base with no extract) or whose read password is missing makes the step fail, with a message that names the base.
- **Query**: a template (`{{param.sujet}}`, `{{tache}}`, `{{sortie.champ}}`…). If the query is empty once the template is rendered, the step fails ("the query is empty…"): no empty search is run.
- **k**: the number of rows wanted. 0 (or empty) gives 6; the maximum is 50, and a larger value is brought down to 50.
- **Filters**: `column = value` equalities on the row information (the information columns of a "table" base in PostgreSQL). Values are templates. An unknown column makes the step fail, and the list of allowed columns is given.

The output is a JSON object:

```json
{
  "results": [
    { "row_id": "42", "text": "Water leak on the third floor", "distance": 0.12, "info": { "statut": "open", "ville": "Lyon" } }
  ],
  "skipped": ["Archives"]
}
```

- `row_id`: the ID of the row in the source table (`null` for a local file base); `info`: its information (`{}` if the base keeps none); `distance`: smaller = closer.
- `skipped`: the bases set aside because they lack one of the filtered columns in a search across several bases. They are never set aside silently.

What follows reads the output with `{{sortie.results}}` (the whole list, for example for a list parameter of a "Tool" step), `{{sortie.results.0.row_id}}` (a field of one row), or through a condition. As for a "Tool" step, the `{{sortie…}}` variables of a pipeline that has a "Search" step read the outputs recorded by the engine: a row text imitating a "# Sortie de …" heading does not mislead the following steps.

Guardrails, as for an agent calling the `knowledge_search` tool:

- The pipeline's masking of secrets and personal data applies to the output (text, ID and information) before it goes any further; calls are recorded in the audit log under the name `knowledge_search`, which can also be forbidden or require a human's approval in the pipeline's guardrails.
- A **sensitive base** is only read if nothing in the run can send the extracts off the machine: all the model steps of the pipeline (and of the pipeline that started it) use Ollama, and there is no HTTP request or Sub-pipeline node. Otherwise the step fails and names the base. The rule only checks those nodes: a **Script** node can send data wherever it wants, and is **not** checked by it. Do not put a Script node downstream of a search in a sensitive base if the extracts must not leave.
- Bases are updated on use as for an agent (web bases, SQL with a check query…).

The step can be retried on failure ("On failure" setting). A breakpoint placed on this node stops as on other non-AI nodes.

**Exported application.** The bases read by a Search node are bundled when you export a pipeline as an application.

## Writing steps {#étapes-qui-écrivent}

An **HTTP request** or **Tool** step that creates or changes something in an application can say so: turn on “This step writes to an application”. Without it, nothing changes.

**Only once.** The **key** is a template that identifies the thing written, for example `commande-{{param.id}}`. Every variable of the key needs a value: empty or `null`, the step fails and writes nothing. The same key is written only once in the pipeline:

- key already written: nothing is sent to the application again, the step returns the recorded answer and the trace says when it was written and by which run;
- key reserved with an unknown outcome (timeout, cut connection, 5xx error): the step fails. Check in the application, then **release the key** under “This pipeline’s writes” in a run's details (edit right; refused while the run that holds it is still running);
- certain refusal (4xx answer, refused address, connection never established, faulty template, approval refused): the key is released and a later run tries again.

A writing HTTP request carries the `Idempotency-Key: <key>` header, unless your headers already give it. It only follows 307 and 308 redirects. “Only once” is guaranteed by the platform's journal; if the connection is cut while sending, only an application that reads this key spares you a manual check.

For a **custom tool**, only refusals before it starts (refused parameters, inactive tool, missing secret) release the key: any other failure keeps it.

**Dry run.** No writing step runs: it returns `{"essai": true, "cle", "methode", "url", "corps"}` (or `{"essai": true, "cle", "outil", "args"}`), sends nothing and leaves the journal untouched. The other steps run. It is set on the pipeline (“Mode” button), or for one run (“Run” window, or `"dry_run": true` in the API). A resumed or repeated run stays dry. An evaluation, and an agent's test bench, are always dry.

**Approval before writing.** The run waits for a person to accept, seeing what is about to be sent (method, address, body). A refusal fails the step and releases the key. In autonomous mode, approval is given automatically.

These guarantees only apply to steps marked as writing. An **agent with tools** (requests, files, commands) writes with no journal, no dry run and no key: let a step do the writing.

## Secrets and connections of HTTP steps {#secrets-et-connexions}

**Secrets.** In the **headers** of an HTTP step, `{{secret.NAME}}` (capitals, digits and “_”) stands for a token. An administrator enters the value in “Settings → HTTP step secrets”, with the **allowed hosts**: the value is sent only to them, redirects included, and is never shown again, logged or exported. It is sent over **HTTPS** only, except to the machine itself (`localhost`, `127.0.0.1`) or to a host written `http://host` in the allowed hosts (sent in clear, at your own risk). The same rule applies to connections. Anywhere else (address, body, other steps) it is an error. On a server or in an exported application, the variable is `AGENTORIUM_SECRET_HTTP_NAME`.

**Connections.** When the target application first requires a sign-in that returns a token (often a JWT), an administrator describes it in “Settings → HTTP step connections”:

- the sign-in address (called with POST) and the body sent, where the password is written `{{secret.PASSWORD}}` (a password written in clear is refused);
- the path of the token in the JSON response (`token`, `data.access_token`);
- the header that carries it, `Authorization: Bearer {token}` by default;
- the allowed hosts, for the sign-in and for the calls; the secrets of the body must allow the same host.

The HTTP step picks it under “Sign in with”. The platform signs in when first needed, keeps the token **in memory only** until it expires and, on a **401** response, signs in again and replays the call once. A dry run does not sign in. A failed sign-in fails the step with nothing written.

## Checks before running {#contrôles-avant-lancement}

In the "Run" window, **pre-run checks** are shown:

- **Errors (✖)**: no agent, missing key, agent without a model.
- **Warnings (⚠)**: provider not responding, model not found, writing agent without a file-writing tool, inconsistent working folders, agent with no link, several entry points.

An error does not stop you from running: the button becomes **Run anyway**. There is no check for loops without an exit condition: the link's limit on rounds is what protects you.

## Agents: the editor {#agents--léditeur}

A single panel to scroll through:

- **Identity**: name, role, system prompt, with "Preview and try".
- **Model**: provider, model, temperature, "Max. iterations" (from 1 to 500, or "Do not limit"). A new agent starts on Ollama, 8 iterations.
- **Capabilities (skills)**, **Agent connections**, **Agent knowledge bases**, **Agent's MCP servers**.
- **Allowed tools**: a list, or "All available tools".
- **Behavior**: see below.
- **Memory**: the agent's notes.

Buttons: **Save**, **Test**, **History**, **Remove from the pipeline**, **Delete**.

**Test** opens the test bench: a test request, an A/B variant, and up to four more models to compare side by side.

### Behavior {#comportement}

| Setting | Effect | Default |
|---|---|---|
| **Can delegate to** | the agents this one can call on its own | none |
| **Parallel sub-agents** | from 0 to 8 copies of itself for long tasks ([see](sous-agents.md)) | 0 |
| **May ask you a question** | the agent can stop to ask for clarification | |
| **Actions needing confirmation** | the actions for which it asks for approval | |
| **On failure** | from 0 to 3 retries | none |
| **Max. duration per attempt** | in seconds, 0 = no limit | |
| **Light model** and "Start with the light model" | a cheaper model for the plan and summaries | |
| **Write a plan before acting** | the agent writes its plan first | on |
| **Backup model** | used if the provider is down | none |
| **Structured output** | a JSON schema the answer must follow; two corrections at most | |

When the pipeline has [instances](instances.md), the sheet separates what is "Shared by all instances" from what is "Specific to the instance".

## Lifecycle: test, staging, production {#cycle-de-vie--essai-recette-production}

**Actions → Lifecycle** moves a version of a pipeline from one environment to the next.

- **Test**: the pipeline you edit.
- **Staging**: a frozen copy, to check a version before putting it into service. "Promote to staging" copies the current test version into it.
- **Production**: the copy in service. "Release to production" copies into it **exactly** the version that is in staging (administrators only).

Each copy is a separate pipeline ("Support — staging", "Support — production") with its own agents, its trigger, its instances and its run history. It is not edited by hand: you edit the test version, then promote it. Only its trigger, activation and instances are set on the spot.

**The evaluation set guards the entry to staging.** If the pipeline has an evaluation set (Actions → Evaluate), promotion is refused as long as it has not been run on the current version, if its score is below the threshold, or if the score has dropped by more than one point compared with the version already in staging. An administrator can override ("Promote anyway"); staging keeps a note of it. When the evaluation set has not yet been run on the current version, the button becomes "Run the evaluation set and promote": it runs it right there, then promotes the version if it passes.

Good to know: skills, tools, connections and knowledge bases remain shared between environments; a "sub-pipeline" step calls the same pipeline in all three.

## Pipelines versioned in Git {#pipelines-versionnés-dans-git}

**Actions → Git** writes the pipeline to a Git repository: one file per pipeline (`pipelines/<nom>.agentorium.json`), one commit per save.

1. An administrator sets the **repository folder** once (the full path of an existing folder; it becomes a Git repository if it is not one). In a team workspace, it is a folder on the server.
2. "Save to Git" creates a commit in the person's name, with the note they typed. If nothing has changed, no commit is created.
3. The history lists the saves; "Resume" recreates a past version as a **new pipeline**, without touching the current one.
4. "Send" (administrator) pushes the commits to the `origin` remote, if there is one.

The file contains the agents, links and settings; never keys, memory or settings specific to the machine. Each promotion (staging, production) also leaves a commit there. Agentorium keeps no Git credentials: pushing uses the access already configured on the machine (SSH key, credential manager), and the remote is added once by hand with `git remote add origin <adresse>`.
