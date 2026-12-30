# 14. Fix a bug from end to end {#14-corriger-un-bug-de-bout-en-bout}

**Goal**: start from a bug report and arrive at a fix that is tested, reviewed and approved by you, in the project's repository. **Duration**: 30 minutes. **Level**: advanced.

This tutorial puts together what you know: [connections](03-connexions.md), [loop](07-boucle.md), [review](06-revue.md), human approval ([tutorial 10](10-equipe-complexe.md)) and [instances](11-instances.md).

> Work on a **copy** of the repository, or on a working branch. The agents are going to write in it.

## Overview {#vue-densemble}

```text
Bug report ─► Analyst ─► Fixer ◄── Loop "TESTS OK" ──► Checker
                           │
                           ▼
                       Reviewer (Review, APPROVED)
                           │
                           ▼
                   Human approval ─► Reporter
```

## Step 1: prepare the ground {#étape-1--préparer-le-terrain}

1. **Connectors & Settings** → **Connections** → **Agent connections**: add a *Local folder* `Projet` that points to the copy of the repository.
2. **Agents** → **Programs and Docker**: check that the project's test program (`pytest`, `npm`, `cargo`, `mvn`…) is in the list of allowed programs. Agents only run a program from this list, one command at a time.

## Step 2: the agents {#étape-2--les-agents}

| Agent | Instruction | Tools |
|---|---|---|
| **Analyst** | Reads the report and the code, finds the cause, writes a test that reproduces the bug. Fixes nothing. | File reading, search |
| **Fixer** | Fixes the cause identified, without changing anything else. If it receives test output, fixes accordingly. | File reading and writing |
| **Checker** | Runs the tests. If everything passes, answers exactly `TESTS OK`. Otherwise returns the last 40 lines of error. | `shell_run` |
| **Reviewer** | Reviews the fix: cause addressed, no side effects, test present. Starts with `APPROVED` if it is good, otherwise lists the corrections. | File reading |
| **Reporter** | Writes `CORRECTIF.md`: cause, fix, files changed, tests run. | File writing |

Check the `Projet` connection on each agent. Give the Reviewer a **different model** from the Fixer's: a second pair of eyes is better when it is different.

## Step 3: the links {#étape-3--les-liens}

| From → To | Type | Setting |
|---|---|---|
| Analyst → Fixer | Delegation | |
| Fixer → Checker | **Loop until a condition** | 5 rounds, stop `TESTS OK` |
| Fixer → Reviewer | **Review** | 3 rounds |
| Reviewer → Reporter | **Approval** | you decide |

<div class="ag-fig">

![A pipeline on the canvas](../images/studio.png)

*The demo pipeline, close to this one: on the canvas, each type of link has its color and its label.*
</div>

## Step 4: the guardrails {#étape-4--les-garde-fous}

**Guardrails** button of the Studio:

- `git_push` set to **Forbidden**: nothing goes to the remote repository without you;
- file writing set to **Free** for this pipeline (otherwise you would be asked for every write);
- the **Audit log** on.

**Mode** button: set a **budget** for the run.

## Step 5: run {#étape-5--lancer}

1. **Run**. Title: the number of the bug report.
2. Input: the text of the report, as it was written. Attach the error trace or a screenshot if you have one.
3. **Run**.

On the canvas, the agent at work lights up. During the loop, the Fixer and the Checker light up in turn, and a line announces each round.

## Step 6: approve {#étape-6--valider}

Once the Reviewer has approved, the run **stops and waits for you**: a badge appears on **Approvals**.

1. Open **Approvals**. You read the summary of the fix.
2. Open the project folder and look at the changes (`git diff`).
3. **Approve**: the Reporter writes its report. **Reject and get it fixed**: the Reviewer starts again with your comments.

<div class="ag-fig">

![Pending approvals](../images/validations.png)

*Nothing goes on until you have answered.*
</div>

## Step 7: review the run {#étape-7--relire-lexécution}

In **Agent monitoring**:

- **Waterfall**: where the time went (often the test loop);
- **Exchanges**: what each agent received and returned;
- **Files**: what was written;
- **Outputs**: what was sent to the models.

## If the run fails {#si-lexécution-échoue}

- In **Exchanges**, the **Resume here** button of the failed step resumes without redoing the successful steps ("Rerun from here" on a successful step).
- The loop reached 5 rounds without `TESTS OK`: the pipeline continues with the last code. The Reviewer must reject it; check that its instruction says so.
- You can also ask the **Assistant**: "The run for bug report 412 failed, tell me why."

## Going further {#aller-plus-loin}

- **One instance per repository**: the same pipeline serves several projects, each with its folder and memory ([tutorial 11](11-instances.md)).
- **A trigger**: each new "bug" ticket starts the pipeline.
- **Sub-agents** for the Checker, if the tests split into independent parts ([tutorial 12](12-sous-agents.md)).
- **Shared memory**: "the integration tests require Docker", "never modify the `vendor/` folder".

<div class="ag-box exo">

#### Exercise {#exercice}

<label><input type="checkbox" data-ag="t14-a"> Build the pipeline on a small project of your own, with a bug you introduced on purpose.</label>
<label><input type="checkbox" data-ag="t14-b"> Reject once at the approval step, with a comment, and watch how it picks the work up again.</label>
<label><input type="checkbox" data-ag="t14-c"> Find the longest and most expensive step in the Waterfall.</label>
<label><input type="checkbox" data-ag="t14-d"> Add a note to the shared memory after the run, then run again on a second bug.</label>

<details><summary>The Checker says the program is refused</summary>

The test program is not in the list of allowed programs, or the command chains several programs (`&&`, `|`). Add the program in "Programs and Docker", and ask the Checker to run one command at a time.
</details>
</div>

<div class="ag-done" data-tuto="t14"></div>

Next: [15. Deliver as an application](15-application-exportee.md).
