# Skills, knowledge, and connectors {#skills-connaissance-et-connecteurs}

## Skills {#skills}

A skill is a document (Markdown) that explains **how to do** something. Attach it to one or more agents: its content is written into their instructions on every call.

- **Required header.** A skill starts with a header (`---`) with a `name` (64 characters at most) and a `description` (1,024 at most), and, if needed, `allowed-tools`. Without a header, the editor offers **"Add the frontmatter"**; a skill created by the Assistant gets it automatically.
- **Size.** As long as an agent's skills fit within 16,000 characters in total (about 4,000 tokens), they are written in full. Beyond that, only the name and description are sent, and the agent reads the rest when it needs it.
- **Allowed tools.** If skills declare allowed tools, the agent is **limited** to the union of those tools.
- **Shorten.** In the Studio, **Advice** offers "Suggest a short version" when an agent's skills exceed about 3,000 tokens: you compare, then "Replace with the short versions".
- **Catalog.** The **Skills** tab of the Studio gives access to a catalog (official skills and public directory). An imported skill arrives in "To approve".
- **Learned skills.** After a successful run with at least three tool calls, the platform can suggest a skill. It waits in "To approve": approve or reject it. "Automatically approve learned skills" is in **Quotas and autonomy**, turned off at first.

- **Static**: written by you (*Skills* tab of the Studio, with an assisted editor).
- **Learned**: suggested automatically from successful runs; it stays *pending* until your **approval** or rejection.
- **Importable / exportable** on its own or in a package.

## Knowledge (RAG) {#connaissance-rag}

In **Knowledge & Chat**, index folders or documents: they are split and indexed locally. Agents (and the chat) can query them and cite their sources. The scope can be "Selected agents" or "A whole team (pipeline)". Indexing handles large volumes, with progress tracking. For a **table with several million rows**, the vectors can live in PostgreSQL (pgvector), with a "table" source that is read in batches, resumes after a stop, and is updated incrementally: see [Large knowledge bases in PostgreSQL](grandes-bases.md).

### Sources, indexing, and sensitive knowledge bases {#sources-indexation-et-bases-sensibles}

- **Nine sources**: folder, Git repository, Confluence, website (depth 0 to 3, 100 pages by default, 500 at most), GitHub, Jira, SQL database, MCP server, table.
- **Indexing model**: Ollama `nomic-embed-text` (default, designed mainly for English), Ollama `bge-m3` (multilingual, including French; 1.2 GB), OpenAI `text-embedding-3-small`, or "Hash" (offline, with no understanding of meaning). If the model is missing from Ollama, the form offers to download it. Changing it empties the index.
- **Sensitive knowledge base**: the checkbox "Sensitive knowledge base (health, personal data): never send it to a remote model" reserves it for agents on a local model, and requires local indexing. In a team workspace, only an administrator sets it.
- **Privacy**: the button of the same name sets masking and strict mode for the sources, and shows the access log.
- **SQL database: allowed tables and never-read columns.** All reading is read-only.
  - With a list of tables, a query that names another one is refused, even inside a comment or a text in single quotes: the table with the same name in another schema, a materialized view or the database catalog (PostgreSQL), another database on the server (MySQL).
  - A query that mentions a "never read" column is refused. With `SELECT *`, its value becomes "[masqué]" (masked), even if a view gives it another name or computes with it. `*` then cannot be combined with `UNION`, `INTERSECT`, `EXCEPT`, or with columns renamed as a block: name the columns to read.
  - In these two cases, PostgreSQL functions that run a query given as text (`query_to_xml`, `dblink`, `crosstab`…) are also refused, as are the statistics the database keeps about its columns (`pg_stats`), because they show some of their values.
  - **Limit**: a function that transforms a whole row (`row_to_json(t)` on PostgreSQL), or a function created in your database, is not recognized. For very sensitive data, the safest option remains a database account that has no right to read those columns.
- **Checks per knowledge base**: unanswered questions, duplicates, and a set of questions to measure the quality of the answers.
- **Audio and video**: their indexing is set in **AI models → Audio and video**.

### The knowledge chat {#le-chat-de-connaissance}

Each answer cites its sources `[n]`; click a number to find the excerpt.

