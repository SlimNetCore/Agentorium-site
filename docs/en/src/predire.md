# Tables: fictitious test dataset and explained prediction {#tables--jeu-dessai-fictif-et-prédiction-expliquée}

Two paths start from a table (a CSV file, or a knowledge base connected to a table):

- **Fictitious test dataset**: build a table that looks like the real one, with none of its rows, to try things out and demonstrate without exposing real people.
- **Predict and explain**: train a statistical model on the table, measure it, then explain each prediction.

Both are started from **Knowledge & Chat**, left column. Everything is computed **on your computer, by the program**: no AI model writes a figure, and nothing leaves the machine.

## Where the table comes from {#doù-vient-la-table}

| Source | What you need to know |
|---|---|
| **A CSV file** | From Excel: "Save As", CSV format. The file does not leave your computer. 80 MB at most. |
| **A table-type base** | A knowledge base whose source is a table. The table is read **read-only**, 200,000 rows at most; reading requires edit rights and is recorded in the audit log. |

The program guesses the **kind** of each column from its title and values: identifier, category, number, date, email, phone, person name, personal data, free text. You can correct each kind before you continue: this is the time to do it if a badly named column contains personal data.

## Fictitious test dataset {#jeu-dessai-fictif}

**Fictitious test dataset** button.

1. **The real table.** Choose the source, then **Read the table**.
2. **What will be done with each column.** A grid says what becomes of each column. You can change its kind or dismiss it.
3. **The settings**: the number of rows to generate, the smallest group reused (5 at first), what happens to free text (recomposed, replaced with filler text, or empty), and a seed: the same seed gives the same file again.
4. **Generate the test dataset.** The program draws the values, then **checks the file against the real table**.

What becomes of each kind of column:

| Kind | In the fictitious file |
|---|---|
| Identifier | new numbers, different from all those in the table |
| Category | values drawn at random in the same proportions; a value carried by too few rows is not reused |
| Number | same distribution, extreme values clipped |
| Date | dates drawn from the same period |
| Email | made-up addresses at `@example.com` |
| Phone | made-up numbers, in the same format |
| Person name | made-up names, always the same one for the same person |
| Personal data | letters and digits drawn at random, in the same format |
| Free text | sentences recomposed with the common words of the column, with no rare word or proper name |

Simple links between columns are kept (for example: the status follows the category).

**The result**: a CSV file and a report, to download. The report gives the check:

- rows identical to a real row;
- identifiers, personal values, and texts reused from the real table;
- rare values dismissed.

**Through an agent.** The `test_data_create` tool does the same thing on a CSV file in a pipeline's working folder.

**Limitations to know:**

- the file resembles the table column by column and for simple links; a link between three or more columns may be lost;
- the kind of a column is guessed: personal data stored in a badly named column must be corrected by hand **before** generating;
- a very rare category disappears from the file;
- this file is for trying things out and demonstrating, not for training a model or producing official statistics.

## Predict and explain {#prédire-et-expliquer}

**Predict and explain** button. This path answers a yes-or-no question: "will this row be *rejected*?", "is this customer going to *leave*?".

### 1. The table and the question {#1-la-table-et-la-question}

Choose the source, then **Read the table**. Then:

- **Column to predict**: a column that sorts the rows into a few answers;
- **Answer that means "yes"**: the model will estimate the probability of this answer against all the others;
- **the columns to use**: dismiss those you will not have at the time of prediction;
- **the target accuracy** for "yes" (85% at first) and for "no" (95% at first).

Some columns are **never** used to predict: identifiers and personal data (name, email, phone). A date is used only to set aside the most recent rows.

### 2. Learn and measure {#2-apprendre-et-mesurer}

The **Learn and measure** button requires edit rights. The program:

1. sets aside part of the rows (one fifth; the most recent ones if there is a date column);
2. learns from the others;
3. measures itself on the rows set aside, which it has never seen.

The report shows the share of correct answers, compared with the share you would get by always giving the most frequent answer, and the quality of the ranking (AUC).

**Three answers, not two.** The model gives a verdict only where the trial has shown that the target accuracy holds, margin of error included:

- **probable "yes"** above a probability threshold;
- **very probable "no"** below another threshold;
- **"to review"** between the two, or when the row does not look like what was learned: a person decides.

**What a verdict's promise is worth.** The program accepts a 2.5% risk that an open zone does not hold its target accuracy on new rows: that is what "margin of error included" means (95% interval). Measured on December 28, 2026, on simulated tables, 2,000 training runs per size:

- with 1,500 trial rows or more (a table of about 7,500 rows), the "yes" promise was not kept 2.3 to 2.4 times out of 100;
- with 800 trial rows, 3 times out of 100;
- with 400 trial rows (a table of 2,000 rows), the verdict opens only one time in seven, and **one open zone in five does not keep its promise**: the accuracy shown is then too optimistic, by 5 points on average.

So go by the **lower bound** of the margin of error rather than the accuracy shown, especially when the verdict rests on barely more than 100 trial rows, and retrain on more rows as soon as you can.

**The program's safeguards:**

- a column that gives the answer almost on its own (a rejection reason, a closing date) is probably filled in **after** the decision: it is dismissed, and the report says so;
- a model that does no better than "the average rate everywhere" **is not published**: it is kept, but always answers "to review", and no pipeline is created for it;
- at least 200 rows with a known answer are required.

### 3. Try it on one row {#3-essayer-sur-une-ligne}

Enter a row, or take a learned case. The program gives:

- the **probability** and the **verdict**, with its **proof**: the number of trial rows that received this verdict and the share where it was right;
- the **reasons**, from strongest to weakest. The sum of the effects gives exactly the computation;
- the **most similar learned cases**, and their answer.

### 4. Create the pipeline {#4-créer-le-pipeline}

**Create the pipeline** builds a one-agent pipeline, which has the `model_predict` tool and the model attached. You choose the language model that writes. The agent computes nothing: it calls the model and writes; the [Proven figures](confiance.md#chiffres-prouvés) setting is checked for it, so each of its figures must be found in the model's result.

The same agent answers in the **chat** and in the **exported application**: the model is copied with it at export.

In a pipeline, there are two other uses:

- `model_predict` with a CSV **file** from the working folder: the program adds its probability and verdict to each row;
- `model_train`: an agent trains a model on a file from the working folder and writes the report.

### What the model carries with it {#ce-que-le-modèle-emporte}

To show similar cases, the model keeps up to 2,000 learned rows: only the columns used, each cell cut to 200 characters. **These rows follow the model if it is exported.** The **Similar cases** switch lets you keep none; the model then predicts without showing close cases.

When the table comes from a **sensitive knowledge base**, the model never keeps any, whatever this switch says. A model trained **before** its knowledge base was marked sensitive keeps its rows: retrain it, then delete the old one.

### Limitations to know {#limites-à-connaître}

- the model answers a yes-or-no question;
- it adds up the effect of each column: an effect that exists only through the combination of two columns escapes it;
- the verdict thresholds are chosen on the trial rows: on new rows, accuracy may be lower than what is shown, especially with few rows (see "What a verdict's promise is worth");
- without a date column, trial rows are drawn at random: if your data changes over time, the measurement is optimistic. Retrain the model regularly;
- a prediction helps a person decide; it does not decide for them. If the pipeline is used to make decisions about people (employment, credit, benefits), fill in its record in the [Register of uses](confiance.md#registre-des-usages).
