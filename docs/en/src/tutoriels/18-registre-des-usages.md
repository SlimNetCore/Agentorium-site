# 18. Keep the register of uses {#18-tenir-le-registre-des-usages}

**Goal**: fill in the entry of a pipeline in the register of uses, get its record, and decide which approval requests can be lifted. **Duration**: 15 minutes. **Level**: administrator.

The European AI Act requires you to know what each system is used for and which risk level it falls into. The platform keeps this register: **one use = one pipeline**. The details are in [Trust](../confiance.md#registre-des-usages) and [Compliance](../conformite.md).

## The case {#le-cas}

The pipeline from [tutorial 17](17-table-fictive-et-prediction.md) helps sort requests. Before putting it into service, you want to know where it falls, and what you still have to do.

## Step 1: describe the use {#étape-1--décrire-lusage}

1. **Connectors & Settings** → **Trust** group → **Register of uses**.
2. Choose the pipeline.
3. Describe the use: what it is for, who is affected by its results, who is accountable for it, and whether it is handed over to other organizations (exported application, API).

## Step 2: the questionnaire {#étape-2--le-questionnaire}

Answer yes or no. Each question reflects a provision of the regulation, quoted next to it: prohibited practices, high-risk areas, transparency obligations.

Save. The platform shows an **indicative level**: prohibited practice, high risk, limited risk or minimal risk. It follows from your answers through rules written in the program; no model is involved.

## Step 3: what remains to be done {#étape-3--ce-quil-reste-à-faire}

Under the level, the **What the regulation requires, and where you stand** block separates two things:

- what the platform **found itself** in your settings: the AI notice, the approval requests, the models used, the sealed ledger;
- what remains **your responsibility**.

## Step 4: the record {#étape-4--le-dossier}

**Download the record** or **Print the dossier**: a document to add to your compliance file.

If the pipeline changes after your answers, the entry goes to "to be reviewed".

## Step 5: earned autonomy {#étape-5--lautonomie-qui-se-gagne}

A tool that requires approval interrupts the run at every use. When the answer is always "yes", the request ends up being approved without being read.

1. **Connectors & Settings** → **Trust** group → **Earned autonomy**.
2. Read the list of tracked tools: for each one, the number of approvals given **in a row by a person**.
3. Once the threshold is reached (40 by default), the platform **suggests** lifting the request. You decide: **Lift the approval**, or not.
4. In **Tools whose approval is never lifted**, list those that must always be confirmed.

A refusal resets the count to zero. If a run in which the tool went through without a request is judged "not useful", the approval request comes back.

## What you learned {#ce-que-vous-avez-appris}

- The register is filled in **by a person**; the Assistant can neither fill it in nor change it.
- The risk level comes from written rules, not from a model.
- The platform never lifts an approval on its own: it suggests, an administrator decides.

<div class="ag-box astuce">

#### Limits to know {#les-limites-à-connaître}

- The level is **indicative**: the platform does not verify your answers, and the record **is not legal advice**.
- The record does not give the dates on which the regulation starts to apply: check them with an official source.
- An approval given by an automatic rule does not count: only those given by a person do.
</div>

<div class="ag-box exo">

#### Exercise {#exercice}

<label><input type="checkbox" data-ag="t18-a"> Fill in the entry of a pipeline and download its record.</label>
<label><input type="checkbox" data-ag="t18-b"> Change an answer in the questionnaire and watch the indicative level change.</label>
<label><input type="checkbox" data-ag="t18-c"> Edit the pipeline, then check that its entry goes to "to be reviewed".</label>
<label><input type="checkbox" data-ag="t18-d"> Add a tool to the list of those whose approval is never lifted.</label>

<details><summary>I cannot edit the questionnaire</summary>

The questionnaire is filled in with the right to edit the pipeline. With a read-only account, the entry is displayed but cannot be changed.
</details>
</div>

<div class="ag-done" data-tuto="t18"></div>

You have completed the learning path. To install the platform at a customer's site: [Install and administer](../choisir-installation.md).
