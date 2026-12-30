# Sub-agents {#les-sous-agents}

A **sub-agent** is a temporary copy of an agent, created during a run to handle part of a long task. Several sub-agents work at the same time, then return their results to the agent that created them. This page explains how to allow them, what limits them, and how to follow them.

## What they are for {#à-quoi-ça-sert}

When a task splits into **independent and long** parts (analyzing ten modules, reading twenty documents, doing several searches), a single agent handles them one after the other. With sub-agents, they move forward in parallel: the run takes less time, and each part keeps a short context.

Sub-agents bring nothing to a short task or to steps that depend on one another.

## Do not confuse them {#ne-pas-confondre}

| | Who works | How it is triggered | Where it is set |
|---|---|---|---|
| **Sub-agent** | a temporary copy of the agent | the agent decides it during the run | agent sheet, "Parallel sub-agents" |
| **Delegation to another agent** | another agent of the pipeline | the agent decides it during the run | agent sheet, "Can delegate to" |
| **Orchestrator** (harness mode) | the pipeline's agents, called by the orchestrator | the orchestrator decides it | Studio → **Mode** → Harness |
| **"Sub-pipeline" node** | another whole pipeline | always, it is a step of the graph | adding the node in the Studio |

The "Delegation" type of **link** is yet another thing: a simple sequence, where B receives A's output. See [Relation types](relations.md).

## Allow an agent to create sub-agents {#autoriser-un-agent-à-créer-des-sous-agents}

It is **off by default**, and you set it agent by agent.

1. In the Studio, open the agent's sheet.
2. Under **Behavior**, set **Parallel sub-agents** to a number from 1 to 8.
3. Save.

At 0, the agent does everything itself.

> Sub-agents are not available for an agent on **Ollama**.

## Make sure they are really used {#faire-en-sorte-quils-soient-vraiment-utilisés}

**The platform never splits the work itself.** It adds a rule to the agent's instructions: from a certain number of independent, long parts, launch them together; below that, do the work yourself. The model decides.

For the decision to be the right one:

- **name the parts** in the request or in the agent's instructions: "analyze modules A, B, C and D separately" works better than "analyze the project";
- check that they are **independent**: a sub-agent sees neither its parent's conversation nor the work of the others;
- check that there are **enough** of them: by default, the agent only splits from three parts up;
- if the agent never uses its sub-agents although the task lends itself to it, lower "Split from" to 2.

## What a sub-agent receives {#ce-quun-sous-agent-reçoit}

It takes from its parent: the provider and model, the instructions, the skills, the connections and tools, the tool permissions, the pipeline's guardrails, the agent's memory and the instance's settings.

It does not take the parent's conversation: it only receives the instruction the parent writes for it. No skill is learned from a sub-agent's work.

> **Same working folder.** Sub-agents work in the run's folder, like their parent. Nothing stops them from writing to the same file at the same time: give them parts that touch different files.

## What comes back to the parent {#ce-qui-revient-au-parent}

One block per sub-agent, with its instruction and answer, or a note about an error. A sub-agent's failure does not make the parent fail; the parent decides what happens next. Stopping the parent stops its sub-agents.

If the agent asks for more sub-agents than its cap, the extra ones are not launched and are listed as still to be done.

## When a sub-agent fails {#quand-un-sous-agent-échoue}

- **One automatic retry.** A sub-agent stopped by a failure (model unreachable, network) is restarted once, under the same identity, with a reminder of what it had already done. A deliberate stop is not retried: cancellation, token budget used up, turn limit.
- **The parent can pick it up.** If it fails again, the parent receives the error and can restart that same sub-agent where it stopped.
- **You can pick it up.** Click the chip of the failed sub-agent, below its agent's card: its console opens, with the **Resume the sub-agent** button. If its agent is still working, the request is passed on to it and it receives the result. If it has finished, the sub-agent starts again on its own: its files and report are added to the run, but the parent does not reread that result.

## The limits {#les-limites}

**Connectors & Settings** → **Agents** → **Quotas and autonomy**, **Sub-agents** section. They apply to the whole platform.

| Setting | Default | Range | Effect |
|---|---|---|---|
| **Levels** | 2 | 1 to 3 | 1: an agent creates sub-agents; 2: these can create their own in turn |
| **At the same time** | 4 | 1 to 16 | how many work at once; an agent set to 8 launches 8, four at a time |
| **Tokens per call** | 600,000 | 10,000 at least | shared equally among the sub-agents of the same call; one that uses up its share is stopped |
| **Split from** | 3 | 2 to 20 | number of parts from which the agent must split |

These limits apply as soon as you save.

In addition, per pipeline, in the **Mode** window: "Maximum turns per delegation" and "Maximum tokens per delegation". These fields only show in harness mode, but they apply to any agent called by another, sub-agents included. Between the delegation cap, the sub-agent's share and what remains of the run's budget, **the smallest** wins.

## Follow the sub-agents {#suivre-les-sous-agents}

<div class="ag-fig">

![Sub-agents on the canvas](images/sous-agents-canevas.png)

*On the canvas, sub-agents appear below their agent.*
</div>

<div class="ag-fig">

![The waterfall of a run](images/cascade.png)

*In monitoring, the waterfall indents sub-agents under their agent and details the tools.*
</div>


**In the Studio.** During the run, chips "Sub-agent 1", "Sub-agent 2", "Sub-agent 2.1" appear below the agent. Click one to open the sub-agent's console. In far view, a single chip shows their number. A sub-agent cannot be paused separately.

**In monitoring.** Each sub-agent has its own line, named after its parent ("Dev · sub-agent 2"). In the **Waterfall** tab, it is indented under its parent; expand its line to see the details of its tools. See [Monitoring, budget and evaluation](suivi.md).

**In costs.** Each sub-agent is counted in the run's total and in "Where the money goes".

> **In the figures.** The per-agent statistics of the Dashboard add to each agent what its sub-agents consumed (tokens, cost, tool calls, errors); a sub-agent has no line of its own there and does not count as an extra pass. In the details of a pass, a sub-agent carries its agent's name followed by "sub-agent 2".

## In harness mode {#en-mode-harnais}

- The orchestrator calls the pipeline's agents, one by one or up to three at a time.
- An agent called by the orchestrator cannot call other agents, but it can create its own sub-agents if it is allowed to.
- The orchestrator does not do the work itself: it only has read tools.

See [Autonomous harness mode](harness.md).

## Making good use of them {#bien-sen-servir}

- Start with **a single agent** allowed to, the one that carries the broad tasks (analysis, survey, tests).
- Set a **maximum cost per run** first: several sub-agents in parallel use it up fast.
- Look at the **Waterfall** after the first run: it shows whether splitting saved time.
