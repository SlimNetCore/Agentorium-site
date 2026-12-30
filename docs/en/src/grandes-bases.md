# Large knowledge bases in PostgreSQL {#grandes-bases-de-connaissance-dans-postgresql}

An ordinary knowledge base keeps its vectors in the platform's database (SQLite). That is fine for folders, repositories, or a few thousand rows. For **a table with several million rows** (requests, tickets, orders), the platform can also:

- store the vectors and excerpts in **PostgreSQL**, with the **pgvector** extension;
- read a **table** (or a query) from PostgreSQL, SQLite, or MySQL, **one row = one document**, in batches, with no limit on the number of rows;
- index **without starting over** after a stop, reprocess only what changed, and report what could not be read.

Nothing changes for existing knowledge bases: without any setting, a knowledge base stays **local**, as before. This choice is made when a knowledge base is created and **does not change afterward**: to use another storage, create a new knowledge base.

> **The source is never modified.** It is opened read-only and the platform sends it only `SELECT`s. The vectors go into **another** PostgreSQL database.

## What you need to prepare {#ce-quil-faut-préparer}

### 1. A PostgreSQL database for the vectors {#1-une-base-postgresql-pour-les-vecteurs}

It must be **separate from the source database**: the platform refuses a vector database that has the same host, the same port, and the same database name as the source, whatever the schema (`localhost`, `127.0.0.1`, and `::1` are treated as the same machine). It is neither installed nor administered by the platform: ask your PostgreSQL administrator:

1. to install the **pgvector** extension on the server, then enable it in this database: `CREATE EXTENSION vector;` (this command most often requires an administrator account);
2. to create **two accounts**:
   - a **read** account (to search the database);
   - a **write** account (to index), to be omitted if the database must never be indexed from this computer (see "View only" below);
3. to give them access to a **schema** (by default `agentorium`): `GRANT USAGE ON SCHEMA …` for reading, `GRANT USAGE, CREATE ON SCHEMA …` for writing, so that the platform can create its tables in this schema (or create the schema if it is missing, if the account has the right to).

The read account needs nothing more on the tables: when creating them, then at each indexing, the write account gives it `USAGE` on the schema and `SELECT` on the knowledge base's tables. This assumes that these tables belong to the write account. If the administrator created them with another account, it is up to them to grant these rights.

The **Test** button on the creation screen checks all of this at once: the server responds, pgvector is installed (its version is given), the read account can see the schema, the write account can create a table and insert a row into it (tried in a transaction that is always rolled back: nothing remains). For each missing right, the screen says **what to ask** the administrator, with the SQL commands, and offers a message to send them as is.

**Read role: give it only `SELECT`.** The read account of the vector database (and the account that reads the source) must have **only** the right to read. The platform opens its read connections in read-only mode, but **it does not check on the server side** that the account has no other rights: it is up to the administrator to remove them. The same goes for the source account: give it only `SELECT` on the table (or on the tables in the query).

### 2. The source {#2-la-source}

For a "table" source: the connection address of the database that contains the data (for example `postgres://lecteur@serveur:5432/ventes`) and the password of an account that has only the right to read. The address **must contain neither an account nor a password** (this is refused at creation): the password is entered separately.

### 3. Passwords {#3-les-mots-de-passe}

Passwords never go into the definition of a knowledge base, a setting, a log, or an export package: they are entered **only once** and stored in the platform's secrets vault, **one per knowledge base and per role**: the source, reading the vectors, writing the vectors. The screen never shows them again; when editing, leaving a field empty changes nothing.

### 4. The computer's resources {#4-les-ressources-du-poste}

- **Vector dimensions.** pgvector indexes vectors up to **2,000 dimensions** (`vector` type) and, beyond that number, uses the `halfvec` type up to **4,000 dimensions**. An indexing model beyond that is **refused at creation** (and when changing the model), with a message in French: choose another model.
- **Disk.** Vectors take about `excerpts × dimensions × 4 bytes` (2 bytes per value in `halfvec`), plus the text of the excerpts, plus the indexes. The estimate (see below) puts a figure on the whole. The disk of the computer that runs PostgreSQL must be able to hold it.
- **Time.** Indexing time depends mostly on the **embedding model** and on the machine. With a local model on an ordinary computer, several million excerpts take **days**. The estimate gives a duration measured on a sample: if it is too long, reduce the text columns, restrict the table (a query with a date filter), or use a machine with a graphics card.
- **The text excerpts live in the vector database.** It is not just an index: the text of the indexed rows (text and information columns) is **copied** into the PostgreSQL vector database. The screen reminds you of this at creation. Access rights to this database must therefore be at least as strict as those of the source. The indexing model remains your choice; with Ollama running locally, no text goes to an outside provider. A knowledge base marked **sensitive** accepts only local embeddings (see [Skills, knowledge, and connectors](skills-knowledge.md)).

