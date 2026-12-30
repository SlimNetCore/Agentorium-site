# 2. Chaining agents {#2-enchaîner-des-agents}

**Goal**: chain two agents (*delegation*), then add a conditional branch, parallel work and the processing of a list. **Duration**: 15 minutes. **Level**: beginner.

A *relation* is an arrow between two agents. Its **type** says how they work together. Here you discover the four "flow" relations ([all the relations](../relations.md)).

## A. Simple delegation: "Analyst → Writer" {#a-délégation-simple---analyste--rédacteur-}

1. Create the **Analyst** agent: *"You extract the key facts from a text, as a numbered list."*
2. Create the **Writer** agent: *"From a list of facts, you write a short, fluent paragraph."*
3. Draw a link **Analyst → Writer**: the default type is *Delegation*.
4. Run it with a text: the Analyst's output becomes the Writer's input.

<div class="ag-fig">

![The inspector of a link](../images/lien-delegation.png)

*Click a link to open its inspector and change its type.*
</div>

> **Tip** — In the Writer's prompt, the `{{sortie}}` variable stands for what the Analyst produced. Type `{{` in the field to see all the variables.

## B. Parallel: several opinions at the same time {#b-parallèle--plusieurs-avis-en-même-temps}

1. Add **Legal**, **Technical** and **Marketing**, three agents that comment on the same proposal.
2. Link a **Framer** agent to each of them with the **Parallel** type.
3. Link all three to a **Synthesis** agent (delegation).

The three agents run **simultaneously**; Synthesis receives the three opinions combined.

## C. Routing by condition {#c-aiguillage-par-condition}

1. A **Triage** agent answers with `URGENT` or `NORMAL` on the first line.
2. Link **Triage → Fast handling** with the condition "If the output contains…" `URGENT`, and **Triage → Standard queue** with "If the output contains…" `NORMAL`.

Only the branch whose condition is true runs.

## D. Process a list with *For each item* {#d-traiter-une-liste-avec-pour-chaque-élément}

1. **Extractor** produces a list (one item per line) of addresses, tickets…
2. A **For each item** link to **Analyzer**: the Analyzer runs **once per item**, in parallel (50 items at most).
3. A link to **Report**: it gathers all the results.

## Remember {#à-retenir}

Flow links cannot form a cycle. To "go back", use the loop relations (next tutorials).

<div class="ag-box exo">

#### Exercise {#exercice}

<label><input type="checkbox" data-ag="t2-a"> Build the **Analyst → Writer** chain (part A) and run it on a news article.</label>
<label><input type="checkbox" data-ag="t2-b"> Add the "advisory committee" (part B): three agents in parallel, then a synthesis.</label>
<label><input type="checkbox" data-ag="t2-c"> Click the **Arrange** button: the agents line up in columns, in order of execution.</label>
<label><input type="checkbox" data-ag="t2-d"> Use the "[Which type of link?](../parcours.md#quel-type-de-lien-choisir-)" page to choose the right link in three situations from your daily work.</label>
</div>

<div class="ag-done" data-tuto="t2"></div>

Next: [3. Give access to your data](03-connexions.md).
