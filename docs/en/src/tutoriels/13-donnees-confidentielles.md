# 13. Confidential data {#13-des-données-confidentielles}

**Goal**: process documents that contain personal data without sending them as they are to a model, and check what was really sent. **Duration**: 20 minutes. **Level**: intermediate.

The **guardrails** mask or block sensitive data before it leaves the machine. The details, and above all **what they do not cover**, are in [Security and privacy](../securite.md).

> For this tutorial, use a **fictitious** document: made-up names, emails and numbers.

## The case {#le-cas}

An **HR summary** agent summarizes interview reports. They contain names, emails, phone numbers. The model does not need to know them to summarize.

## Step 1: the general setting {#étape-1--le-réglage-général}

1. **Connectors & Settings** → **Agents** → **General guardrails**.
2. "Mask secrets" is already on.
3. Turn on **Mask personal data**.
4. In **Custom patterns to mask**, add a line for your in-house identifiers, for example an employee number: `MAT-\d{6}`.

<div class="ag-fig">

![The general guardrails](../images/garde-fous-generaux.png)

*The general setting applies to the whole platform and takes effect right away.*
</div>

## Step 2: a masking test {#étape-2--un-essai-en-masquage}

1. Create the **HR summary** agent: *"You summarize an interview report in five points, without quoting contact details."*
2. **Run**, **Attach files**: your fictitious report. Input: `Summarize this report.`
3. **Run**.

During the run, a message says: "Sensitive data masked before sending to the model".

## Step 3: check what was sent {#étape-3--vérifier-ce-qui-est-parti}

1. **Agent monitoring**, open the run, **Outputs** tab.
2. **Masking summary**: one row per masked item, with its kind (email, phone, custom pattern), the agent and the model. The value itself is never kept.
3. **Sends** (administrators): the text exactly as it was sent, with notes such as "[masked: email]".

<div class="ag-fig">

![The Outputs tab of a run](../images/sorties.png)

*"Outputs": what was sent to the models, and what was masked.*
</div>

If a piece of data got through, select it in "Sends" and click **Mask from now on**: it joins the general patterns.

## Step 4: strict mode for this pipeline {#étape-4--le-mode-strict-pour-ce-pipeline}

For this pipeline, you prefer to **block** rather than mask.

1. In the Studio, **Guardrails** button.
2. Turn on **Strict mode: block instead of masking**. The switches already imposed by the general setting are locked.
3. In the **Tools** section, set the file writing tool to **Approval**, and reading web pages to **Forbidden**.
4. Run again: the send is refused, and the message says which data was detected.

## Step 5: go further, keep the data on site {#étape-5--aller-plus-loin-garder-les-données-sur-place}

For data that must **never** leave:

- put the agent on a **local** model (Ollama);
- if the documents are in a knowledge base, check **Sensitive knowledge base** in its card: only agents on a local model can then query it.

## What you learned {#ce-que-vous-avez-appris}

- Masking is set at three levels: general, pipeline, instance.
- **Mask** lets the run continue; **strict** blocks it.
- The **Outputs** tab is the proof of what was sent.

<div class="ag-box astuce">

#### Limits to know {#les-limites-à-connaître}

- The text of an attached file is masked when it goes to the model; the **file on disk** is copied as it is.
- **Images**, audio and video cannot be analyzed: they are refused in strict mode.
- Detection relies on known shapes: data written in an unusual way may get through. Add your own patterns, and reread "Outputs" at the beginning.
- In **autonomous mode**, a tool set to "Approval" is approved automatically: to really forbid it, use "Forbidden".
</div>

<div class="ag-box exo">

#### Exercise {#exercice}

<label><input type="checkbox" data-ag="t13-a"> Add a custom pattern and check in <strong>Outputs</strong> that it is masked.</label>
<label><input type="checkbox" data-ag="t13-b"> Switch the pipeline to strict mode and read the refusal message.</label>
<label><input type="checkbox" data-ag="t13-c"> Set a tool to <strong>Approval</strong>, run, and answer the request in <strong>Approvals</strong>.</label>
<label><input type="checkbox" data-ag="t13-d"> Open the guardrails <strong>Audit log</strong> and export it as CSV.</label>

<details><summary>Strict mode blocks nothing</summary>

Strict mode does nothing on its own: at least one masking (secrets, personal data) or one pattern must be active at the same level.
</details>
</div>

<div class="ag-done" data-tuto="t13"></div>

Next: [14. Fix a bug from end to end](14-corriger-un-bug.md).
