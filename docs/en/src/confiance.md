# Trust: prove what the agents did {#confiance--prouver-ce-que-les-agents-ont-fait}

An agent can be wrong without saying so: make up a figure, announce a file it did not write, act without anyone knowing later who allowed it. This page describes seven features that address this problem. They have one thing in common: **the program does the checking, never an AI model.**

The settings are in **Connectors & Settings**, **Trust** group.

| Feature | What it brings | Who sets it |
|---|---|---|
| Proven figures | each figure in an answer is looked up in the tool results | administrator |
| Proven references | each link, file, identifier or date in an answer is looked up the same way | administrator |
| Answer recall | when a document changes, the answers that relied on it are flagged | administrator |
| Delivery contract | what an agent must have delivered is checked before moving on | whoever edits the pipeline |
| Proof record | a sealed ledger of each run | administrator |
| Earned autonomy | an approval request that is always accepted can be lifted, then restored | administrator |
| Register of uses | a questionnaire and a record per pipeline (European AI Act) | whoever edits the pipeline |

## Proven figures {#chiffres-prouvés}

At the end of a run, the platform rereads the answer and picks out its figures: amounts, percentages, quantities. It looks for each one in what **the model did not write**:

- the results of the run's tools (file read, query, calculation, web page);
- the starting request;
- the agents' instructions.

A figure that is found is "proven", with its source. A figure found nowhere is "unproven".

**What an agent writes does not prove itself.** A figure that the agent wrote first remains "unproven" when it comes back to it unchanged: it rereads the file it just wrote, it searches its folder, it passes the figure to a tool that repeats it, it saves it in a database and then reads it back. However, if it redoes the calculation with a tool or finds the figure in the original source, the figure becomes proven, even after the fact.

**Where to see it.** In **Agent monitoring**, open a finished run: the **Figures** button says how many figures are proven; a click lists each one, with the tool it comes from. When unproven figures remain, the button turns orange and the "Unproven figures" step appears in the run's thread.

**The settings** ("Proven figures" card):

