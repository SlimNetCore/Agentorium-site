# 10. A complete team on a complex task {#10-une-équipe-complète-sur-une-tâche-complexe}

**Level**: advanced. **Duration**: 30 minutes. This tutorial reuses everything you have seen: [chains](02-chaine.md), [connections](03-connexions.md), [memory](04-memoire.md), [skills](05-skills.md), [review](06-revue.md), [loop](07-boucle.md) and [dialogue](08-dialogue.md).

**Goal**: combine all of the above to handle a task from end to end: **"From a feature ticket, produce tested, reviewed and documented code, ready for a merge request."**

## Overview {#vue-densemble}

```text
                       ┌──────────────── Parallel ─────────────┐
 Ticket ─► Product  ─►│ Architect    Security   UX experience │─► Planner
           Owner      └───────────────────────────────────────┘        │
                                                                       ▼ For each item       
                                                                 ┌───────────┐
                                                                 │ Developer │◄── Loop "TESTS OK" ──► Tester
                                                                 └─────┬─────┘
                                                                       ▼
                                                  Reviewer ◄── Review (APPROVED, 3 rounds) ── Senior developer
                                                                       │
                                                                       ▼
                                                       Documentarian ─► Human approval ─► Delivery 
```

## The agents {#les-agents}

| Agent | Role | Recommended model |
|---|---|---|
| **Product Owner** | Clarifies the ticket, acceptance criteria | large model |
| **Architect / Security / UX** | Three opinions **in parallel** on the design | various models |
| **Planner** | Splits into subtasks, **one per line** | large model |
| **Developer** | Implements one subtask | code model |
| **Tester** | Writes/runs the tests, answers `TESTS OK` or the error | small model + command tool |
| **Senior developer** | Assembles the results of the subtasks | large model |
| **Reviewer** | Code review, answers `APPROVED` or corrections | a different provider from the dev |
| **Documentarian** | README, changelog | small model |

## The links {#les-liens}

| From → To | Type | Setting |
|---|---|---|
| Product Owner → Architect, Security, UX | **Parallel** | — |
| (the three) → Planner | Delegation | — |
| Planner → Developer | **For each item** | one run per subtask |
| Developer ↔ Tester | **Loop until a condition** | max 5, stop `TESTS OK` |
| Developer → Senior developer | Delegation | gathers the results |
| Senior developer → Reviewer | **Review** | max 3 |
| Architect ↔ Security | **Dialogue** (optional) | max 4, stop `AGREED`: reconcile before planning |
| Reviewer → Documentarian | Delegation | — |
| Documentarian → Delivery | **Approval** | human approval before publishing |

## What makes the team effective {#ce-qui-rend-léquipe-efficace}

| Ingredient | How it applies here |
|---|---|
| **Connections** ([3](03-connexions.md)) | The Developer has the *project folder* (writable); the Architect the *repository, read-only*; only the Tester can run commands |
| **Memory** ([4](04-memoire.md)) | Shared memory: "the main branch is protected, everything goes through an MR", "the integration tests require Docker" |
| **Skills** ([5](05-skills.md)) | Developer: `conventions_code` + `ecriture_tests`; Reviewer: `revue_securite` + `checklist_relecture`; Documentarian: `style_maison` |
| **Approval** | Nobody publishes without a human go-ahead |

<div class="ag-fig">

![The Studio with a team pipeline](../images/studio.png)

*The "Jira → MR" demo pipeline: Product Owner, Developer, Reviewer and QA linked by delegation, review and parallel.*
</div>

## Getting started {#mise-en-route}

**Option 1 — with the Assistant**: paste the description above (tables included) and ask: *"Build this pipeline, with the links and settings shown."*

**Option 2 — by hand**: create the agents (models from the table), draw the links, set each type in the inspector.

## Before you run {#avant-de-lancer}

1. Enable the **workspace** (project folder) and the command tool for the **Tester** only.
2. Set a **budget** in the pipeline's **Mode** window: a complete run calls many models (parallel × list × loops).
3. Click **Advice**: token estimate and ways to save (smaller models for the Documentarian and the Tester, unnecessary MCP servers).
4. Run it first on a **simple ticket** to validate the chain.

## Human approval, step by step {#la-validation-humaine-pas-à-pas}

When the run reaches the **Approval** link, it **pauses** and a request appears in **Approvals** (badge in the menu) and on the canvas.

<div class="ag-fig">

![Pending approvals](../images/validations.png)

*Four kinds of requests: approval before a sensitive action, approval of an agent's output, question asked by an agent, learned skill to approve.*
</div>

- **Approve** lets the next part start; you can first edit the summary.
- **Reject and get it fixed** sends the agent back to work with your comments, then asks again.
- To limit risks, also set the pipeline's **Guardrails**: forbidden tools, mandatory approvals, secret masking, audit log.

<div class="ag-fig">

![The guardrails of a pipeline](../images/studio-garde-fous.png)

*The guardrails apply to the whole team, whatever the prompts say.*
</div>

## During and after {#pendant-et-après}

- Follow the canvas: the timers show where the time goes (often the Developer ↔ Tester loop).
- At the **Approval**, reread the summary, edit it if needed, approve.
- In **Agent monitoring**, the **Waterfall** tab shows where time and money go; **Compare** puts two runs side by side; use **Evaluate** with 5–10 typical tickets to measure the effect of a model change.
- Happy with it? **Export the package** to share it or back it up.

## Variations {#variantes}

- **Autonomous version**: put the pipeline in **harness** mode and let the orchestrator decide the calls; keep the loops as quality "tools".
- **Jira trigger**: plug in a JQL trigger so that each "To do" ticket starts the pipeline.
- **Economical**: local models (Ollama) for the Tester/Documentarian, large models only for the Product Owner, Architect and Reviewer.

<div class="ag-box exo">

#### Exercise {#exercice}

<label><input type="checkbox" data-ag="t10-a"> Build the **reduced** version: Product Owner → Developer ↔ Tester (loop) → Reviewer (review) → Approval.</label>
<label><input type="checkbox" data-ag="t10-b"> Add a shared memory with three rules from your project, then a skill for the Reviewer.</label>
<label><input type="checkbox" data-ag="t10-c"> Run it on a simple ticket, approve at the approval step, then compare cost and duration in the <strong>Dashboard</strong>.</label>
<label><input type="checkbox" data-ag="t10-d"> Click <strong>Advice</strong> and apply a suggested saving (smaller model for the Tester).</label>

<details><summary>My team loops for too long</summary>

Lower the round limit of the loop links (3 to 5), set a **budget** on the pipeline and check that the Tester's prompt does ask it to answer exactly `TESTS OK` when everything passes.
</details>
</div>

<div class="ag-done" data-tuto="t10"></div>

Well done, you master the essentials. Next: [11. One pipeline, several instances](11-instances.md). To go further: [Ready-to-use examples](../exemples.md), [Autonomous harness mode](../harness.md), [The team workspace](../equipe.md).
