# 17. A fictitious test dataset, then an explained prediction {#17-un-jeu-dessai-fictif-puis-une-prédiction-expliquée}

**Goal**: create a fictitious table from a real one, then train a model that answers yes or no and explains each answer. **Duration**: 25 minutes. **Level**: intermediate.

Everything happens in **Knowledge & Chat**, left column. Everything is computed **on your computer, by the program**: no AI model writes a single figure, and nothing leaves the machine. The details are in [Tables](../predire.md).

## The case {#le-cas}

A department receives requests. A table keeps track of them: the channel, the category, the amount, the date and the final **status**, "accepted" or "rejected". You want to know, as soon as a request arrives, whether it is likely to be rejected, and why.

You need a CSV file with **at least 200 rows** whose status is known. From Excel: "Save As", CSV format.

## Step 1: the fictitious test dataset {#étape-1--le-jeu-dessai-fictif}

1. Click **Fictitious test dataset**.
2. Choose your file, then **Read the table**.
3. Review the table of columns. The program guessed the nature of each one: identifier, category, number, date, email, person's name, free text. **Correct what is wrong**: a poorly named column that contains personal data must be corrected now.
4. Keep the default settings, then **Generate the test dataset**.
5. Download the file and its report.

The report gives the check of the file against the real table: rows identical to a real row, identifiers and personal values carried over, rare values left out.

> The fictitious file is for **trying things out and showing them**. For a model that will really be used, redo step 3 on the real table.

## Step 2: the question {#étape-2--la-question}

1. Click **Predict and explain**, choose the table, then **Read the table**.
2. **Column to predict**: `status`. **Answer that means "yes"**: `rejected`.
3. Leave out the columns you will not have at the time of predicting, for example a rejection reason or a closing date.
4. Keep the target accuracy: 85% for "yes", 95% for "no".

Identifiers and personal data are never used to predict.

## Step 3: learn and measure {#étape-3--apprendre-et-mesurer}

Click **Learn and measure**. The program sets aside one fifth of the rows, learns from the others, then measures itself on those it has never seen.

Read the report:

- the **share of correct answers**, compared with what you would get by always giving the most frequent answer;
- the model's **three answers**: "yes" likely, "no" very likely, and **"to review"** when it cannot keep the target accuracy. In that last case, a person decides.

If the report says that the model does no better than the average rate, it is not published: it always answers "to review". This happens with too few rows, or when the columns kept say nothing about the status.

## Step 4: try it on a row {#étape-4--essayer-sur-une-ligne}

Enter a request, or take a learned case. The program gives:

- the **probability** and the **verdict**, with its **proof**: how many test rows received this verdict, and the share where it was right;
- the **reasons**, from the strongest to the weakest;
- the **most similar learned cases**, with their answer.

## Step 5: create the pipeline {#étape-5--créer-le-pipeline}

1. Click **Create the pipeline** and choose the language model that will do the writing.
2. The platform creates a pipeline with one agent. It has the `model_predict` tool, and **Proven figures** is checked for it: it computes nothing, it calls the model and writes.
3. Ask it a question in the **chat**, or run the pipeline with a request.

The same agent answers in the [exported application](../application-exportee.md): the model is copied along with it.

## What you learned {#ce-que-vous-avez-appris}

- A **fictitious test dataset** keeps the shape of a table without any of its rows.
- The model only gives a **verdict** where testing has shown that the target accuracy holds; otherwise it says "to review".
- Each prediction comes with its proof, its reasons and similar cases.

<div class="ag-box astuce">

#### Limits to know {#les-limites-à-connaître}

- The model answers a yes-or-no question.
- With few rows, the displayed accuracy is too flattering: go by the **low end** of the margin of error, and train again as soon as you have more rows.
- To show similar cases, the model keeps up to 2,000 learned rows, and they go with it if it is exported. The **Similar cases** switch lets you keep none; on a sensitive knowledge base, it never keeps any.
- A prediction **helps** a person decide; it does not decide for them.
</div>

<div class="ag-box exo">

#### Exercise {#exercice}

<label><input type="checkbox" data-ag="t17-a"> Generate two test datasets with the same seed and check that they are identical.</label>
<label><input type="checkbox" data-ag="t17-b"> Put back a column that is filled in after the decision (a rejection reason) and read what the report says about it.</label>
<label><input type="checkbox" data-ag="t17-c"> Try a row that looks like no other and look at the verdict.</label>
<label><input type="checkbox" data-ag="t17-d"> Turn off <strong>Similar cases</strong>, train again, and compare what a test on one row shows.</label>

<details><summary>The "Create the pipeline" button does not appear</summary>

The model was not published: it does no better than the average rate. Add rows, or keep columns that are related to the answer.
</details>
</div>

<div class="ag-done" data-tuto="t17"></div>

Next: [18. Keep the register of uses](18-registre-des-usages.md).