- **Check the figures in answers**: on by default.
- **Small counts ignored up to** (10 by default): "3 steps" or "10 agents" are not numerical claims. A percentage or an amount is always checked.
- **Also check years on their own**: off by default. A full date is not checked here: it belongs to [Proven references](#références-prouvées).
- **Send-backs** and **If unproven figures remain**: see below.

**Send the agent back to work.** In the **Studio**, in an agent's behavior, check **Proven figures**. If its answer contains an unproven figure, the platform hands it back with the list: the agent must find the figure with a tool, or remove it. The number of send-backs (one by default) and what happens next — keep the answer and flag the figures, or make the agent fail — are set in the card.

**Limits to know:**

- the check says that a figure **appears** in a source, not that it is attributed to the right subject;
- a figure written in words ("twelve") is not read;
- when in doubt, the check prefers to flag: a correct figure that the agent had first written into a program and then displayed by running it is "unproven";
- a figure worked out in its head by the model (a sum, an average) is "unproven", even if correct: ask the agent to calculate with a tool;
- chat answers and files written by agents are not reread.

## Proven references {#références-prouvées}

A model makes up a link, a file name, a case number or a date more often than anything else: these words look exact, and nothing sets them apart from a real one. So at the end of a run, the platform picks out of the answer:

- **links** (`https://example.org/method`);
- **email addresses**;
- **file names** (`report.pdf`, `data/sales.csv`);
- **identifiers** (`CMD-2026-17`, `#4521`);
- **full dates** (`12/03/2026`, "12 March 2026", `2026-03-12`).

It looks for each one in the same place as figures: the run's tool results, the starting request, the agents' instructions. The rule is the same: **what an agent writes does not prove itself.**

Three cases are treated as proven without appearing in a result:

- a file, a link or an identifier the agent **gave to a tool that succeeded**: the file it has just written, the page it opened. A failed tool, a search or a command proves nothing;
- the **day of the run**: an agent may date its report today;
- a link written differently (`http` or `https`, with or without `www`, with or without a trailing slash) is the same link, and a date written differently is the same date.

**Where to see it.** In **Agent monitoring**, open a finished run: the **References** button says how many are proven; a click lists each one, with the tool it comes from. The button only appears if the answer contains at least one reference.

**The settings** ("Proven references" card): the check is on by default, and each kind (links, addresses, files, identifiers, dates) can be turned off separately.

**Send the agent back to work.** In the **Studio**, in an agent's behavior, check **Proven references**: a reference that cannot be found is handed back, and the agent must get it from a tool or remove it. The number of send-backs and what happens next are those of the "Proven figures" card.

**Limits to know:**

- the check says that a reference **appears** in a source, not that it points to the right thing: a real link quoted for another subject passes;
- it does not say that a link still works;
- names of people, organisations and places are not checked;
- a date without a year ("12 March") or a month on its own is not read;
- chat answers are not reread; for the chat, see [Answer only with a source](skills-knowledge.md#sans-source).

## Double answer {#double-réponse}

A model that is wrong sounds exactly as sure as when it is right: nothing in a single answer tells you which case you are in. The double answer therefore asks the same question **twice**, and the platform does the comparing.

In the **Studio**, in an agent's behaviour, turn on **Double answer**:

![The Double answer setting of an agent](images/double-reponse.png)

1. the agent answers as usual;
2. the same request is sent a second time: to **another model** of your choice, or to **the same model set differently** (another temperature);
3. the platform compares the **closed values** of the two answers: a yes or a no, a number, a choice from a list. The comparison is an equality, done by the program: no model judges.

If the two answers agree, nothing changes. If they differ on a value, that value is **removed from the output** and its field is named in `doutes`:

```json
{ "urgent": null, "resume": "Screen frozen since Monday.", "doutes": ["urgent"] }
```

`doutes` is always present, and empty when everything matches. A "Rules" step or a condition can therefore send only the doubtful cases to a person and let the others through: this is what makes it possible to handle a large number of messages without rereading them all. With **Stop the step when in doubt**, the step fails instead.

**What it needs.** The agent must have an **output format** or **Proven facts**: without one there is no closed value to compare, and the monitoring says so. Free text is never compared, because two correct wordings differ.

**Where to see it.** In **Agent monitoring**, the agent shows the second answer being requested, then "the two answers agree" or "Doubt", with both values. The **Pipeline optimizer** flags an agent whose answers contradict each other several times in one run.

**What it costs.** Two calls instead of one for this agent, and more cases to look at: those where the two answers differ.

**What to expect.** An order of magnitude, measured on 600 made-up messages to sort by yes or no with a small local model: alone, it was silently wrong 58 times. With a second answer, 27 of those errors were stopped by the disagreement, close to half, and 31 still went through. In exchange, 11% more messages went to a person with a second model, 14% with the same model set differently. These figures depend on the model and the task: measure on your own cases, with a [set of tests](suivi.md#évaluer-un-pipeline).

**Limits to know:**

- two answers that agree can both be wrong: the double answer reduces the errors nobody sees, it does not remove them. Another model is less likely to be wrong in the same place than the same model;
- it is meant for an agent that **reads and answers without tools** (sorting, reading a message, extraction). If the agent used a tool to answer, the second answer is not requested and the monitoring says so: it would not have what the tool returned, and running the tool again would repeat its action;
- if the second answer is missing (outage, budget reached, format not followed), no value is confirmed: all of them go into `doutes`;
- sub-agents and the orchestrator are not concerned;
- it works the same way in an exported application.

## Answer recall {#rappel-des-réponses}

An answer drawn from a document stays in a conversation, an email, a decision. If the document changes afterwards, nothing says so. Agentorium finds the answers that relied on the old passage and tells the person who received them, the way a manufacturer recalls a product.

**Where to see it.** **Knowledge & Chat** → **Answers to review** button, with their number. For each one: the question, the answer given, the document, the old passage and the new one, with changed words highlighted. The conversation says so too, under the answer. Only one notification arrives, even when many answers are affected.

| What is shown | When |
|---|---|
| **Contradicted** | a figure, an amount or a date written in the answer has disappeared from the passage |
| **To re-read** | the passage has changed in another way |
| **Document deleted** | the document is no longer in the base |

A passage that was only moved or laid out differently triggers nothing, and a renamed document is followed.

**What to do.** **Ask again** puts the question back in the input box, without sending it. **Still valid** keeps the answer: it now follows the new passage. **Open the document** shows the original. **Stop following** deletes the copy kept for the recall; deleting the conversation does the same. If the document goes back to its old text, the recall closes on its own.

**What is followed:** the answers of the knowledge chat, those of an exported application's chat, and the final answer of pipeline agents that searched a base. If the answer cites its sources (`[1]`), only those passages count; otherwise, those that share a number or at least four important words with it, twelve at most.

**Who sees what.** Each person sees their own answers. An administrator sees everyone's list in the **Answer recall** card: document, agent and person, never the question or the answer. The text of a sensitive base, or of one stored in PostgreSQL, is not copied: the screen says that the passage has changed without showing it.

**The settings** ("Answer recall" card): on by default, kept for 365 days. When off, nothing is kept or flagged any more.

**Limits to know:**

- the program compares words and figures, it does not understand meaning: a sentence reworded to say the same thing is flagged "To re-read";
- a paragraph **added** next to the passage does not change it: it is not flagged, even if it states an exception;
- only answers given **since** this feature arrived are followed;
- the recall comes when the base is reindexed, not the instant the document changes;
- answers from the Assistant, the public widget and exported pipeline applications are not followed; those of a pipeline started by a trigger have no recipient and appear only in the administrator's list;
- beyond 20,000 answers, the oldest are no longer followed.

## Delivery contract {#contrat-de-livraison}

An agent can answer "done" without having delivered anything. The delivery contract says what it **must have delivered**; the platform checks it itself before moving on to the next agent.

**Studio** → an agent → **Behavior** → **Delivery contract**. Each line is an expected item:

| Item | What is checked |
|---|---|
| A file | its path in the working folder (`rapports/*.pdf`; `*` stands for a run of characters, `**` crosses subfolders), a minimum size, a minimum number of lines (text, CSV) or pages (PDF), a text that must be in it |
| The answer | a minimum length, a text that must be in it |

Only files **written during the run**, in the working folder, count: an old file left there does not fulfill the contract.

If something is missing, the agent is sent back to work with the list of what is missing, twice at most. If the contract is still not fulfilled, the agent fails, and the reason is written in the monitoring. Each send-back costs money: if the run's budget is already reached, none is started.

The contract, the figure check and the output format apply to what **the agent** delivers. Its sub-agents are not subject to them: they hand it a piece of work, and it is the agent that answers for what is delivered.

## Proof record {#dossier-de-preuve}

At the end of each run, the platform writes a line in a **sealed ledger**:

- who started the run, when, and how it ended;
- which models and which tools were used;
- what left the machine (sends to a model, maskings);
- which approvals were requested, and who gave or refused them.

The ledger keeps **no content**: only facts and fingerprints.

**Why "sealed".** Each line carries the fingerprint of the previous one (SHA-256) and the platform's signature (Ed25519). A line that is changed, removed or redone breaks the chain, and it shows. The signing key is kept in the secrets vault; the **public key**, displayed in the card, is enough to verify a record, even without the platform.

**Where to see it.**

- **Agent monitoring** → a finished run → **Proof** button: that run's record, to download.
- **Settings** → **Proof record** (administrator): the latest seals, the public key, and the **Verify the whole ledger** button, which rereads the whole chain.

**Turn off the ledger.** Only an administrator can, and the Assistant cannot. The decision to turn it off or back on is itself sealed, with the name of the person who made it: a period without seals therefore shows in the ledger.

**When a seal is missing or lost:**

- **The secrets vault does not respond**, or the application closes right after a run: nothing is written without a signature. The seal is made later, shortly after the next startup or within the hour.
- **The end of the ledger has disappeared from the database**: the rest of the ledger says so, forever, and verification flags it in red.
- **A backup is restored** from the application, or with a server's `restaurer` command: the seals written since that backup disappear too, but the ledger says why and by whom, from the next startup. Verification shows "Ledger to read", in orange, not an alert. A database file replaced by hand, on the other hand, shows as a loss: note the date and the reason.
- **A line is signed with a key this vault does not know** (database from another installation, recreated vault): "Ledger to read" too.

**Limits to know:**

- the ledger proves that the lines have not changed **since they were written**; it does not prove what happened on a machine that an administrator fully controls;
- each database has its own ledger. If the database is replaced with a new one, or if its seals table and the setting that remembers it are erased together, a new ledger begins: the "since …" date shown by verification is then the only clue. Download a proof record from time to time and keep it elsewhere;
- when several servers share a database and each has its own vault, a restore is explained only on the one that did it: the others flag it as a loss;
- a resumed run has several seals: only the last one is compared with today's content;
- if the signing key is replaced (new installation, restored vault), the old lines appear "signed by another key";
- the audit and outputs logs are purged according to their retention period: the seal remains, but line-by-line comparison is no longer possible.

## Earned autonomy {#autonomie-qui-se-gagne}

A tool that needs approval interrupts the run every time it is used ([Human approval](securite.md#la-validation-humaine)). When the answer is always "yes", the request ends up being approved without being read.

For each tool needing approval in each pipeline, the platform counts **the approvals a person has given in a row**. Once the threshold is reached (40 by default, adjustable from 5 to 1000), it **suggests** lifting the request. It decides nothing: an administrator accepts or not.

**Settings** → **Earned autonomy** (administrator):

- **Suggest lifting an approval that is always given**: on by default. When off, the platform no longer suggests anything; it never lifts an approval on its own;
- **Approvals in a row before a suggestion**: the threshold;
- **Restore the approval after a negative rating**: as soon as a run where the tool went through without asking is rated "not useful" (monitoring thumb), the approval request comes back;
- **Tools whose approval is never lifted** (for example `shell_run`, `email_send`);
- the list of tracked tools, with their count, and the **Lift the approval** and **Restore the approval** buttons.

A refusal resets the count to zero. An approval given by an automatic rule does not count: only a person's approvals count.

## Register of uses {#registre-des-usages}

The European AI Act requires knowing **what** each system **is used for** and what risk level it falls into. The platform keeps this register: **one use = one pipeline**.

**Settings** → **Register of uses**. For each pipeline:

1. **Describe the use**: what it is for, who is affected by its results, who is responsible for it, whether it is handed to other organizations (exported application, API).
2. **Answer the questionnaire**, with yes or no. Each question reflects a provision of the regulation, cited next to it: prohibited practices (article 5), high-risk areas (annex III, article 6), transparency obligations (article 50).
3. The platform displays an **indicative level**: prohibited practice, high risk, limited risk, minimal risk. It follows from the answers through rules written in the program; no model is involved.
4. It lists **what the regulation requires** for this level, and where you stand: what it found itself in your settings (AI notice, approval requests, models used, sealed ledger) and what remains your responsibility.
5. The **Download the record** and **Print the dossier** buttons give a document to attach to your compliance file.

When the pipeline changes after the answers, the entry becomes **to review**.

**What to remember:**

- the questionnaire is filled in **by a person**; the Assistant can neither fill it in nor change it;
- the level is **indicative**: the platform does not verify your answers, and the record **is not legal advice**;
- the record does not give the dates on which the regulation applies: check them with an official source.