## Create the knowledge base {#créer-la-base}

In **Knowledge & Chat**, create a knowledge base and set:

1. **Vector storage: PostgreSQL.** Host, port, database, schema, read account, write account (optional), passwords, TLS. Click **Test** and make corrections until you get "Database ready". With TLS requested, the connection is encrypted but **the server certificate is not verified**; without TLS requested, it tries encryption and accepts its absence.
2. **Source: table.** Choose the engine (PostgreSQL, SQLite, MySQL) and the address, then **Test the connection and read the tables**. Choose:
   - the **table**, or a **read query** (a single `SELECT`, possibly with `WITH`; any write keyword is refused);
   - the **identifier** column: required, **unique**, **never null**. Accepted types: text, integers, uuid, dates and times; for another type (decimal numeric, binary), the platform explains how to convert it (`CAST(colonne AS BIGINT)` or `AS TEXT`);
   - the **text** columns: this is what is searched. Each row becomes a document with one "column: value" for each filled column, truncated at 100,000 characters with a notice;
   - the **information** columns: returned with each result (status, reason, date…) and **filterable by equality**;
   - the **modification date** column: optional, but recommended (see "Updates").
3. The indexing model, as for any knowledge base.

At creation, the platform starts **no indexing**: it offers the estimate.

### What "Test" checks on the source {#ce-que--tester--vérifie-sur-la-source}

"Test" **actually connects** to the source, from the machine that runs the platform (the team server, on a server), with the password you entered. It does not just open the connection: it reads a sample and refuses anything that would cause rows to be lost without saying so.

- The columns exist and their type is supported.
- The **identifier** is never null and is **unique**: a uniqueness constraint on this column alone is enough; otherwise the platform counts the duplicates in a sample, then does a full count. If uniqueness cannot be proven, it is a **blocking problem** (ask for a unique index).
- The **date** is never null, and is indexed (otherwise a warning puts a figure on the cost).
- Number of rows, estimated size, rows without text in the sample.

**Problems** block creation on the screen; **warnings** inform. The **server** runs this check again at the start of each first pass (not when it resumes after an interruption: what has already been read was checked; a stop requested during this check interrupts it), however it is requested (screen, command, API): a source that has a problem (duplicate or null identifier, null date, unsupported type, unreachable source) is **refused**, with the problem named, and nothing is indexed. Creating and editing a knowledge base do not connect to the source (it may be temporarily unreachable): it is the first pass, required after any creation or change of the source, that blocks.

## The first indexing {#la-première-indexation}

### Estimate, then confirmation {#estimation-puis-confirmation}

