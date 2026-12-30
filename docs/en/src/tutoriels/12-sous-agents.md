# 12. Split the work with sub-agents {#12-découper-avec-des-sous-agents}

**Goal**: let an agent hand the parts of a long task to copies of itself, which work at the same time. **Duration**: 15 minutes. **Level**: intermediate.

A **sub-agent** is a temporary copy of an agent, created during the run. It handles one part, returns its result, and disappears. The details are in [Sub-agents](../sous-agents.md).

## The case {#le-cas}

An **Auditor** agent must review four documents and say, for each one, what is missing. Done one after the other, it takes long. The four reviews are **independent**: this is a good case for sub-agents.

## Step 1: authorize the agent {#étape-1--autoriser-lagent}

1. Create the **Auditor** agent with this prompt:
   ```text
   You audit project documents. For each document, you list
   what is missing and what is unclear, in five points at most.
   You end with a summary table, one row per document.
   ```
2. Give it the file reading tools and a model that is comfortable with tools (not Ollama: sub-agents are not available there).
3. In **Behavior**, set **Parallel sub-agents** to `4`.
4. **Save**.

<div class="ag-fig">

![The sub-agent setting in an agent's card](../images/agent-comportement.png)

*"Parallel sub-agents": at 0, the agent does everything itself.*
</div>

## Step 2: name the parts {#étape-2--nommer-les-parties}

The platform does not split the work itself: the model decides. Help it by naming the parts.

1. Click **Run**.
2. **Attach** four documents ("Attach files" button).
3. Input:
   ```text
   Audit each of the four attached documents separately.
   They are four independent parts: handle them in parallel.
   ```
4. **Run**.

## Step 3: watch {#étape-3--regarder}

- **On the canvas**, "Sub-agent 1" to "Sub-agent 4" badges appear under the Auditor. A click opens the console of each one.

<div class="ag-fig">

![Sub-agents under their agent, on the canvas](../images/sous-agents-canevas.png)

*During the run: two "Sub-agent" badges under the agent that created them.*
</div>

- **In Agent monitoring**, **Waterfall** tab: the four sub-agents are indented under the Auditor, and their bars overlap in time. Expand a row to see its tools.

<div class="ag-fig">

![The waterfall of a run with sub-agents](../images/cascade.png)

*The waterfall: where time goes, where money goes, and the details of the tools used on each pass.*
</div>

## Step 4: set limits {#étape-4--fixer-des-limites}

Several sub-agents in parallel consume quickly.

1. **Connectors & Settings** → **Agents** → **Quotas and autonomy**.
2. **Sub-agents** section: leave "Levels" at 2 and "At the same time" at 4.
3. Above it, set a **Max cost per run**.

## What you learned {#ce-que-vous-avez-appris}

- Sub-agents are set **agent by agent**, and are off by default.
- They are for **independent, long** parts, named in the request.
- A sub-agent does not see its parent's conversation: it only receives the instruction the parent writes for it.

<div class="ag-box astuce">

#### Good to know {#à-savoir}

- Sub-agents work in the **same folder** as their parent: give them parts that touch different files.
- The failure of a sub-agent does not make the parent fail.
- By default, the agent only splits from **three** parts up ("Split from").
</div>

<div class="ag-box exo">

#### Exercise {#exercice}

<label><input type="checkbox" data-ag="t12-a"> Run the audit with <strong>Parallel sub-agents</strong> at 0, then at 4, and compare the durations in the Waterfall.</label>
<label><input type="checkbox" data-ag="t12-b"> Run again with a vague request ("audit the documents"): does the agent still split the work?</label>
<label><input type="checkbox" data-ag="t12-c"> Open a sub-agent's console while it is working.</label>

<details><summary>My agent never uses its sub-agents</summary>

Check three things: the number is greater than 0, the agent is not on Ollama, and the request names at least three independent parts. Otherwise, lower "Split from" to 2 in Quotas and autonomy.
</details>
</div>

<div class="ag-done" data-tuto="t12"></div>

Next: [13. Confidential data](13-donnees-confidentielles.md).
