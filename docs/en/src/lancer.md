# Run a pipeline {#lancer-un-pipeline}

This page describes all the ways to put a pipeline to work: by hand from the Studio, with attached files, with a trigger or through the API. It also explains what you see during the run and how to stop it, resume it or run it again.

## Run from the Studio {#lancer-depuis-le-studio}

<div class="ag-fig">

![The Run window](images/studio-lancer.png)

*The "Run" window: title, input, attached files, step by step, estimate and warnings.*
</div>


1. Choose the pipeline. If it has [instances](instances.md), show the tab of the one you want to run: **the tab shown is what decides**, the run window does not offer a choice.
2. Click **Run**.
3. Fill in the window, then **Run**.

The **Run** button is grayed out as long as the pipeline has no agent. A pipeline whose **Active** switch is off is refused.

### The "Run" window {#la-fenêtre--lancer-}

| Field | Role |
|---|---|
| **Task title** | the name of the run in monitoring; if empty, it is called "Manual run" |
| **Input (ticket, need…)** | the request, in free text |
| **Attached files** | see below |
| **Settings** | those the pipeline declares; what is missing is listed under "To complete" |
| **Step by step** | pause before each agent, to see and correct its request |

Below the fields:

- an **estimate** of the cost in tokens, based on the latest successful runs. For a pipeline never run, it does not exist yet;
- the **checks before running**: a ✖ line reports an error, a ⚠ line a warning. With an error, the button becomes **Run anyway**.

You need an input text or at least one parameter to run: attached files alone are not enough.

> On an instance, the estimate and the checks are calculated from the pipeline's mode, not the instance's.

### Attach files {#joindre-des-fichiers}

**Attach files** button, or drag them into the window, or paste them into the input field.

| | |
|---|---|
| Number | 10 files at most |
| Size | 20 MB per file, adjustable up to 300 MB (Settings → Quotas and autonomy); 350 MB in total; an empty file is refused |
| Types | all |

**What agents do with them.** The files are copied into the run's working folder, under `entrees`, before the first agent. The request says where they are and quotes their text: 8,000 characters per file, 24,000 in total. Beyond that, for a large file (text over 2 MB, PDF or Office document over 20 MB) and for an image, the agent has to open the file itself.

**Privacy.** The quoted text is part of the request: it goes through the same [guardrails](securite.md) as the rest before being sent to a model. Secrets are masked in it by default; in strict mode, detected data blocks the sending. The file on disk is copied as is.

> A refused file (too large, empty, too many) is reported in red below the list of attached files, with "Not attached: …", whether it was chosen, dropped or pasted.

## During the run {#pendant-lexécution}

### On the canvas {#sur-le-canevas}

With the **Live monitoring** switch on, each agent shows its state: running, pending, done, error, with its tokens and cost (preceded by `~` while it is an estimate).

- In a **loop**, a **review** or a **dialogue**, only the agent working in this round is lit. The "pass n" badge counts its passes.
- Below an agent at work: **Console** and **Chat**.
- [Sub-agents](sous-agents.md) appear as chips below their agent.

In **harness mode**, an "Agentorium Orchestrator" node is shown while the run is active. In **fixed graph** mode, there is no orchestrator: each agent works in the order of the links.

### An agent's console {#la-console-dun-agent}

It shows the agent's state, its tokens, its task, its files and its timestamped log. Buttons: **Stop the agent** and **Pause** (this agent only), **Resume the agent**, **Stop everything**. A link opens the full run in "Agent monitoring".

Open consoles are specific to each pipeline and each instance: you find yours again when you come back.

### Chatting with an agent at work {#le-chat-avec-un-agent-au-travail}

A message comes first: the agent pauses just long enough to answer, then **goes straight back to work**. To hold it, use **Pause**.

Orders are carried out, not merely passed on to the model. The platform recognizes them in French:

| You write | What happens |
|---|---|
| « Arrête », « Stop », « Rends la main », « Termine » | the current action is dropped and it uses no more tools: it writes its answer with what it has, and the rest of the pipeline goes on |
| « Passe à l'étape de test », « Saute la vérification » | the current action is dropped and the request is applied |

Written to the orchestrator, an order also applies to the agents it launched: with « passe à… », they first hand in what they have, then it moves on. Any other wording, including other languages, is read by the model, which can trigger the same commands: its judgement then counts, and a small model may get it wrong. To cut an agent off **without waiting for an answer**, use the **Stop the agent** button. An agent you stopped or sent back is not asked for again by the orchestrator until you write to it again.

### The right panel {#le-panneau-de-droite}

