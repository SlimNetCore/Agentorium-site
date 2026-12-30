# 9. Build with the Assistant {#9-construire-avec-lassistant}

**Goal**: get a complete pipeline by describing it, without drawing anything. **Duration**: 5 minutes.

## Steps {#étapes}

<div class="ag-fig">

![The Assistant and its starter templates](../images/assistant.png)

*No idea? Click a starter template: it fills the input box, and you adapt it before sending.*
</div>

1. Open **Assistant**. Choose a provider and a model that are reliable at using tools.
2. Send:

   > Create a "Tech watch" pipeline: a Collector that searches the web for news on the given subject, an Analyst that keeps the 5 most important items, a Writer that writes a newsletter in English, and a Reviewer that sends its comments back to the Writer until it answers APPROVED (4 rounds max).

3. Watch the activity: *Reading what exists → Creating an agent (×4) → Creating the pipeline → Linking the agents → Checking → Layout*.
4. The Studio opens on "Tech watch": reread the prompts, adjust the models, run it.

## Refine through conversation {#affiner-par-la-conversation}

> Add a "Translator" agent at the end that also produces the French version.

> Replace the Writer → Reviewer link with a loop that stops on `PUBLISHABLE`.

## Ask questions {#poser-des-questions}

The Assistant also answers like a development assistant:

> What do my current pipelines contain?

> Read the `README.md` file of the workspace and tell me how to run the tests.

## Tips {#conseils}

- Be **precise about the links** (who reviews whom, when to stop): this is what makes the structure good.
- For open-ended work, ask for a pipeline in **harness mode**.
- Always check the result in the Studio before an expensive run.
- You can **attach files** (paperclip, or drag and drop): a requirements document, a screenshot.
- The Assistant can also **run** a pipeline and **repair** a failed run; it always asks for your approval before running.

<div class="ag-box exo">

#### Exercise {#exercice}

<label><input type="checkbox" data-ag="t9-a"> Ask the Assistant to build the pipeline of tutorial 2 (Analyst → Writer) in a single sentence.</label>
<label><input type="checkbox" data-ag="t9-b"> Choose the **Plan only** mode to see what it would propose without creating anything.</label>
</div>

<div class="ag-done" data-tuto="t9"></div>

Next: [10. A complete team](10-equipe-complexe.md).
