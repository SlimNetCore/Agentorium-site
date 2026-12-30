# Compliance: transparency and resource use {#conformité--transparence-et-sobriété}

This page describes what the platform offers on two topics customers often ask about: transparency toward people (European AI Act) and consumption tracking (frugal AI). It also says what the platform **does not do**: it provides means, not a certificate of compliance.

## Tell people they are talking to an AI {#prévenir-quon-échange-avec-une-ia}

**Connectors & Settings** → **Agents** → **AI notice**.

The "Show the notice and mark responses as AI-generated" switch is **off by default**: it is up to you to turn it on.

Once on, this text is displayed:

> You are talking with an artificial intelligence: its answers are generated automatically and may contain errors. Check them.

It appears in the Assistant, in an agent's chat, on the agents in the Studio and in the knowledge chat.

**In an exported application**, the choice is fixed at the time of export: turn the notice on **before** exporting. API responses then carry the `ai_generated` and `ai_notice` fields, which the application displaying them must pass on.

## Stay in control and keep a record {#garder-la-main-et-garder-la-trace}

These features, described in [Security and privacy](securite.md), also serve a compliance file:

| Need | Feature |
|---|---|
| A person approves before an action | Approval links, tools needing approval |
| Know what an agent did | audit log, kept for one year, exportable |
| Prove that a record has not been altered | [sealed proof record](confiance.md#dossier-de-preuve) |
| Know where a figure in an answer comes from | [proven figures](confiance.md#chiffres-prouvés) |
| Know what was sent to a model | "Outputs": sends and maskings |
| Limit the models used | "Allowed models" in the workspace policy |
| Keep data on site | local models, knowledge bases marked as sensitive |
| People's rights (GDPR) | export of a member's data, erasure |

## Track consumption {#suivre-la-consommation}

The **Dashboard** shows two cards. They **inform**; they change nothing in the runs.

**Run efficiency.** The tokens consumed, those lost in failures, needless rereading of files, and a level per run, with advice. This level is the platform's own benchmark, not a standard.

**Models, costs and footprint per agent.** For each agent and model: the estimated cost, energy and CO2. The "Carbon intensity of electricity (g CO2e / kWh)" field adapts the calculation to your country or hosting provider.

> These are **orders of magnitude**, calculated using a public estimation method and limited to the usage phase. Do not present them as measurements.

## Reduce consumption {#réduire-la-consommation}

The levers are in pipeline design and in the limits:

- a **small model** for simple roles, a large one for those that need it;
- a **local model** (Ollama) when it is enough;
- a **budget per run**, in tokens or cost ([First setup](premiere-configuration.md));
- **turn limits** on loops, dialogues and delegations;
- the Studio's **Advice** button and the Dashboard's **Optimizer**, which point out what is costly ([Monitoring, budget and evaluation](suivi.md)).

## Keep the register of your uses {#tenir-le-registre-de-vos-usages}

**Connectors & Settings** → **Trust** → **Register of uses**.

For each pipeline, a person describes the use and answers a questionnaire that reflects the provisions of the European AI Act. From it, the platform derives an **indicative risk level** through rules written in the program, lists what the regulation requires for this level, and fills in a record to download or print. Details are in [Trust](confiance.md#registre-des-usages).

## What the platform does not do {#ce-que-la-plateforme-ne-fait-pas}

- The register's risk level is **indicative**: it follows from your answers, which the platform does not verify. The record produced helps prepare an analysis; it is **neither legal advice nor a certificate of compliance**.
- It does not decide for you whether a use is permitted: that analysis belongs to the organization doing the deployment.
- There is no "frugal mode" that would change the agents' behavior: using fewer resources comes from the settings above.
