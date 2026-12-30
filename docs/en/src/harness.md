# Autonomous harness mode {#le-mode-harnais-autonome}

In a **fixed graph**, the execution order is the one you draw. In an **autonomous harness**, an *orchestrator* (a virtual agent) reads the description of the team and **decides for itself** whom to call, in what order, with what instructions, and when to stop.

## When to use it {#quand-lutiliser}

- The task is **open-ended**: you do not know in advance how many steps it will take.
- The path depends on intermediate results (diagnosis → choice of the expert).
- You want an agent to behave like a project manager.

Prefer the fixed graph when the process is known: it is **predictable, cheaper and reproducible**.

## How it works {#comment-ça-marche}

1. The pipeline's relations are presented to the orchestrator as an **org chart** ("A can delegate to B", "B reviews A's work in a loop", "A and B can have a dialogue"…).
2. The orchestrator has tools to **lead**: call an agent (one, or several in parallel), read an agent's sheet, keep its to-do list, read the files of the workspace, ask for human approval. It has **no tool to write a file, run a command or push code**: the work is done by the pipeline's agents, never in their place.
3. It iterates until it can give the final answer, or until its iteration limit.

### What the platform checks for it {#ce-que-la-plateforme-contrôle-à-sa-place}

A model forgets things, especially over a long run. So the platform keeps the **delegation register** itself:

- each delegation result recalls who has been called, how many times, and who has not been called yet;
- when the conversation gets long and is summarized, this register and the to-do list are copied over as they are;
- an instruction that an agent has just completed is not sent again unchanged;
- the final answer is only accepted when all the expected agents have been called and the to-do list is finished — or when the orchestrator has explained why a step is left out;
- an agent called by the orchestrator does not itself call other agents of the pipeline.

The order of the steps (step 1, step 2…) computed from your links is written into the orchestrator's instructions.

## Turn it on {#lactiver}

**Mode** button in the Studio, then the choice **"Harness — the platform drives the pipeline until everything is done"**. The button then shows "Harness mode ✓".

The orchestrator's model is optional: by default, it is that of the pipeline's entry agent. Choose another one if you need a model that is more at ease with tools. Each agent keeps its own model.

## The harness limits {#les-limites-du-harnais}

In the same window:

| Setting | Default | Range |
|---|---|---|
| **Orchestrator max turns** | 200 | 10 to 1000 |
| **Maximum duration (minutes)** | 180 | 5 to 1440 |
| **Maximum turns per delegation** | 0 = the agent's own | 0 to 1000 |
| **Maximum tokens per delegation** | 0 = no cap | |
| **Budget of this pipeline per run** | 0 = the one in Settings | |

- Going past the **maximum duration** makes the run fail: the remaining work is not done.
- The **budget** applies in both modes: warning at 80%, stop beyond it, resume possible.
- A **light model** for the orchestrator can take care of the plan and summaries; a **backup model** takes over if the provider is down.
- An agent that repeats the same call is stopped or arbitrated after 8 times ("Quotas and autonomy" setting).
- An [instance](instances.md) can have its own mode.
- "Sub-pipeline" nodes do not run in harness mode.

## Work with no one around: the "Autonomous mode" switch {#travailler-sans-personne--linterrupteur--mode-autonome-}

In the same window, the **Autonomous mode** switch has the work carried out from start to finish without waiting for anyone:

| What would stop the run | In autonomous mode |
|---|---|
| *Approval* link between two agents | Approved automatically, with a trace in the conversation |
| Sensitive action to confirm | Allowed |
| Question asked by an agent (`ask_user`) | Immediate answer: "decide yourself, note your decision, continue" |
| Breakpoint, step by step | Passed |

The orchestrator is also instructed to ask no questions and to list, in its final answer, the decisions it made on its own. The budget, the turn and duration limits, and the rules on commands still apply. One exception: a request for access to a **folder on the machine** always waits for a person.

Keep it for pipelines whose actions you all accept without review: nobody can refuse an action before it happens.

## Good practices {#bonnes-pratiques}

- Give each agent a **clear role in one sentence**: that is what the orchestrator reads to choose.
- Set a **reasonable number of iterations** and keep an eye on the budget.
- For sensitive actions, use "Actions needing confirmation" on the agent, or set the tool to **Approval** in the guardrails. To make sure a tool is never used, even in autonomous mode, forbid it in the [workspace policy](securite.md).
- An agent called by the orchestrator can create its own [sub-agents](sous-agents.md) if it is allowed to.