Before the first pass, the screen shows an **estimate**: number of rows, size of the source, **estimated duration** (measured by reading, splitting, and vectorizing 200 rows with the knowledge base's model), space required (vectors, text, source), and the warnings. The pass starts only after your **confirmation** (a checkbox). If the duration could not be measured (sample without text), the screen says so and asks for a second confirmation.

This rule holds everywhere: **an unconfirmed first pass is never started** by monitoring, by check on use, by the API, or by an exported application. It stays "to be resumed" until you start it yourself from the screen. After a restart of the platform, the confirmation is lost: start it again from the screen. If you change the source (table, columns, query…), the first pass must be confirmed again.

**Changing the table or query does not empty the index.** The new first pass adds the rows of the new source; the documents of the old one remain until deletions are compared. If **no** old identifier exists in the new source, this comparison is **held back** ("the source is empty or unreachable… nothing was deleted") at every automatic check, until you start an indexing yourself from the screen, which is authoritative and removes the old documents. To start again from an empty index, create a new knowledge base instead.

### Progress, pause, stop, resume {#avancement-pause-arrêt-reprise}

- The screen shows the rows **done**, **remaining**, the **speed**, and the estimate of what is left.
- **Pause**: the pass stops between two batches, keeps its place, and continues with **Resume**. Paused time is not counted in the speed.
- **Stop** (or an abrupt stop: power cut, platform closed): each batch is written with its position **in the same transaction**. On restart, the pass **resumes at the last batch written**: no row is missing, no duplicate appears.
- The knowledge base remains **searchable** during indexing, marked "**incomplete**" until the first pass is finished (with the reason: in progress, paused, stopped, failures…).
- In PostgreSQL, the **fast index** (HNSW) is built only at the end of a complete pass. Before that, search compares the vectors one by one: correct, but slower. If building it fails, the pass still succeeds and the screen reports it ("fast search index not built").

### What could not be read: never silently {#ce-qui-na-pas-pu-être-lu--jamais-en-silence}

A failing row **does not stop the batch**: it is counted and **listed with its reason** (the failures button on the screen, grouped by reason). The following are counted as failures:

- a row **without text** (empty or blank columns);
- a row whose text is refused by the embedding model;
- a row with a **NULL identifier** (never readable: listed under "NULL identifier");
- a row with a **NULL date** when a date column is set (the first 1,000 are named, the rest are counted in a single entry).

Rows with a NULL identifier or date that appear after the first pass are recounted **at every pass**: they are reported, not dismissed. An already indexed row whose date becomes NULL, or whose text is emptied, is removed from the index; these removals are counted **all together** (dates that became NULL — all of them, even beyond the 1,000 the list names — and emptied texts), only once at the end of the pass, and get the same protection as deletions: if they affect more than half of the rows indexed **at the start of the pass** (after a refusal, those at the start of the refused pass, until confirmation: rows added in the meantime do not let the removals through) during an automatic check, nothing is removed (not even a part). As long as they are not done (pass stopped, error, protection), the next pass rereads the whole source to find them again and the check is held back, until an indexing started from the screen. A failing row disappears from the list when it is written later, or when it disappears from the source.

**Ten batches in a row that fail entirely stop the pass**, with the latest reason (embedding service down, source unreachable, identifier type not handled…). Fix the problem, then start again: the pass resumes at the last batch written.

## Updates {#mises-à-jour}

Once the first pass is finished, monitoring (or check on use, see [Source monitoring](skills-knowledge.md#surveillance-des-sources)) keeps the knowledge base up to date. The default **frequency** is that of the source's `sync` setting:

| Setting | Default value | Meaning |
|---|---|---|
| `overlap_minutes` | 10 | overlap margin when reading by date |
| `deletions_every_hours` | 24 | comparison of identifiers to detect deletions |
| `full_every_days` | 7 | full reread, compared by fingerprint |

A value of 0 makes the operation due at every check. These settings are changed in the JSON definition of the source (`sync` field), not on the screen; changing them **does not restart** the first pass.

- **With a modification date**: each check resumes from the **(date, identifier)** pair, moved back by the overlap margin. This avoids missing rows that share the same date and writes committed late. Only rows whose fingerprint changed are vectorized again; the others are not rewritten.
- **Without a date**: between two full rereads, only the rows **after the last position** (the new ones) are read. Modified rows are caught only at the full reread, every `full_every_days` days, compared by fingerprint. A cost warning is shown with the estimate.
- **Periodic full reread**: for any source, with or without a date, it catches what the date missed.
- **Deletions**: the identifiers in the index are compared with the source in batches (once a day by default). The **protection against mass removals** applies here too: if the source has lost more than half of the rows at once, is empty, or is unreachable, **nothing is removed** and the knowledge base shows an error; only a manual indexing (**Index**) accepts this result. A row that has become unusable (empty text, date that became NULL) is removed from the index and listed.

## Searching {#chercher}

Search is the same as for any knowledge base: by meaning and by words, merged. Each result also returns the **row identifier** and its **information** (status, reason…), shown in the chat citations, in the results of the agents' search tool, and in `/api/search` (fields `row_id` and `info`).

- **Equality filters** on the information columns (`statut = ouvert`): `filters` argument of the search tool and of `/api/search`, filters of the "Search" step. A column that is not an information column is refused, with the list of those allowed. If several knowledge bases are queried, those that do not have the column are set aside and **named** (note in the text, `X-Bases-Ecartees` header for `/api/search`: each name percent-encoded, separated by a comma).
- **A filtered search is exact**: the filter turns off the fast index and compares all the selected vectors. The result is right, but on a very large knowledge base with a filter that is not very selective it can be **slow**.
- Search by words uses French, **without accent handling**: "securite" does not find "sécurité" by words (search by meaning does find it).
- **"Search" step in a pipeline.** A custom tool has no access to search; the "Search" step of the Studio does it and passes the rows to the next step (see [The Search node](studio.md)). A sensitive knowledge base is read only if the whole pipeline stays on local models (Ollama), with no HTTP request and no sub-pipeline. An **agent's** knowledge base is read only from a pipeline where its agent works (or an agent it is assigned to): elsewhere, the step is refused at run time ("not found or not allowed"). Saving the step refuses only an agent's knowledge base that no longer belongs to any agent: the knowledge base's agent can join the pipeline afterward. A **team** knowledge base remains readable by any step.

## Exported application: view only or with updates {#application-exportée--consultation-seule-ou-mises-à-jour}

Vectors are **never copied** into the package: the exported application reads the same PostgreSQL database. When you export a **pipeline** as an application, you choose knowledge base by knowledge base (a **chat** application always reads in view-only mode):

- **View only** (default): the application searches with the read account and **never indexes**. The write account is not included.
- **With updates**: the application also has the write account and indexes. **Only one writer at a time, platform included**: a time-limited write right (lease) is held in PostgreSQL; a second writer is refused with the name of the one who is writing and the end time. If the writer crashes, its right expires and the next one takes it over. The platform screen and the application page show who holds the right.

The exported application **asks for the addresses at configuration**. Passwords are entered with `cles`, never in the package. The address of the vector database and that of the source are **entered in the application** ("Knowledge bases" page). The details of what is configured, of the environment variables, and of the lease are in [Export a pipeline as a standalone application](application-pipeline.md#bases-dans-postgresql); knowledge bases read only by a "Search" step also go with the application.

An application "with updates" cannot run the **first pass** (it cannot estimate or confirm): the platform must have finished it before the export, otherwise the application waits for an order it cannot give.

## Team workspace {#espace-déquipe}

On a team server, a knowledge base with a **"table" source** or with **PostgreSQL storage**, as well as testing a storage and estimating a table, are **reserved for administrators**: the address of the data server is chosen by the person who creates the knowledge base, and it is the server that connects to it. An editor cannot create, edit, or test them; they can, of course, query the knowledge bases that are open to them.

## Health check {#bilan-de-santé}

The health check (Connectors & Settings → Space → Health check) gets a **PostgreSQL storage** line for each knowledge base stored in PostgreSQL: does the server respond, is pgvector installed, do the accounts have the rights? When nothing is configured, the line is "Not applicable". The write test is done in a rolled-back transaction. Passwords never appear in the check.

## Known limitations {#limites-connues}

- **PostgreSQL SQL never tried against a real server during this delivery.** The tests that require PostgreSQL with pgvector exist (marked `#[ignore]`, run with `AGENTORIUM_TEST_PG_URL` on a disposable database) but were not run in the development environment. Do a first trial on a small table before starting a large knowledge base.
- **MySQL, Docker, and Linux**: the MySQL SQL is checked by its generation, not against a server; the actual decoding of unsigned columns has not been tried.
- **Numeric date or free text** (an epoch number, a text that is not an ISO date): the platform cannot move back by a margin, so it **rereads the whole table** at each check by date. This is accurate, but costly: prefer a real date and time column.
- **The full comparison** (full reread and deletions) **does not resume after a stop**: it starts again from the beginning. The identifier of a row with a NULL date beyond the first 1,000 is not named: these rows keep their old content.
- **Vectorization failure** of an already indexed row: the old content is kept (the failure may be temporary), and the row is listed.
- **A row refused by the model** in the middle of a batch is processed row by row, within a limited time (10 minutes): beyond that, the batch is redone.
- **The lease covers only indexing passes.** Deleting a knowledge base or changing its model also takes it, but structure operations (creating tables) are not subject to it. A lost lease is detected within 40 seconds at the latest: in this extreme case, two writers may briefly overlap, without duplicates (writes are idempotent).
- **Deleting a PostgreSQL knowledge base** requires its server to respond, except for a view-only knowledge base (the definition is removed, the remote tables stay in place).
- **PostgreSQL environment variables** (`PGHOSTADDR`, `PGOPTIONS`, `PGSSLROOTCERT`, `PGSSLCERT`, `PGSSLKEY`): if set, they are **refused** with a message that names the variable, because the connection must depend only on what you entered. The other `PG…` variables and the `.pgpass` file are ignored.
- **`MySQL`/`PostgreSQL` source through a query**: the uniqueness of the identifier is proven by a full count, only once, at "Test"; this takes a long time on a very large table (ask for a unique index instead).
- **Screen**: the interface components have no rendering tests; an error when starting the first pass is no longer visible once the dialog box is closed: start again from the screen to see it again.

See also: [Skills, knowledge, and connectors](skills-knowledge.md), [Exported application](application-exportee.md), [Export a pipeline as a standalone application](application-pipeline.md), [Troubleshooting](depannage.md).

## Estimate, reread, ask for rights {#estimer-relire-demander-les-droits}

- **Estimate before creating**: computes the volume and cost of indexing without creating anything. **Create and estimate** does both.
- **Reread the whole table** on demand, without waiting for the weekly full comparison. In an exported application: `POST /api/knowledge/{id}/compare`.
- **Copy the request for the administrator**: after a PostgreSQL connection test that fails for lack of rights, this button prepares the text to send to the database administrator.
