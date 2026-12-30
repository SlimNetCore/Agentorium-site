# 3. Give access to your data: connections {#3-donner-accès-à-vos-données--les-connexions}

**Goal**: let an agent read your files, work in a folder, look into a GitHub repository or query your documents. **Duration**: 15 minutes. **Level**: beginner.

By default, an agent only knows the text you give it. A **connection** is an open, and **limited**, door to a place where your data lives. You decide which agent is allowed to open which door.

## Types of connection {#les-types-de-connexion}

| Connection | What the agent can do |
|---|---|
| **Local folder** | Read and write files in this folder, and only this one |
| **File (read-only)** | Read a specific document (requirements, spreadsheet…) |
| **GitHub repository / GitLab project** | Read files, view and open *pull requests* |
| **Jira** | Read and update tickets |
| **MCP server** | Use external tools (calendar, database…) through the [Model Context Protocol](../skills-knowledge.md#connecteurs) |
| **Knowledge base** | Search documents you have indexed ([see](../skills-knowledge.md#connaissance-rag)) |

## Step 1: declare the connection (once and for all) {#étape-1--déclarer-la-connexion-une-fois-pour-toutes}

1. Open **Connectors & Settings**.
2. In the **Connections** group, **Agent connections** section, add for example a *Local folder* `Brouillons` pointing to a folder on your disk. For GitHub or Jira, paste an access token: it is stored in the system keychain, never in the database or in exports.
3. Use the **Test connection** button before saving.

<div class="ag-fig">

![Connectors and settings](../images/parametres.png)

*The settings screen, arranged in five groups: AI models, Connections, Agents, Workspace, Application.*
</div>

## Step 2: assign it to an agent {#étape-2--lattribuer-à-un-agent}

1. In the **Studio**, click the agent concerned.
2. Scroll down to **Agent connections** and check the useful connection or connections.

<div class="ag-fig">

![An agent's connections](../images/agent-connexions.png)

*Check only what the agent needs. With no box checked, it uses the global connectors.*
</div>

> **Golden rule** — Give each agent **the minimum**: fewer tools means fewer tokens spent and less risk. An agent that writes text does not need to write to your repository.

## Step 3: a knowledge base {#étape-3--une-base-de-connaissance}

So that your agents answer from *your* documents (rules, procedures, documentation):

1. Open **Knowledge & Chat**, create a knowledge base and index a folder: the documents are split and indexed locally.
2. In the agent's card, check the knowledge base under **Agent knowledge bases**.
3. In the prompt, ask: *"Answer only from the knowledge base and cite your sources."*

<div class="ag-fig">

![Knowledge and chat](../images/connaissance.png)

*Query your documents directly: each answer cites its sources.*
</div>

## Practice: a "Requirements analyst" agent {#mise-en-pratique--un-agent--analyste-de-cahier-des-charges-}

1. Declare a **File** connection to a requirements document (PDF, text…).
2. Create the **Analyst** agent with this prompt:
   ```text
   You read the requirements document you have access to.
   You list the requirements, one per line, classifying them:
   MANDATORY / DESIRABLE. Do not rephrase, quote the document.
   ```
3. Check the connection on the agent, then run it with the input "List the requirements".

<div class="ag-box astuce">

#### Good to know {#à-savoir}

- The working folder is **confined**: the agent cannot leave the chosen folder. If it needs to read elsewhere, it **asks**, and you answer "Always", "This session" or "Deny"; the access is read-only.
- You can require a **confirmation** before each sensitive action (writing a file, publishing): the *Actions needing confirmation* setting in the agent's card.
- The pipeline's [Guardrails](../securite.md) can also forbid certain tools for the whole team.
</div>

<div class="ag-box exo">

#### Exercise {#exercice}

<label><input type="checkbox" data-ag="t3-a"> Create a *Local folder* and assign it to a single agent.</label>
<label><input type="checkbox" data-ag="t3-b"> Ask this agent to write a `compte-rendu.md` file in the folder, then check that it appears on your disk.</label>
<label><input type="checkbox" data-ag="t3-c"> In the <strong>Guardrails</strong>, forbid another agent from writing files and see the refusal.</label>

<details><summary>What happens if I check two writable folders?</summary>

Only one working folder is taken into account: the first one checked. The agent's card shows it in orange.
</details>
</div>

<div class="ag-done" data-tuto="t3"></div>

Next: [4. Memory](04-memoire.md).
