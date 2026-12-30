# 6. Writing with a review loop {#6-rédaction-avec-relecture-en-boucle}

**Goal**: a writer writes, a reviewer criticizes, the writer corrects, until approval. **Duration**: 10 minutes.

## Agents {#agents}

**Writer** (creative model):

```text
You write a clear, well-structured article on the requested subject.
When you receive comments from a reviewer, you apply them all and return the complete corrected article.
```

**Reviewer** (ideally another model):

```text
You review the article: accuracy, clarity, structure, spelling.
If the article is ready to publish, start your answer with: APPROVED
Otherwise, list precisely the corrections to make (numbered).
```

## Link {#lien}

Draw **Writer → Reviewer**, then in the inspector choose the **Review** type and **Max. iterations = 4**.

## Run {#exécution}

Run it with "The benefits of remote work". On the canvas, the agent at work lights up at each round. In the monitoring view, you see successive rounds: version 1 → comments → version 2 → … → `APPROVED`. The pipeline's output is the **last approved version**.

## Things to watch {#points-dattention}

- If the reviewer never approves, the limit of 4 rounds **makes the step fail**: this is intentional for a *review* (quality is not guaranteed). To keep the last result no matter what, use a **loop** (next tutorial).
- A reviewer that is too strict loops endlessly: ask it to report only **real flaws**.

<div class="ag-box exo">

#### Exercise {#exercice}

<label><input type="checkbox" data-ag="t6-a"> Build the Writer ↔ Reviewer pair and set the limit to **2 rounds**: what happens if the reviewer stays demanding?</label>
<label><input type="checkbox" data-ag="t6-b"> Change the reviewer's criterion ("reject any text of more than 120 words") and watch the corrections.</label>
</div>

<div class="ag-done" data-tuto="t6"></div>

Next: [7. Loop until a condition](07-boucle.md).
