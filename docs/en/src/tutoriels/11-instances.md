# 11. One pipeline, several instances {#11-un-pipeline-plusieurs-instances}

**Goal**: use the same pipeline for two projects, each with its own folder and settings, without copying it. **Duration**: 15 minutes. **Level**: intermediate.

An **instance** is a variant of a pipeline: same agents, same links, but its own folder, memory and settings. Improving the pipeline benefits all its instances. The details are in [Instances](../instances.md).

## The case {#le-cas}

You have a "Writing" pipeline (the Writer and the Reviewer from [tutorial 6](06-revue.md)). It must serve two customers, **Alpha** and **Beta**, who have neither the same tone nor the same folders.

## Step 1: create the instances {#étape-1--créer-les-instances}

1. In the Studio, open the "Writing" pipeline.
2. Click **Instances** (in the **Actions** panel): the window opens with a first row. Later, once the instance bar exists, its **Manage** button reopens this window.
3. First row: name `Alpha`, space `alpha`.
4. **Add an instance**: name `Beta`, space `beta`.
5. **Save**.

<div class="ag-fig">

![The instance bar](../images/instances.png)

*The instance bar, under the pipeline name: "General", then one tab per instance, and "Manage" on the right. When there are too many, two arrows scroll it.*
</div>

The **space** is the name of the instance's folder, inside the working folder: choose a short name, without spaces or accents.

## Step 2: give each instance its memory {#étape-2--donner-à-chaque-instance-sa-mémoire}

1. Click the **Alpha** tab.
2. Open the pipeline memory and add: `Customer Alpha: informal address, direct tone, short sentences.`
3. Click the **Beta** tab, and add: `Customer Beta: formal address, institutional tone.`

The Studio buttons act on **the tab shown**. On "General", you set up the common pipeline.

## Step 3: change a setting for a single instance {#étape-3--changer-un-réglage-pour-une-seule-instance}

1. On the **Beta** tab, click the Writer.
2. In the "Specific to instance "Beta"" frame, choose another model.
3. Save.

Alpha's Writer keeps the pipeline's model. The "Shared by all instances" frame, on the other hand, changes the agent for everyone.

## Step 4: run {#étape-4--lancer}

1. **Alpha** tab → **Run**. The window title confirms it: "Run "Writing" — instance Alpha".
2. Input: `Announcement of a new weekend support offer.` → **Run**.
3. **Beta** tab → **Run**, same input.

The two runs execute at the same time. Each tab shows its own; the bar's counter says "2 instances · 2 running".

## What you learned {#ce-que-vous-avez-appris}

- One instance per **lasting target**: customer, repository, environment.
- The agents and links are shared; the folder, memory and settings are separate.
- Two instances are kept apart on disk and on screen.

<div class="ag-box astuce">

#### Good to know {#à-savoir}

- Two runs of the **same** instance share its folder: avoid running them together if they write the same files.
- Automatic cleanup never touches the folders of instances.
- An instance can have its own guardrails: they **replace** those of the pipeline.
</div>

<div class="ag-box exo">

#### Exercise {#exercice}

<label><input type="checkbox" data-ag="t11-a"> Create two instances of one of your pipelines and give each a different memory note.</label>
<label><input type="checkbox" data-ag="t11-b"> Run both at the same time and switch from one tab to the other.</label>
<label><input type="checkbox" data-ag="t11-c"> Open the working folder on your disk and find the two spaces.</label>
<label><input type="checkbox" data-ag="t11-d"> Give one instance its own scheduled <strong>trigger</strong>.</label>

<details><summary>Can I duplicate an instance?</summary>

Not directly. Add a new one and set it up, or duplicate the whole pipeline: its instances are copied, with spaces suffixed "-copie".
</details>
</div>

<div class="ag-done" data-tuto="t11"></div>

Next: [12. Split the work with sub-agents](12-sous-agents.md).