- **Stop**: cuts off the answer in progress on the server side (the text already received is kept). Only the person who asked the question can stop it.
- **Regenerate** (or **with more context**, 25 excerpts instead of 10), **Edit** a sent question (it goes back into the input box, and what followed is removed), **Copy**, and 👍 / 👎 on each answer.
- **Knowledge bases queried**: when the agent has several knowledge bases, choose which ones to query (all by default; the choice is remembered per agent). A knowledge base the agent is not allowed to query is ignored.
- **Higher precision**: the model rereads the excerpts found, sets aside those that don't help, and sorts the others. More precise, a bit slower; turned off by default. If this sorting fails, the question is handled normally.
- Neighboring excerpts from the same file are merged: the model reads a continuous passage.
- **Export**: the conversation as a Markdown file (questions, answers, sources with path and lines, ratings; never the code excerpts).
- **Share** (team workspace): the conversation becomes readable by the other members under "Shared with me"; they can **take it over** (as a copy), never write in it. Stopping the sharing closes it immediately.

Conversations (30 at most per agent and per member, 2 MB each) are saved on the application side: each member finds their own. In the local application, the old history is taken over once; in a team workspace it stays in place, with no known owner, and is not taken over.

### Answer only with a source {#sans-source}

A search always ranks excerpts, even when the question has nothing to do with the base. The model then receives off-topic excerpts and may answer from memory, confidently. This option cuts that case off at the root: **when the question has nothing to do with the base, the model is not called.** The chat itself answers "This is not in the documents consulted", lists the closest excerpts for information, and records the question in the base's **unanswered questions**.

**Turning it on.** In a base's window (creation or editing), check **Answer only with a source**. It is off by default. The base then carries the "source required" badge. The option travels with the base into an exported application.

**How the platform decides.** No language model takes part. Once per base, the platform measures its **background noise**: how close the base comes to twenty everyday sentences unrelated to it (a recipe, the weather, a sports result). A question is refused only if two signals agree:

1. its best excerpt is no closer than that background noise;
2. no important word of the question appears in the excerpts kept, nor in their file names.

When in doubt, the question goes to the model, as without the option. The measure is taken again when the base's content or its embedding model changes.

**Limits to know:**

- the option stops an **off-topic** question, not an on-topic question whose answer is missing: that one goes to the model, which is instructed to say it does not know;
- no effect on a base of fewer than 20 excerpts, on a follow-up question in a conversation, when you picked excerpts or files yourself, or when the agent has tools of its own (it can search elsewhere);
- a question about the base itself ("how many documents?", "summarize this folder") is never refused;
- when several bases are queried, all of them must have the option;
- with the "Hash" embedding (no model), the measure is unreliable: prefer a real embedding model.

### Source monitoring {#surveillance-des-sources}

Each knowledge base is kept up to date from its source, without you having to click "Index". The **mode** is chosen knowledge base by knowledge base in the knowledge panel (**Mode** list):

- **Permanent monitoring** (default, including for existing knowledge bases): the application rereads the source at regular intervals, whether the knowledge base is used or not.
  - **Folder and Git repository**: checked every 20 seconds.
  - **Remote sources** (website, Confluence, GitHub, Jira, SQL database, MCP server): checked every 15 minutes by default. The interval is set per knowledge base, from 1 minute at the minimum to 24 hours.
