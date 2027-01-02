# Monitoring, budget, and evaluation {#suivi-budget-et-évaluation}

## During a run {#pendant-lexécution}

- **Animated canvas**: status of each agent and a **stopwatch** per node.
- **Live stream**: generated text appears as it is produced.
- **Agent monitoring**: list of active agents and their latest actions.
- **Human approvals**: an *Approval* link or a request from the agent appears in **Approvals** (left menu) and in the run details; you can approve, reject, or **edit the text** before continuing.

## Dashboard {#dashboard}

The **Dashboard** shows "Recent tasks" (the last 30), costs, and activity. The full history is in **Agent monitoring**: 300 runs, search, filters by status and by pipeline, step-by-step detail, **resuming** a failed run, stopping. The "Cost and activity per pipeline" card gives, for each pipeline, the number of runs, the average cost, and the trend.

## Budget and quotas {#budget-et-quotas}

The **budget** is **per run**: a cap on cost and tokens, in Connectors & Settings → Agents → **Quotas and autonomy**; a pipeline can have its own, in its **Mode** window. The **gauge** appears only if a cap exists: it warns at 80% and turns red at 100%, where the run stops at the next check. In a team workspace, there are also **monthly** budgets per member and per group, in **Workspace policy**. Quotas prevent a looping pipeline from spending without limit. Keep this in mind for **loop** links and the **harness**: always set a maximum number of turns.

## Evaluation {#évaluation}

- **Evaluate** (pipeline): sets of cases with criteria; scores each run, compares versions.
  The campaign runs on the server (or in the desktop app): you can close the window, then reopen it to follow progress or read the result. Only one campaign at a time per pipeline; its runs count against the budget of the person who started it. In the desktop app, quitting the app stops it.
- **Test bench** (agent): several **sets of inputs**, several models side by side, to choose the best value for money.
- **Version history**: go back to an earlier version of a pipeline.

## Observability (OpenTelemetry) {#observabilité-opentelemetry}

Connectors & Settings → Space → **Telemetry** ("Observability (OpenTelemetry)" card): Agentorium can send each finished run to your monitoring tool (Jaeger, Grafana Tempo, Honeycomb, Datadog, Langfuse…) in **OTLP over HTTP** format.

- **One trace per run**; one span per agent (or node) pass and one span per tool call, with durations and errors.
- **Attributes**: pipeline name and version, model and provider (`gen_ai.request.model`, `gen_ai.provider.name`), tokens (`gen_ai.usage.input_tokens`, `gen_ai.usage.output_tokens`), and cost (`agentorium.cost_usd`).
- **Content**: by default, no instruction or result leaves the machine. The "Include content" option adds them to the spans (truncated to 4,000 characters).
- **Authentication**: the headers required by the collector are kept in the system keychain.
- The "Send a test trace" button checks the address and the headers; the result of the last send is shown.

In server mode, with no saved setting, the standard variables `OTEL_EXPORTER_OTLP_ENDPOINT`, `OTEL_EXPORTER_OTLP_HEADERS`, and `OTEL_SERVICE_NAME` are used.

## Waterfall view {#vue-en-cascade}

In the run details, the **Waterfall** tab presents the run as a distributed trace:

- **One line per agent pass**, in start order. Each bar is divided between the **model**, the **tools**, and **waiting for a person**.
- **Who waited for whom**: a dotted line connects a pass to the one whose end it was waiting for; two overlapping bars ran in parallel.
- **Where the time goes** and **where the money goes**: two summary bars, by type of work and by agent (in tokens if no price is configured).
- Expand a line to see each tool call and its duration; click the name to open the details of the pass.

## Status colors {#couleurs-détat}

A color means the same thing on the canvas, in an agent's console, in monitoring, and on the dashboard:

