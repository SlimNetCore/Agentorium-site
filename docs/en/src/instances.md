# Instances {#les-instances}

An **instance** is a variation of a pipeline: the same agents and the same links, but its own settings, its own folder and its own memory. This page explains when to create one, what an instance has of its own, and how to run them side by side.

## What they are for {#à-quoi-ça-sert}

The same pipeline often serves several targets: one project per client, one repository per team, a test environment and a production one. Rather than copying the pipeline (and then fixing each copy), you create one instance per target. An improvement to the pipeline benefits all of them.

## What is shared, what is specific {#ce-qui-est-commun-ce-qui-est-propre}

| Shared by all instances | Specific to each instance |
|---|---|
| the agents and their instructions | the working folder (its "space") |
| the links | the memory |
| the definition of the parameters | the run values |
| | models, temperature, iterations |
| | tools, connections, skills |
| | guardrails |
| | trigger and execution mode |
| | evaluation set, history, access |

On an agent's sheet, two boxes remind you of this: "Specific to instance "X"" and "Shared by all instances".

An instance also reads the pipeline's **Shared memory**. In an instance's memory, **Make shared** shares a note with all of them.

## Create and manage instances {#créer-et-gérer-les-instances}

1. In the Studio, **Instances** button (in the **Actions** panel), then **Manage**.
2. In the "Instances — …" window, click **Add an instance**.
3. Give it a **name** and a **space** (the name of its folder), then **Save**.

| Rule | |
|---|---|
| Number | 200 instances at most per pipeline |
| Name and space | 60 characters at most, unique within the pipeline |
| Space | a plain folder name, without a leading dot; a few names are reserved (`runs`, `exports`, `entrees`…) |

- **Rename**: change the name in the same window.
- **Changing the space** moves no files: the instance will work in the new folder, and the old one stays where it is.
- **Remove** an instance erases its memory, its access rights, its evaluation set and the state of its trigger. Its folder and past runs remain. This is refused while one of its runs is running or pending.
- There is no button to **duplicate** a single instance. Duplicating the pipeline copies its instances, with spaces suffixed "-copie".

## The instance bar {#la-barre-des-instances}

<div class="ag-fig">

![The instance bar](images/instances.png)

*The instance bar, below the pipeline name.*
</div>


It appears at the top of the Studio as soon as the pipeline has instances.

- A counter: "3 instances · 2 running".
- The **General** tab: the pipeline without an instance, and its runs.
- One tab per instance. All are shown; when they do not fit, **two arrows** scroll the bar left and right.
- From seven instances on, the **All instances (n)** button opens a searchable list, with running ones first.
- The lightning bolt ⚡ marks the instance that receives automatic runs.
- When the tab shown is idle and another instance is working, a reminder "Running in "X" — View" takes you there.

The last tab chosen is remembered for each pipeline.

> **The Studio buttons act on the tab shown.** Guardrails, Memory, Trigger, Mode, Access, Run: with an instance tab, they configure or run that instance; with "General", the pipeline.

## Configure an instance {#régler-une-instance}

Show its tab, then use the same buttons as for the pipeline.

**Guardrails.** An instance can have its own. They **replace** the pipeline's for its runs: an instance can therefore be stricter, or less strict. "Revert to those of the pipeline" removes them. The general guardrails and the workspace policy always apply. See [Security and privacy](securite.md).

**Agents.** On an agent's sheet, the "Specific to the instance" box changes its model, tools, connections or skills for this instance only.

**Access** (team workspace, administrators). An instance can be restricted to certain groups or members, like a pipeline.

An instance's settings also apply to its sub-agents, to the orchestrator and to its automatic runs.

## Run an instance {#lancer-une-instance}

| Way | How |
|---|---|
| By hand | show its tab, then **Run** |
| By trigger | either check "Receives automatic runs (trigger)" on one instance (one at most), or give the instance its own trigger |
| Through the server API | `instance` field: its ID or its name |
| In an exported application | `instance` field: its ID only |

With no instance specified, the "General" pipeline runs. See [Run a pipeline](lancer.md).

## Several instances at the same time {#plusieurs-instances-en-même-temps}

Two instances can run at the same time; each one takes a slot among the parallel runs.

- **On disk**, they are separate: each has its own folder.
- **On screen**, each tab shows its current run, or else the latest one. The canvas, the orchestrator and the consoles follow the tab shown; you find your consoles again when you return to the tab.

> **Two runs of the same instance share the same folder.** Nothing stops them from writing to the same files. If an instance has to handle several requests at once, create several instances, or let the runs follow one another.

## An instance's files {#les-fichiers-dune-instance}

Automatic cleanup **never** touches instance spaces: their files stay from one run to the next, which is the point (a cloned repository, an ongoing project). Keep an eye on their size in **Disk space** and clean them up by hand if needed.

## Making good use of them {#bien-sen-servir}

- One instance per **lasting target** (client, repository, environment), not per request.
- Put in the pipeline what applies to everyone, and in the instance what changes: the folder, the connections, the run values.
- Give spaces short, meaningful names: they are folder names.
