# 7. Loop until a condition {#7-boucler-jusquà-une-condition}

**Goal**: a developer writes code, a tester checks it, and they start again **until the tests pass**. **Duration**: 15 minutes.

## Why not a *review*? {#pourquoi-pas-une-revue-}

Here the criterion is a **fact** (the tests pass), not an opinion. You want a custom exit keyword, and if it keeps failing you would rather keep the best attempt than make everything fail: that is the **Loop until a condition** relation.

## Agents {#agents}

**Developer**:

```text
You write a Python function matching the request, with its pytest tests, in a single code block.
If you receive the result of a test run, fix the code accordingly and return the complete code.
```

**Tester** (with the file tools and the `shell_run` command tool; the `pytest` program must be listed in **Connectors & Settings → Agents → Programs and Docker**):

```text
You receive code and its tests. Write them into the workspace, run pytest.
If all the tests pass, answer exactly: TESTS OK
Otherwise, return the useful error output (no more than 40 lines).
```

## Link {#lien}

**Developer → Tester**, type **Loop until a condition**, *Max. iterations* `5`, *Stop condition* `TESTS OK`.

## How it goes {#déroulé}

```text
Dev  → code v1
Test → 2 tests fail (error…)
Dev  → code v2 (fixed with the feedback)
Test → TESTS OK        ← stop
```

If the limit of 5 is reached without `TESTS OK`, the pipeline **continues with the last code** (without failing); then add an agent that reports the incomplete result, or a human *Approval*.

## Variation: writing loop {#variante--boucle-de-rédaction}

The same pattern works for "translator ↔ glossary checker" (stop: `GLOSSARY OK`), "SQL generator ↔ execution on a test database" (stop: `QUERY OK`), and so on.

<div class="ag-box exo">

#### Exercise {#exercice}

<label><input type="checkbox" data-ag="t7-a"> Build a "JSON writer ↔ Checker" loop with the stop condition `VALID JSON`.</label>
<label><input type="checkbox" data-ag="t7-b"> Compare with a **Review**: what is the difference when the round limit is exceeded?</label>
</div>

<div class="ag-done" data-tuto="t7"></div>

Next: [8. A dialogue between two agents](08-dialogue.md).