| Color | Meaning | Examples |
|---|---|---|
| **Blue** | in progress | node at work, run "In progress", text being written |
| **Green** | succeeded | finished node, run "Succeeded", successful test |
| **Red** | error | failed node, step in error, run "Failure" |
| **Amber** | you are expected, or attention | approval, question, breakpoint, pause, warning, duration exceeded |
| **Gray** | waiting or canceled | run not yet started, canceled run |

A run's status always has an icon and a label in addition to the color. The shades adapt to the light and dark themes.

## Width of the run list {#largeur-de-la-liste-des-exécutions}

The list on the left can be resized: drag the line that separates it from the details (or put the focus on it and use the left and right arrows). A double-click restores the original width. On a narrow panel, the title wraps onto two lines and the status goes under the pipeline name, without horizontal scrolling.

## Dashboard: costs and results {#tableau-de-bord--coûts-et-résultats}

The **Costs and results** section of the dashboard helps you decide where to act. Choose the period (7, 30, or 90 days); each figure is compared with the previous period of the same length.

- **Cost per day**, broken down **By pipeline** or **By agent**: the six biggest items have their own color, the rest is grouped under "Other". With no price configured, amounts are shown in tokens.
- **Look at first**: up to four findings drawn from the figures. An item that accounts for 40% or more of the total, a pipeline that succeeds less than 8 times out of 10 (over at least 3 finished runs), a cost increase of 50% or more, the most expensive pipeline per successful run. A button opens the pipeline concerned.
- **Success rate per pipeline**: succeeded and failed, trend in points, cost per successful run.
- **Most expensive agents** over the period, all pipelines combined, with their share of the total.
- **Savings**:
  - *Prompt cache*: input tokens that the cache avoided billing (90% of cache reads, minus the extra cost of writes: 25%, or 100% when they last one hour) and their value at the model's price. The input tokens and costs shown already take it into account, **Claude Code (subscription)** included; with a subscription, the cost is still an equivalent at the public price, not an invoice. Measured for Anthropic models, from runs started after the update that introduced it.
  - *Compaction*: tokens removed from the history when it was summarized. This is a minimum; every later call by the agent also benefits.

## Approvals: a single inbox {#validations--une-seule-boîte}

The **Approvals** entry in the menu gathers everything waiting for your answer, across all runs. A badge shows the number of requests; the inbox also opens from the command palette (Ctrl+K, "Pending approvals").

| Request | One-click answer | In "Details and other answers" |
| --- | --- | --- |
| Question from an agent | type the answer, Enter | let the agent decide |
| Permission for an action (tool to confirm) | Allow, Deny | allow for the session, give the reason for denying |
| Approval of a pipeline step | Approve | correct the output before passing it on, reject with feedback |
| Debugger breakpoint | Next step, Continue | correct the instructions, stop |
| Learned skill | Approve, Reject | read the content of the skill |

Each line shows the agent, the run, the pipeline, and how long the request has been waiting; the oldest ones are at the top. The arrow opens the run in monitoring.

When a request arrives, the on-screen message and the system notification (if the window is not in the foreground) say who is asking for what and for which run. The **Reply** button of the message opens the inbox. System notifications can be turned off in the settings.

## The details of a run {#le-détail-dune-exécution}

In **Agent monitoring**, a run opens on these tabs:

| Tab | Content |
|---|---|
| **Agent monitoring** | each pass of each agent, with its input, output, and steps |
| **Timeline** | the sequence over time |
| **Waterfall** | "Where the time goes", "Where the money goes", one line per pass |
| **Log**, **Errors**, **Exchanges** | the messages, what failed, the exchanges between agents |
| **Outputs** | what was sent to the models and what was masked |
| **Changes**, **Files** | what the run modified and produced |
| **Result** | the final answer |

**In the Waterfall.** Expand a line to see the **tool details**: number of calls, total and average time, cost, failures. [Sub-agents](sous-agents.md) are indented under their agent ("Dev · sub-agent 2"). The header says "Measured cost" or "Cost (≈ estimated)": the ≈ sign marks a pass whose model calls are not detailed, or a model with no price set.