- **Check on use**: the source is checked only when the knowledge base is used, and the request waits until the update is finished.
  - **When**: before the chat answer (platform, chat app, widget), before a search through the API (`/api/search`), and once before the first agent of a pipeline run, for all the knowledge bases of its agents (again when a run is resumed; a task given to a single agent checks that agent's knowledge bases). Listing the files of a knowledge base triggers nothing.
  - **On every use**: folder, Git repository, GitHub, Jira, Confluence, SQLite database, and PostgreSQL or MySQL database that has a check query.
  - **At most once per interval**: website, SQL database without a check query, MCP server. The interval is 15 minutes by default; the **On every use** choice checks them every time (in permanent monitoring, this choice counts as 1 minute).
  - The first indexing of a knowledge base and the replacement after a change of source are still done right away, in the background, whatever the mode. After that, a knowledge base checked on use is never reread as long as it is not used.
  - **API quota**: with check on use, repeated anonymous questions asked to the web bot (public chat or widget of an exported application) can use up the API quota of a remote source: GitHub, Jira, and Confluence are checked at every question. If the chat is open to the public, prefer permanent monitoring for these sources, and an interval rather than **On every use** for a website, an SQL database, or an MCP server.
  - During the update, the chat shows "Updating knowledge base "X"…" with the number of files processed, then a line under the answer ("Knowledge base "X" up to date: 3 documents reindexed, 1 removed."). You can abandon your message: the update still runs to completion. Two questions that arrive at the same time on the same knowledge base wait for the same update. The console of a run shows a line at the start and at the end of the update ("Knowledge bases" step), and so does the window of a server. A check that finds nothing changed stays silent.
- **"Table" source** (one row = one document): first pass to confirm after an estimate, then updates by modification date (overlap margin of 10 minutes), a full reread compared by fingerprint every 7 days, and deletions compared every day. It is never checked by the modes above until its first pass is finished: see [Large knowledge bases in PostgreSQL](grandes-bases.md#mises-à-jour).
- **Only what changed is reindexed**: a modified, added, or deleted file does not restart the whole knowledge base. For a remote source, the application asks for the list of documents with their date or version number (GitHub: update date of issues and pull requests; Jira: update date of the tickets in the query; Confluence: version number of the pages), and downloads only what differs. A website is reread page by page with a conditional request (ETag or date), otherwise reread in full. An SQLite database is compared by the date and size of the file. An MCP server is reread in full.
- **Check query** (PostgreSQL, MySQL, optional): a query entered with the knowledge base, for example `SELECT count(*), max(modifie_le) FROM commandes`. Same result as at the last indexing: nothing to do. It follows the same read-only rules as the knowledge base's queries, is set only on the platform, and goes with the knowledge base on export.
- **Full reread every 24 h**: for GitHub, Jira, Confluence, a website, an SQLite database, and an SQL database with a check query, the source is reread in full at least once every 24 hours, to catch what a date does not show (permissions, time zones). With check on use, it takes place at the first use after the deadline, and the request waits. No full reread for a folder or a Git repository. A manual indexing is a full reread.
- **Incomplete list**: when the list from a remote source is incomplete (page or document in error, site that no longer responds), the documents read are updated, no document is removed, and the knowledge base goes into error until a complete read.
- **Cap reached**: a source larger than its cap (maximum number of pages of a site, 1,000 GitHub issues or Jira tickets) is not broken. The listed documents are indexed, no document is removed, the knowledge base stays in good standing with the note "Cap reached…" on its status line, and no warning is given in the chat. Part of the source is therefore not indexed: narrow the Jira query, the repository, or the starting address, or increase the number of pages of the site. Only the replacement that follows a change of source removes what is missing from the list (the documents of the old source), so that it can finish.

**Source that does not respond.** Nothing is blocked: the last index is used. A network request with no response after 60 seconds counts as unreachable; so does an MCP server that does not respond within 60 seconds, connection included, and a site whose pages fail to respond three times in a row. The chat says so under the answer ("Knowledge base "X": source unreachable (reason). The last index was used."), the console of a run does too, and the log records a single error for the series. In both modes, querying a knowledge base that is in error or has no source says so in the same way: a note in the chat, a line in the console, a note at the end of the result of the agents' search tool. A paused knowledge base gives no warning.

**Version note.** Knowledge bases with a remote source that existed before this version are also monitored as soon as you update: they are reread every 15 minutes, which calls on the service (site, Confluence, GitHub, Jira, SQL database, MCP server) at that pace. Set the interval or stop monitoring knowledge base by knowledge base if needed.

**Index protection.** When the source looks abnormal, nothing is removed from the index and the knowledge base shows an error: missing folder, empty or unreachable source, or remote source that loses more than half of its documents at once. Fix the source, or confirm that the drop is intended with a manual indexing (**Index**): only this action accepts the result.

**Partly unreadable folder.** When part of the folder cannot be read (access to a subfolder denied, network share cut off midway), the readable files are indexed but no document is removed, either by monitoring or by a manual indexing: a file missing from the read may simply be unreadable. The knowledge base stays in error and the message names the first unreadable locations. To get out of this, make these locations readable, or exclude them with a `.ignore` (or `.gitignore`) file placed in the folder, one line per subfolder (`archives/`). An invalid rule in one of these files is not counted as an unreadable location.

When the source becomes fully readable again, the knowledge base recovers on its own.

**Text encoding.** A text file is read as UTF-8, UTF-16, or the Windows encoding for Western Europe (Excel's CSV). On a Windows computer, what the console writes (`dir > liste.txt`) can also be read. Save Arabic, Greek, or Cyrillic text in UTF-8: in an old encoding, it is treated as a binary file and can only be found by its name. An old Polish, Czech, or Turkish text is read, but with wrong letters, because nothing in the file distinguishes it from a Western European text: save it in UTF-8 as well. An agent that opens a file whose encoding is not specified is told so.

**Document left out.** A Word, Excel, or PowerPoint file that yields more than 100 MB of text once decompressed is not read. Indexing continues with the other documents and gives its name and the reason. A PDF whose drawings contain each other in a loop, or repeat endlessly, is read without those drawings; if it has no other text, it is left out.

**Reading PDFs.** Each PDF is read by a second copy of the program, started for it alone: without any key, with 1 GB of memory at most, and stopped if it spends more than one minute on the same page, or more than one hour in total. A damaged or booby-trapped PDF therefore stops only its own reading. On Windows, a PDF made of images goes through text recognition, on 400 pages at most. When the end of a document was not read, its text ends with "Rest of the document not read" and the reason. An unreadable page of images does not prevent reading the others: its number is given at the end ("Pages not read").

**Changing source**: the documents of the old source are replaced by those of the new one at the next check (or right away with a manual indexing).

The mode, the pause, and the interval set on a knowledge base follow it when it is exported into an application, whether its source is kept or to be entered. The mode can also be changed from the exported application.

**Log.** The **Log** button of the knowledge panel lists the latest events of the knowledge base, with their time and origin (monitoring, manual action, or use for a check made when the knowledge base was used): change detected, reindexing (files indexed and removed, duration), error, source restored, source changed, monitoring stopped or resumed.

**Pause.** The **Monitoring** switch stops the monitoring of a knowledge base without touching its content; **Index** remains available. The setting is specific to each knowledge base.

## Connectors {#connecteurs}

| Connector | Use |
|---|---|
| **Workspace** | Folder where agents read and write files (confined: they do not leave it, except for read-only access to another folder, granted by a person: see [Security](securite.md#accès-aux-dossiers)) |
| **Web** | Searching and reading pages |
| **MCP** | [Model Context Protocol] servers, global or **specific to an agent** |
| **Triggers** | Jira (JQL), etc., to start a pipeline automatically |

[Model Context Protocol]: https://modelcontextprotocol.io

Give each agent **only** the tools it needs: fewer tools means fewer tokens and fewer risks.

### Connector catalog {#catalogue-de-connecteurs}

**Connectors & Settings → Connections → MCP servers → Catalog** offers preconfigured MCP servers: Microsoft 365 (Outlook, Teams, SharePoint), Salesforce, ServiceNow, Atlassian (Jira, Confluence), GitHub, Notion, Slack, Google Workspace (Gmail, Calendar, Drive), Linear, Sentry, HubSpot, Stripe, a driven browser (Playwright), and a file folder.

1. Look for the service and open its card.
2. Fill in its fields (address, token, folder…). The card says what you need on the machine (Node.js, uv, or Docker) and what you need to do first (sign in, create a token).
3. "Add and test" adds the server to the list, saves it, and tests it. If a program is missing, the test offers to install it.

Each card has a label: **Official publisher** (published by the publisher of the service) or **Community** (third-party project: read its page before you give it access). The commands come from the publishers' documentation; they have not been tried with real accounts, and the test is what tells you whether the server responds. As for any MCP server, a token you enter is encrypted in the application's database; the key stays in the secrets vault (the computer's keychain, or the encrypted file of a team server). There is no SAP card: no reliable server was found; an SAP server is added by hand with "Add a server".

### Named connections and MCP servers per agent {#connexions-nommées-et-serveurs-mcp-par-agent}

- **Agent connections** (Connections group): local folder, read-only file, GitHub, GitLab, Jira. Each connection has a name and is checked agent by agent.
- **MCP servers of an agent**: "All", "Some", or "None", in its card. Servers that came with an imported package await approval.
- **MCP server variables**: they are encrypted. A database copied to another machine requires you to enter them again.
