# 1. A first agent {#1-un-premier-agent}

**Goal**: create a pipeline with **a single agent** that summarizes a text. **Duration**: 5 minutes. **Level**: beginner.

An *agent* is an AI assistant that you give a role and instructions. A *pipeline* is the team of agents that handles a task. The smallest possible pipeline has only one agent: it is ideal for understanding the basics.

## Discover the Studio {#découvrir-le-studio}

The **Studio** is the design screen. In the center is the canvas where you draw the team; on the right, the **Inspector** shows the selected item.

> **Where the buttons are.** The creation buttons are on the canvas, the others in the **Actions** panel.

<div class="ag-fig">

![The Studio with a pipeline of four agents](../images/studio.png)

*The Studio. You create the agents there, you link them, then you click "Run".*
</div>

## Steps {#étapes}

<div class="ag-fig">

![The Actions panel of the Studio](../images/studio-actions.png)

*The "Actions" panel: Build, Pipeline, Share.*
</div>


1. Open the **Studio** and create a pipeline named `Summarizer` (**Pipeline** button, at the top left of the canvas).
2. Click **Agent**, next to it. The agent appears on the canvas and its card opens on the right. Fill in:
   - **Name**: `Summarizer`
   - **Role**: `Text summarization`
   - **System prompt** (the agent's instructions):
     ```text
     You summarize the text provided in 5 bullet points at most, in English, without making anything up.
     If the text is too short to be summarized, say so.
     ```
   - **Provider / model**: for example `Ollama` / `qwen2.5-coder` (free, local) or `Gemini` / a Flash model.
3. Click **Save**, at the bottom of the card.
4. Click **Run**, give the task a title and paste an article as input, then **Run**.
5. Watch the run on the canvas (a single node), then open **Agent monitoring**: the **Result** tab of the run shows the output.

<div class="ag-fig">

![The agent editor](../images/agent-editeur.png)

*An agent's card: identity, model, capabilities, connections, tools and behavior. Only the name, the role and the prompt are required.*
</div>

<div class="ag-fig">

![The Run window](../images/studio-lancer.png)

*The run window: a title, the input to process, files to attach and, if you like, the "step by step" mode.*
</div>

## What you learned {#ce-que-vous-avez-appris}

- A pipeline can contain just one agent.
- The **system prompt** is the heart of an agent: it says who the agent is and how to answer.
- The **preliminary checks** of the "Run" window warn you if the model or the key is missing.
- Every run is recorded with its cost and its steps.

<div class="ag-box exo">

#### Exercise {#exercice}

<label><input type="checkbox" data-ag="t1-a"> Change the prompt to get a summary in **3 sentences** instead of 5 bullet points, then run it again.</label>
<label><input type="checkbox" data-ag="t1-b"> Use **Preview and try** (in the editor) to test the prompt without running the whole pipeline.</label>
<label><input type="checkbox" data-ag="t1-c"> Click **Test** in the agent's card: the test bench runs the same instruction on two models, side by side.</label>

<details><summary>A hint</summary>

The **Preview and try** button is to the right of the "System prompt" title. It also shows what the model actually receives.
</details>
</div>

<div class="ag-done" data-tuto="t1"></div>

Next: [2. A chain of agents](02-chaine.md).