**Buttons.** Stop, **Resume**, **Run again unchanged**, **Repair with the Assistant** (failed run), **Rerun from here** on a pass, **Compare** two runs, **Print the report**, **Export as Markdown**, **Replay on the canvas**. See [Run a pipeline](lancer.md#arrêter-reprendre-relancer).

**Outputs**, above the run list, opens the log of everything sent by the whole platform: "Sends" and "Masking summary". See [Security and privacy](securite.md#voir-ce-qui-a-été-masqué).

## Say whether a run was useful {#dire-si-une-exécution-a-été-utile}

On a finished run, two thumbs: **useful** or **not useful**, with a word to say what was wrong. A
single rating per run, the last one given; clicking again removes it. The Dashboard has a **Run ratings** block:
the total, the count per pipeline (worst rated first), and the latest runs judged not useful, with
their comment. This is the signal the figures lack: a run can succeed and return an answer that misses the point.

## Get notified when a pipeline degrades {#être-prévenu-quand-un-pipeline-se-dégrade}

*Settings → Slack, Teams, webhook → Notify when a pipeline fails too often.* You choose a threshold (for
example 30%) and over how many of the latest finished runs to compute it (for example 10). A message goes to
your channel when a pipeline crosses the threshold, only once until it has gone back down. Runs stopped
by hand do not count.

## The Dashboard cards {#les-cartes-du-dashboard}

The **Customize** button hides or reorders the blocks; the choice is kept on the computer.

| Card | What it shows |
|---|---|
| **Costs and activity** | cost or tokens per day, success rate per pipeline, most expensive agents, savings |
| **Statistics per agent** | passes, tokens, cost per agent |
| **Pipeline optimizer** | suggested fixes; "Apply the fix", "Optimize now", "Analyze with AI" (uses tokens). It never changes rights or models on its own. It also spots answers refused by a check (figures or references with no source, facts with no quotation, format not followed) and adds the matching rule; the next run says whether it helped, otherwise it is removed. [Double answers](confiance.md#double-réponse) that contradict each other are flagged, to be looked at by hand |
| **Run efficiency** | tokens, tokens "Lost to failures and stops", file rereads, level compared with the median |
| **Models, costs and footprint per agent** | estimated cost, energy, and CO2; "Carbon intensity of electricity", 380 g/kWh at first |
| **Autonomous agent decisions** | what agents decided on their own in autonomous mode |

The energy and CO2 figures are orders of magnitude: see [Compliance](conformite.md).

## Evaluate a pipeline {#évaluer-un-pipeline}

In the Studio, **Evaluate** button: a set of cases, a judge model, a **Compliance threshold** out of 10. For each case, "Terms expected in the output" and "Criteria for the judge". **Run the evaluation** scores each case; **Compare with** sets the campaign against a previous one.

- A **regression** is a case that loses at least one point, or that fails when it used to succeed.
- Campaigns run on the server side: closing the window does not stop them.
- An **Approval** link in the pipeline blocks the evaluation, since it waits for a person.
- An [instance](instances.md) has its own set of tests.

**Ready-made criteria.** Above the cases, a row of buttons offers criteria the judge knows how to score: "Answers the request", "Complete", "Makes nothing up", "Says what it does not know", "Format followed", "Easy to read", "Concise", "Suitable tone". One click adds the criterion to every case, a second click removes it; the sentence can still be edited in each case, next to your own criteria (one per line).

![The Evaluation window: ready-made criteria and sources for the judge](images/evaluation-juge.png)

**Show the judge what the tools found.** By default the judge reads only the request and the answer: it cannot tell whether a fact was made up. This option, off by default, also gives it the results of the run's tools (each one shortened, without what the agents say to each other). The "Makes nothing up" criterion then becomes meaningful. These results are sent to the judge model's provider, with the same confidentiality guardrails as everything else.

The set of tests is also used to [improve an agent's instructions](voix-images-economies.md#amélioration-des-consignes): the campaign tries rewrites and suggests the best-scored one.
