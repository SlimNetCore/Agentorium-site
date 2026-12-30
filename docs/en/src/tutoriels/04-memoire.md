# 4. Memory: remembering from one run to the next {#4-la-mémoire--retenir-dune-exécution-à-lautre}

**Goal**: make an agent remember lasting facts ("memory notes"), then share facts among all the agents of a pipeline. **Duration**: 10 minutes. **Level**: intermediate.

Without memory, every run starts from scratch. With memory, an agent **remembers** what it has learned: your team's conventions, a pitfall it ran into, a preference. You no longer need to repeat it.

## Two memories {#deux-mémoires}

| Memory | Who reads it? | Where to manage it? |
|---|---|---|
| **Agent's memory** | This agent only | Agent's card, *Memory* section |
| **Pipeline's shared memory** | All the agents of the pipeline | **Shared memory** button of the Studio |

In both cases, the **40 most recent notes** are recalled to the agent at the start of each run.

## An agent's memory {#la-mémoire-dun-agent}

<div class="ag-fig">

![An agent's memory](../images/agent-memoire.png)

*Each note is a short sentence you can edit. The trash can makes the agent forget it.*
</div>

There are two ways to add notes:

1. **Yourself**: write a fact in "Add a fact to remember…" then **Add**.
2. **The agent itself**: when it learns a lasting fact during a run, it records it with its `remember` tool. The note appears in the panel without reloading the page.

> **Good note**: *"Tickets of the PAY project always have priority."* — one fact, short, true for a long time.
> **Bad note**: *"It is raining today"* (short-lived) or *"Here is the whole contract…"* (too long: use a [knowledge base](03-connexions.md) instead).

## The pipeline's shared memory {#la-mémoire-partagée-du-pipeline}

The **Shared memory** button of the Studio (**Actions** panel) opens the notes common to *all* the agents of the pipeline. An agent writes one with the `share_memory` tool. Each note shows **who** wrote it and **when**. When the pipeline has [instances](../instances.md), each instance also has its own memory, and reads the shared memory.

<div class="ag-fig">

![The shared memory of a pipeline](../images/memoire-pipeline.png)

*Here, three notes: one written by you, two by agents during a run. You can filter, correct or erase everything.*
</div>

> **Warning** — A wrong note would be repeated in **every** run. Reread the memory from time to time and correct what is wrong. Memory is not included in the shared exports of a team workspace: everyone keeps their own.

## Practice {#mise-en-pratique}

1. Take the **Summarizer** agent from tutorial 1.
2. In its memory, add: `Our readers are middle school students: short sentences, no jargon.`
3. Run it on a technical text: the summary follows the instruction, without you having changed the prompt.
4. Remove the note and run again: compare.

## Memory, skill or knowledge? {#mémoire-skill-ou-connaissance-}

| I want… | I use… |
|---|---|
| A short fact that the agent must always know | **Memory** |
| A method ("how to do X"), reusable by several agents | **Skill** ([tutorial 5](05-skills.md)) |
| A whole reference document to look things up in | **Knowledge base** ([tutorial 3](03-connexions.md)) |

<div class="ag-box exo">

#### Exercise {#exercice}

<label><input type="checkbox" data-ag="t4-a"> Add a note to an agent's memory and check its effect on the output.</label>
<label><input type="checkbox" data-ag="t4-b"> Open the pipeline's <strong>Shared memory</strong> and add a rule that applies to the whole team (for example "Always answer in English").</label>
<label><input type="checkbox" data-ag="t4-c"> After a run, see whether an agent added a note on its own; correct it if it is inaccurate.</label>

<details><summary>Why doesn't my agent add anything on its own?</summary>

It only records a note if it judges that it has learned a *lasting* fact. To encourage it, add to its prompt: "If you learn a rule or a preference that will apply next time, remember it."
</details>
</div>

<div class="ag-done" data-tuto="t4"></div>

Next: [5. Multiple skills](05-skills.md).
