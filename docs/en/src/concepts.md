# Concepts {#les-concepts}

## Agent {#agent}

An agent is a **role** defined by:

- a **name** and a **role** (for example "Security reviewer"),
- a **system prompt** (its instructions),
- a **provider and a model** (for example `gemini` / `gemini-2.5-pro`),
- a **temperature** and a maximum number of reasoning iterations,
- **skills** (reusable know-how) and **tools** (files, web, MCP…).

## Pipeline {#pipeline}

A pipeline is a **graph of agents** connected by **relations**. A run (*task*) starts from an input (text, ticket, file…) and produces an output. Each pipeline has a **mode**: *fixed graph* (the order is the one you draw) or *autonomous harness* ([see](harness.md)).

## Relation (link) {#relation-lien}

An arrow between two agents. Its **type** defines how they work together: pass on a result, work in parallel, review, loop, hold a dialogue… See [Relation types](relations.md).

## Skill {#skill}

A reusable block of knowledge or instructions ("how to write a changelog", "Rust review checklist"). An agent can have several. Skills can be **static** (written by you) or **learned** (suggested by the platform after runs, for you to approve).

## Task and steps {#tâche-et-étapes}

Running a pipeline creates a **task**. Each action of an agent (model call, tool call, message) is a recorded **step**: this is what the Dashboard and Agent monitoring show.

See [Run a pipeline](lancer.md) for the run window, attached files and triggers.

## Instance {#instance}

An **instance** is a variation of a pipeline: the same agents and the same links, but its own folder, its own memory and its own settings. You create one for each lasting target (a client, a repository, an environment). See [Instances](instances.md).

## Sub-agent {#sous-agent}

A temporary copy of an agent, created during a run to handle part of a long task in parallel. See [Sub-agents](sous-agents.md).

## Memory {#mémoire}

- **Agent memory**: notes it keeps from one run to the next; the 40 most recent are recalled to it at each run.
- **Shared memory** of a pipeline: notes shared by all its agents, written by them or by hand.

## Non-AI node {#nœud-sans-ia}

A pipeline step that does not call a model: Condition, Transformation, HTTP request, Script, Wait, Sub-pipeline, Tool, Search.

## Guardrails {#garde-fous}

The rules that mask or block sensitive data before it is sent to a model, and that require approval for certain tools. See [Security and privacy](securite.md).

## Provider {#fournisseur}

OpenAI, Anthropic, Google Gemini, Ollama, Claude Code, Azure OpenAI, Amazon Bedrock or Google Vertex AI. Each agent picks its own: you can mix a cheap local model for sorting and a large model for writing.

## The sections of the application {#les-rubriques-de-lapplication}

| Section | Role |
|---|---|
| **Studio** | Design pipelines, agents, skills, relations; run, evaluate, export |
| **Dashboard** | Costs, activity, efficiency and per-agent statistics |
| **Agent monitoring** | Runs, live and past: details, resume, run again |
| **Assistant** | Chat: questions + building pipelines |
| **Knowledge & Chat** | Index documents and query them |
| **Tools** | Create and enable your [custom tools](outils-maison.md) |
| **Activity** | In a team workspace: who did what |
| **Connectors & Settings** | Keys, connections, agent permissions, guardrails, backups |

Two buttons are also always visible: **Approvals** (agent requests waiting for a person) and **Anomalies** (what keeps the platform from working properly).

## Where the buttons are {#où-sont-les-boutons}

In the Studio, the top bar keeps the essentials (pipeline picker, **Active**, **Live monitoring**, **Replay**, **Run**); the other buttons are grouped in the **Actions** panel. See [The Studio](studio.md).
