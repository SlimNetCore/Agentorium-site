# 15. Deliver as an application {#15-livrer-en-application}

**Goal**: turn a pipeline into a standalone folder that someone can run without Agentorium, from a web page or through an API. **Duration**: 20 minutes. **Level**: advanced.

The details are in [Export a pipeline as a standalone application](../application-pipeline.md).

## The case {#le-cas}

Your "Writing" pipeline works. A customer wants to use it on their own premises, without installing Agentorium or seeing the Studio.

## Before you export {#avant-dexporter}

In an exported application, **nobody is there to approve**. So check that:

- the pipeline runs from end to end without you; an **Approval** link or a tool set to "Approval" would be approved automatically there;
- what must be forbidden really is, with **Forbidden** in the guardrails;
- the pipeline's **declared inputs** are up to date: they become the fields of the page.

## Step 1: export {#étape-1--exporter}

1. In the Studio, open the pipeline, then **Export** (**Share** group of the Actions panel).
2. Target tool: **Standalone app (server, API, keys)**.
3. Fill in:
   - **Application name**: `Redaction`;
   - **Port**: `8788`;
   - **Folder to create the application in**: an empty folder.
4. Start the export.

<div class="ag-fig">

![The export window](../images/export.png)

*Export as an application: name, port, what goes along.*
</div>

## Step 2: look at the folder {#étape-2--regarder-le-dossier}

| File | Role |
|---|---|
| `agentorium-server.exe` | The engine, without an interface |
| `data/agentforge.db` | The pipeline, its agents, its skills, its knowledge bases |
| `cles.bat` | Hidden entry of the keys |
| `start.bat` | Starts the server and opens the page |
| `docker/docker-compose.yml` | For a Linux server |
| `LISEZMOI.md` | Instructions for whoever receives the folder |

**No key is taken along.** Whoever receives the folder enters their own.

## Step 3: run {#étape-3--lancer}

1. Double-click `cles.bat` and enter the model provider's key: it is not displayed, and it is saved encrypted for this Windows account.
2. Double-click `start.bat`. The page opens at `http://localhost:8788/`.

## Step 4: use the page {#étape-4--utiliser-la-page}

- **On the left**: the request, the files to attach, past runs.
- **In the center**: the progress, agent by agent.
- **On the right**: the console, live.
- **At the end**: the report, which can be downloaded as Markdown or HTML.

Write a request and run it. The result arrives as in the Studio.

## Step 5: call it through the API {#étape-5--appeler-par-lapi}

The same thing, from another program:

```
curl -X POST http://localhost:8788/api/run -H "Content-Type: application/json" -d "{\"input\": \"Announcement of a new offer\", \"wait\": true}"
```

The interactive API documentation is at `http://localhost:8788/docs`.

## Step 6: deliver {#étape-6--livrer}

1. Stop the application (close the `start.bat` window).
2. Delete the `cles` folder created by your test: the customer will enter their own keys (in any case, your encrypted keys can only be read on your Windows account).
3. Compress the folder and send it, with `LISEZMOI.md`.

## What you learned {#ce-que-vous-avez-appris}

- A pipeline becomes a standalone folder, without the Studio.
- Keys never travel: everyone enters their own.
- A page and an API do the same job.

<div class="ag-box astuce">

#### Good to know {#à-savoir}

- The application **listens on the computer** where it runs. To open it to other machines, first read [Security and privacy](../securite.md): you need authentication and HTTPS.
- A run that was interrupted or failed **resumes** where it stopped.
- To update the application, close it, then export again **into the same folder**: its data and keys are kept.
</div>

<div class="ag-box exo">

#### Exercise {#exercice}

<label><input type="checkbox" data-ag="t15-a"> Export one of your pipelines and run it from its page.</label>
<label><input type="checkbox" data-ag="t15-b"> Run it a second time through the API, with <code>wait: true</code>.</label>
<label><input type="checkbox" data-ag="t15-c"> Add a <strong>declared input</strong> to the pipeline, export again, and find the field in the page.</label>
<label><input type="checkbox" data-ag="t15-d"> Read <code>LISEZMOI.md</code> as if you were the customer: is everything there?</label>

<details><summary>The page does not open</summary>

The port may already be taken by another application. Look at the <code>start.bat</code> window: it says why the server does not start. Change the port in <code>agentorium-app.json</code>, or export again with another port.
</details>
</div>

<div class="ag-done" data-tuto="t15"></div>

Next: [16. Prove what an agent delivered](16-prouver-une-livraison.md).