Three tabs: **Inspector**, **Activity** and **Exchanges**.

### Requests from agents {#les-demandes-des-agents}

When an agent is waiting for a person, the request appears on the canvas ("n request(s) pending") and, everywhere in the application, in **Approvals**.

| Request | Answers |
|---|---|
| A question from the agent | **Reply**, or **Let the agent decide** |
| Approval for a sensitive action | **Allow**, **Allow for the session**, **Deny** |
| A step approval | **Approve**, after editing if needed, or **Reject and have it fixed** |
| Step by step | **Next step**, **Continue**, **Stop** |

## Stop, resume, run again {#arrêter-reprendre-relancer}

| Button | Where | Effect |
|---|---|---|
| **Pause** / **Resume** | Studio bar | the whole pipeline; the current action finishes first |
| **Stop all** | Studio bar | the run stops; what has been done is kept |
| **Stop everything** | an agent's console | same |
| **Stop the agent** | an agent's console, chat (red button) | this agent and the ones it launched; the others go on. In fixed graph mode, agents waiting for its answer do not start. Use **Resume the agent** to restart it |
| **Stop** | Agent monitoring | same, including for a pending run |
| **Resume** | Agent monitoring, failed or stopped run | only unfinished agents start again |
| **Run again unchanged** | Studio bar, Agent monitoring | a new run: same request, same parameters, same attached files, with the current configuration |
| **Repair with the Assistant** | Agent monitoring, failed run | opens the Assistant on the failure |
| **Replay** | Studio bar | replays a past run on the canvas; **nothing is executed** |

> "Pause" and "Stop all" are in the Studio bar during any run of the pipeline shown, in graph mode as well as in harness mode.

**Run again unchanged** takes the latest run of the tab shown. If its attached files have been cleaned up in the meantime, the rerun is refused and the "Run" window opens, already filled in: attach the files again.

## Several runs at once {#plusieurs-exécutions-à-la-fois}

Several pipelines, or several instances, can run at the same time. The number is set by **Pipelines run in parallel** (4 by default), in **Quotas and autonomy**. Beyond that, a run stays **Pending** until a slot frees up; no position in the queue is shown.

Each pipeline keeps its canvas, its orchestrator and its consoles.

## Run without clicking: triggers {#lancer-sans-cliquer--les-déclencheurs}

In the Studio, **Trigger** button. The pipeline must be **Active**, and the application open (or kept in the background), or the server running.

| Type | Good to know |
|---|---|
| **Manual only** | no automatic run |
| **Scheduled** | "Every (minutes)" and/or "every day at" a time; the request is the one written in the trigger |
| **New file in a folder** | checked every 20 seconds; not the subfolders; files already there are ignored |
| **Webhook** | an HTTP request with a mandatory token; the body of the request becomes the request to the pipeline |
| **Message in a Slack channel** | read once a minute. After a stop, messages that arrived in the meantime are also processed, 20 per check at most, oldest first. Beyond 2,000 waiting messages, the oldest are not read and the trigger window says so |
| **Message in a Microsoft Teams channel** | like Slack, with 1,000 messages at most |
| **E-mail received (IMAP)** | checked once a minute; attachments are ignored |
| **Jira tickets (JQL)** | read once a minute, 50 at most at a time; a ticket already processed is not run again. If the query can return more, sort it (`ORDER BY created DESC`) or narrow it |
| **New row in a database** | `SELECT` query read once a minute, without modifying anything; at most 20 runs per pass by default; a modified row counts as new ([details](studio.md#déclencheurs)) |

When a trigger's last check has failed (missing folder, rejected token, Jira unreachable), the **Trigger** window gives the reason.

If a required parameter has no usable default value, the window warns you: "This trigger will be refused".

> A run started by a trigger **does not check disk space** and is not charged to any member's budget.

## Run through the API {#lancer-par-lapi}

On a [team server](serveur.md):

```
POST /api/pipelines/{id or name}/runs
{"input": "…", "title": "…", "params": {…}, "instance": "…", "wait": false}
```

`instance` accepts the ID or the name of the instance. This route does not accept attached files.

In an [exported application](application-pipeline.md), the `POST /api/run` route does accept files.

## Try a single agent {#essayer-un-agent-seul}

On an agent's sheet, **Test** opens the **test bench**: a test request, then **Run test**. You can compare two settings side by side there. These tests only appear in monitoring under the "Agent trials" filter, and are not announced in notification channels.

## Have the Assistant run it {#faire-lancer-par-lassistant}

The Assistant can run a pipeline, including in a specific instance: just ask it. See [The Assistant](assistant.md).
