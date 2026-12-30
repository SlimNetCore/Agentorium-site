# The Business menu: rules that decide

A knowledge base gives an agent **data**. The **Métier** (business) menu gives it the **business rules**: who accepts an expense claim, from which amount an approval is needed, which discount applies. The decision comes from a rule engine ([GoRules ZEN](https://gorules.io/)) running on the machine: no AI model takes it.

## Writing a rule set

In **Métier**, choose **Nouveau jeu de règles** (new rule set) and name it ("Expense claims", "Discounts"). A rule set has six tabs.

| Tab | What it is for |
|---|---|
| **Informations** | what the set receives (number, text, yes/no, date, list of values) and the possible decisions |
| **Règles** (rules) | the rule table or graph, with the rules **in plain words** below |
| **Essais** (tests) | cases with the expected decision |
| **Versions** | every save and publication, with its author |
| **Agents** | who applies the set |
| **Décisions** | the log of decisions made |

In the input columns of the table, use the names declared under **Informations**. A decision is written between quotes. Rows are read in order: **the first matching one wins**.

The program restates each row in plain words below the table: that is what the business owner reads. An expression it cannot restate is shown as written and flagged. The table editor comes with the engine and is in English.

## Saying the rules in plain words, or importing them

Three ways, and none publishes for you.

**With the Assistant**, by typing, by voice or with an attached file: "create the expense rules: above €500, the manager approves; without a receipt, rejected". It declares the information, writes the rows, runs tests and shows you everything in plain words. "Raise the threshold to 600" changes only that row. Its changes are drafts, and can be undone like its other actions; it does not publish and does not erase the decision log.

**From a text or a document** (button under the rules tab): paste a text, pick a file, or a document from a knowledge base (a Confluence page, a Jira ticket, a note). The model you choose proposes rules, each with its **quote**. The program checks that the quote reads word for word in the text and carries the rule's numbers, dates and values: otherwise the proposal is marked **not proven**. Nothing enters the table without your action: **Accept**, correct first, or **Reject**. Vague passages ("a large amount") come back as questions. A base marked sensitive is only read with a local model. While proposals are waiting, the set cannot be published.

**By hand**, in the table.

## Measuring before publishing: replaying history

The replay tab applies the rules shown to a CSV file or a "table" knowledge base (read only). Columns named like a piece of information are recognised; correct them if needed, and point to the column of the **actual decision**. The result counts agreements, disagreements, cases to review, contradictions (two rows match and answer differently) and what the draft would change compared with the published version, with examples. Nothing is written, neither to the table nor to the log. The first 5,000 cases are replayed.

## No default decision

The engine answers **"to be reviewed"**, with the reason, when a piece of information is missing or malformed, when no row applies, when a row fails, or when the decision is not in the list. It never chooses for you.

## Testing and publishing

- The **Essais** tab lets you submit a case and keep the important ones with their expected decision.
- **Publishing** requires at least one test, all passing, and is done by an **administrator**. Agents and pipelines only use the published version: editing the draft changes nothing for them.
- **Versions** compares an older version with the draft and can restore it.
- A rule set can be downloaded and imported in JDM format. Nodes that run code ("Function" and custom ones) are refused.
- To move **all** rule sets to another computer, use **Export rules**, then **Import** over there. They arrive as drafts (an administrator may publish right away those that were published), nothing is overwritten, and agents and pipelines are linked again by name, so import your pipelines first. The decision log, the version history and pending proposals do not travel.

## Giving the rules to an agent

In the **Agents** tab (or in the agent's connections, in the Studio), assign the set to an agent or to a whole pipeline team. The agent receives the published rules in plain words and three tools: it **reads** the rules to explain them and **goes through the engine** to decide.

In a chat, a **rules decision** block, written by the program, appears below the answer: version, decision, rows applied and values read. **Only this block counts**: a sentence from the model may misread a rule. No block means the engine decided nothing.

> Anyone chatting with the agent can obtain all the rules, thresholds included. A rule set that must stay confidential is not assigned to an agent: use the pipeline step.

A local model (Ollama) applies the rules if it states it can call tools; otherwise it explains them without deciding.

## Deciding in a pipeline: the "Règles" step

The **Règles** (rules) step calls no model. Choose the published set and say where each piece of information comes from (by default, the field of the same name returned by the previous step). Its output is an object `{"decision", "motif", "ligne", "version", "a_examiner"}` that later steps can test: a condition, a human approval when the case is to be reviewed.

Use it when the decision must be **guaranteed**: a chatting agent may not call the tool, or may misread a value in free text.

### Proven facts {#faits-prouvés}

When an agent reads a message to extract information (category, amount, date…) before the rules, turn on **“Proven facts”** in its settings. Each fact must come with an exact quote of the message:

```json
{"montant": {"valeur": 1200, "citation": "an invoice of 1,200 euros"}}
```

The platform adds the instruction itself. Then **a program, not a model**, checks that the quote can be read in what the agent received and that it carries the numbers and dates of the value. The step output lays the facts flat, with their proofs:

```json
{"montant": 1200, "preuves": {"montant": "an invoice of 1,200 euros"}, "non_prouves": []}
```

- An **unproven** fact is absent and named in `non_prouves`. `null` or “inconnu”: absent, without being a fault.
- A “Règles” step that expects this fact (`{{sortie.montant}}`) takes it as missing information and answers “à examiner”.
- Other steps stay strict: a template quoting an absent fact fails, and nothing is sent.
- With a **structured output**, the schema describes the flat facts (an object and its fields); a required field the message does not state is simply absent. Any other kind of schema is refused together with “Proven facts”.

The proof bears on the quote, the numbers and the dates: it does not guarantee that the agent **understood** the sentence (a category wrongly chosen with a real quote passes). Keep a human approval on what commits you.

## Log, languages and rights

Every real decision is written to the log (tests are not). The **Décisions** tab shows it and exports it as CSV; an administrator may delete old entries, never automatically.

The reasons of a decision follow the language of the screen (the one used when setting up the step, in a pipeline). In an exported application they are in French.

| Who | Can |
|---|---|
| Reader, operator | view rule sets and try them |
| Editor | write the draft and tests, assign, read the log |
| Administrator | publish, restore a version, archive, purge the log |

## Taking the rules along

- An [exported application](application-exportee.md) and a [pipeline exported as an application](application-pipeline.md) take the rule sets they use, at their published version, and apply them the same way.
- A [pipeline package](export-import.md) carries them too. Imported into a platform, a set arrives as a **draft**: an administrator reviews and publishes it. If an identical set is already published there, it is reused; if the name is taken by a different one, the new one is created alongside.
