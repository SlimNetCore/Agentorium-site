# 5. Multiple skills: reusable know-how {#5-plusieurs-skills--des-compétences-réutilisables}

**Goal**: write *skills*, attach them to several agents, and combine several skills on the same agent. **Duration**: 15 minutes. **Level**: intermediate.

A **skill** is a know-how sheet ("how to write meeting minutes", "the security review checklist"). Instead of copying the same instructions into the prompts of ten agents, you write them **once** and attach them wherever you want. Editing the skill updates all the agents that use it.

> **Prompt or skill?** The *prompt* says **who** the agent **is**. A *skill* says **how to do** one precise thing, and can move from agent to agent.

## Step 1: write a first skill {#étape-1--écrire-un-premier-skill}

1. In the Studio, open the **Skills** tab, then **New**.
2. Fill in:
   - **Name**: `style_maison`
   - **Description**: *"Apply to any text intended for our customers."* The description tells the agent **when** to use the skill: be precise.
   - **Instructions**:
     ```markdown
     # House style
     ## Steps
     1. Write sentences of 20 words at most.
     2. Address the reader politely.
     3. Never use jargon without explaining it.
     ## Answer format
     A title, then short paragraphs.
     ```
3. **Save**.

The name and the description form the skill's **header**, which is required: the editor places it at the top of the file and offers to add it if it is missing.

<div class="ag-fig">

![The skill editor](../images/skill-editeur.png)

*On the left, the list of skills; in the center, the editor (with sections ready to insert); on the right, the checks, the agents that use it and a preview of what the agent reads.*
</div>

The editor helps you: it flags a vague description, a missing title or an unknown tool, and the **Agents that use it** panel shows who depends on it.

## Step 2: attach several skills to an agent {#étape-2--attacher-plusieurs-skills-à-un-agent}

In the agent's card, **Capabilities (skills)** section, choose one or more skills. The agent receives them **all**, and applies each one only when the situation calls for it. As long as they fit within 16,000 characters in total, they are written in full in its instructions; beyond that, it only receives the name and the description, and reads the rest when needed.

Example: the **Customer writer** agent carries three skills.

| Skill | Role |
|---|---|
| `style_maison` | Tone and sentence length |
| `mentions_legales` | Mandatory sentence at the bottom of the message |
| `checklist_relecture` | Check spelling and figures before answering |

The agent blends these three kinds of know-how without its prompt getting longer.

## Step 3: the same skill for several agents {#étape-3--un-même-skill-pour-plusieurs-agents}

Attach `style_maison` to the **Community manager** agent too: both now write in the same style. In the list of skills, the checkbox on the left lets you select several skills to export or delete them in one go.

## "Learned" skills {#skills--appris-}

After successful runs, the platform can **suggest** a skill on its own initiative (for example a method that worked well to fix a recurring error). It stays **waiting**: you approve or reject it from **Approvals** or from the *Skills* tab ("To approve").

<div class="ag-fig">

![Learned skills to approve](../images/dashboard.png)

*On the Dashboard: a learned skill is waiting for your go-ahead.*
</div>

## Limit the tools of a skill {#limiter-les-outils-dun-skill}

A skill can also **restrict the agent's tools** while the agent applies it: "Allowed tools" in the editor. This is useful for a code review that must only be able to *read*. Note: as soon as one of the agent's skills declares allowed tools, the agent is limited to the combined tools of its skills. Without any restriction, it keeps all its tools.

## Practice: the Writer with three skills {#mise-en-pratique--le-rédacteur-à-trois-skills}

1. Create the three skills of the table above (a few lines each are enough).
2. Create the **Customer writer** agent and attach the three skills.
3. Run it with: *"Write a message to announce a 2-hour outage tomorrow at 9 a.m."*
4. Open **Preview and try** on its prompt: the *Skills* section of the *Final prompt* shows the weight of each one.

<div class="ag-box exo">

#### Exercise {#exercice}

<label><input type="checkbox" data-ag="t5-a"> Create a skill and attach it to <strong>two</strong> different agents.</label>
<label><input type="checkbox" data-ag="t5-b"> Attach <strong>three</strong> skills to the same agent and check their effect on the answer.</label>
<label><input type="checkbox" data-ag="t5-c"> Edit a skill (change the maximum sentence length): do both agents follow?</label>
<label><input type="checkbox" data-ag="t5-d"> Export a skill (<strong>Export</strong> button) to share it with a colleague.</label>

<details><summary>How many skills can be attached?</summary>

As many as needed, but each one uses up tokens in the context. Keep skills **short and focused** (one capability = one skill) rather than one catch-all skill. When an agent's skills become too long, the Studio's **Advice** button suggests a short version.
</details>
</div>

<div class="ag-done" data-tuto="t5"></div>

Next: [6. Writing with a review loop](06-revue.md). More details: [Skills, knowledge and connectors](../skills-knowledge.md).
