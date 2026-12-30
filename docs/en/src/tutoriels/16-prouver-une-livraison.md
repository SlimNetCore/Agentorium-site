# 16. Prove what an agent delivered {#16-prouver-ce-quun-agent-a-livré}

**Goal**: get from an agent a report it really wrote, with figures that come from a tool, and keep proof of the run. **Duration**: 20 minutes. **Level**: intermediate.

Three features work together: the **delivery contract**, **proven figures** and the **proof record**. In all three cases, the program does the checking, never a model. The details are in [Trust](../confiance.md).

## The case {#le-cas}

An **Analyst** agent receives a sales file and must write `rapports/synthese.md`: the total, the average and the three best rows. Without checks, it can answer "done" without having written the file, or give a total worked out in its head.

> Use a small **fictitious** file in CSV format: about twenty rows with a product, a date and an amount.

## Step 1: the agent and its folder {#étape-1--lagent-et-son-dossier}

1. In the **Studio**, create a pipeline and an **Analyst** agent: *"You read the attached file. You compute the total and the average of the amounts with a tool. You write the result in rapports/synthese.md. You never calculate in your head."*
2. Give it a **working folder**, as in [tutorial 3](03-connexions.md).

## Step 2: the delivery contract {#étape-2--le-contrat-de-livraison}

1. Open the agent, **Behavior** section, then **Delivery contract**.
2. Click **Add an item** and keep the kind **A file**.
3. **Expected file, in its working folder**: `rapports/synthese.md`.
4. **Minimum lines**: `8`. **Must contain**: `Total`.
5. **Save the contract**. The note "Active contract (1 item)" appears.

An item of the **Its answer** kind checks instead the length of the answer and a text it must contain.

## Step 3: proven figures {#étape-3--les-chiffres-prouvés}

In the same section, turn on **Proven figures**. If the agent's answer contains a figure that the platform cannot find in any tool result, it sends the answer back to the agent with the list: the agent must get the figure from a tool, or remove it.

## Step 4: run {#étape-4--lancer}

1. **Run**. In **Attached files**, add your sales file. Input: `Summarize the sales.`
2. **Run**.

If the agent stops without having written the file, the run's thread shows it being sent back to work, with what is missing. There are two send-backs at most; after that the agent fails, and the reason is written in the monitoring view.

## Step 5: read the proof {#étape-5--lire-les-preuves}

1. **Agent monitoring**, open the finished run.
2. **Figures** button: each figure in the answer is "proven", with the tool it comes from, or "unproven". The button turns orange if any remain.
3. **Proof** button: the record of this run. It says who started it, which models and tools were used, what left the machine and which approvals were given. Download it.

## Step 6: check the ledger {#étape-6--vérifier-le-registre}

This step requires an administrator account.

**Connectors & Settings** → **Trust** group → **Proof record** → **Verify the whole ledger**. The platform rereads the whole chain of seals: a modified or removed line would show.

## What you learned {#ce-que-vous-avez-appris}

- The **contract** says what must be delivered; the platform itself looks at the working folder.
- A figure is **proven** when it comes from a tool, from the request or from the instructions, never because the agent wrote it.
- The **proof record** keeps no content: only facts and fingerprints, sealed.

<div class="ag-box astuce">

#### Limits to know {#les-limites-à-connaître}

- The check says that a figure **appears** in a source, not that it is attributed to the right subject.
- A figure calculated in the agent's head stays "unproven", even if it is correct.
- Only files **written during the run** count: an old file left in the folder does not fulfill the contract.
- Each send-back costs money: if the run's budget is reached, none is started.
</div>

<div class="ag-box exo">

#### Exercise {#exercice}

<label><input type="checkbox" data-ag="t16-a"> Remove "You never calculate in your head" from the instruction, run again, and look at the <strong>Figures</strong> button.</label>
<label><input type="checkbox" data-ag="t16-b"> Add an <strong>Its answer</strong> item that must contain the word "Summary".</label>
<label><input type="checkbox" data-ag="t16-c"> Ask for a file that will not exist (<code>rapports/annexe.pdf</code>) and read the reason for the failure in the monitoring view.</label>
<label><input type="checkbox" data-ag="t16-d"> Download the proof records of two runs and compare them.</label>

<details><summary>All my figures are "unproven"</summary>

The agent probably calculated in its head, or copied a figure that it had itself written in a file. Ask it, in its instruction, to do every calculation with a tool. Small counts ("3 steps") are not checked, up to 10 by default.
</details>
</div>

<div class="ag-done" data-tuto="t16"></div>

Next: [17. A fictitious test dataset, then an explained prediction](17-table-fictive-et-prediction.md).
