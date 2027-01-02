# What's new {#nouveautés}

This page sums up what has arrived since version 0.1.8, by topic. Each line links to the chapter that explains it. The full list, change by change, is in the application: **About** window, **What's new** block.

One rule applies to the whole page: whatever checks, counts or computes is done **by the program**, never by an AI model.

## Business {#métier}

| Feature | In one sentence | Read |
|---|---|---|
| **Business rules** | published rule sets that the engine applies, that agents read and that pipelines run without a model | [Business menu](metier.md) |

## Deployment {#déploiement}

| Feature | In one sentence | Read |
|---|---|---|
| **Environments** | an agent asks, the platform puts the application into service on a Linux machine, checks it, and puts the previous version back on failure; the key is never shown to the agent | [Deploying an application](deploiement.md) |
| **Deployment through a service** | the same through GitHub Actions, GitLab, Kubernetes, Google Cloud Run, Azure Container Apps or AWS ECS; production gets the commit or image that passed staging | [Deploying through a service](deploiement-services.md) |

## Controlled writes {#écritures-contrôlées}

Everything is off at first, and applies only to “HTTP” and “Tool” steps marked as writing.

| Feature | In one sentence | Read |
|---|---|---|
| **Write once** | the same key is written only once, even after a resume; an unknown outcome keeps the key until someone has checked | [Steps that write](studio.md#étapes-qui-écrivent) |
| **Dry run and approval** | see what would be sent without sending it, or ask for approval before writing | [Steps that write](studio.md#étapes-qui-écrivent) |
| **Secrets and sign-in** | tokens never shown again or exported, sent to allowed hosts only | [Secrets](studio.md#secrets-et-connexions) |
| **Proven facts** | each piece of information read from a message comes with its quote, checked by a program | [Proven facts](metier.md#faits-prouvés) |
| **Validations in the exported application** | one box adds a “To validate” block to the page and the API | [Exporting an application](application-pipeline.md#garder-les-validations-humaines) |

## Typing, voice and local models {#saisie-voix-et-modèles-locaux}

| Feature | In one sentence | Read |
|---|---|---|
| **Dictation** | a microphone button writes what you say into the input box, nothing is sent | [Dictation](voix-images-economies.md#dictée) |
| **Passwords masked on screen** | a password typed into the Assistant or the knowledge chat is replaced before it is shown, sent or saved | [Security](securite.md#secrets-tapés) |
| **Assistant on a small local model** | with Ollama, the request sent is shorter and fits a small context better | [The Assistant](assistant.md#petit-modèle-local) |

## Enterprise {#entreprise}

| Feature | In one sentence | Read |
|---|---|---|
| **Built-in HTTPS** | the server and exported applications encrypt their traffic, with your certificate or one created on the spot | [HTTPS](reseau-et-chiffrement.md) |
| **Encrypted database** | encryption of the database and backups, key renewal | [Encryption](reseau-et-chiffrement.md#chiffrement-de-la-base) |
| **SAML and LDAP** | sign in with company accounts, besides OpenID Connect | [Security](securite.md#saml-20) |
| **Updates and signing** | check for new versions and signed packages, once a certificate is provided | [Signing](signature-et-mises-a-jour.md) |
| **API and command line** | OpenAPI description and `agentorium-cli` | [API](api.md) |
| **Organisations, Kubernetes, backups** | one isolated server per organisation, Kubernetes files, automatic PostgreSQL backup | [Server mode](serveur.md) |

## Connect and automate {#connecter-et-automatiser}

| Feature | In one sentence | Read |
|---|---|---|
| **Email** | notifications by email, and a sending tool for agents to chosen recipients | [Email](connexions-externes.md) |
| **S3, SharePoint, Google Drive** | agents read (and upload, if allowed) online files | [Storage](connexions-externes.md#stockages-de-fichiers-en-ligne) |
| **Finer scheduling** | several times a day, days of the week and of the month | [Scheduling](connexions-externes.md#planification) |
| **Community catalogue** | shared pipelines, checked before installation | [Catalogue](connexions-externes.md#catalogue-de-la-communauté) |

## Voice, images and costs {#voix-images-et-coûts}

| Feature | In one sentence | Read |
|---|---|---|
| **Voice, images, instructions** | microphone in chats, image reading, instructions improved on your evaluation set | [Voice and images](voix-images-economies.md) |
| **Cache, deferred sending, budgets** | pay less, and cap a pipeline per month | [Savings](voix-images-economies.md#payer-moins) |

## Trust: prove what the agents did {#confiance--prouver-ce-que-les-agents-ont-fait}

The settings are in **Connectors & Settings**, **Trust** group.

| Feature | In one sentence | Read |
|---|---|---|
| **Proven figures** | each figure in an answer is looked up in the tool results, the request and the instructions; a figure with no source is flagged, or sent back to the agent | [Trust](confiance.md#chiffres-prouvés) |
| **Proven references** | each link, address, file name, identifier and date in an answer is looked up the same way; a reference with no source is flagged, or sent back to the agent | [Trust](confiance.md#références-prouvées) |
| **Double answer** | the same request gets a second answer; the platform compares the yes/no values, numbers and choices, and removes the value on which they differ: only doubtful cases go to a person | [Trust](confiance.md#double-réponse) |
| **The optimizer reads the checks** | a refused answer (figure, reference, fact, format) becomes a rule added to the agent's instructions, measured at the next run | [Monitoring](suivi.md#les-cartes-du-dashboard) |
| **Judge: ready-made criteria and sources** | eight criteria in one click, and an option to show the judge what the tools found: it can then tell whether a fact was made up | [Evaluate a pipeline](suivi.md#évaluer-un-pipeline) |
| **Answer only with a source** | an option of a base: a question unrelated to it gets "this is not in the documents consulted", without calling the model | [Knowledge bases](skills-knowledge.md#sans-source) |
| **Answer recall** | when a document changes, the answers that relied on the old passage are flagged, with the text before and the text now | [Trust](confiance.md#rappel-des-réponses) |
| **Delivery contract** | you say what an agent must have delivered (file, size, pages, text); the platform checks for itself and sends the agent back to work | [Trust](confiance.md#contrat-de-livraison) |
| **Proof record** | a sealed ledger of each run: who, which models, which tools, what went out, which approvals; no content is kept in it | [Trust](confiance.md#dossier-de-preuve) |
| **Earned autonomy** | the platform counts the approvals a person has given in a row and suggests lifting the request; an administrator decides | [Trust](confiance.md#autonomie-qui-se-gagne) |
| **Register of uses** | for each pipeline, a questionnaire, an indicative risk level and a record to download, for the European AI Act | [Trust](confiance.md#registre-des-usages) |

To try: [tutorial 16](tutoriels/16-prouver-une-livraison.md) and [tutorial 18](tutoriels/18-registre-des-usages.md).

## Tables: experiment without real data, predict with proof {#tables--essayer-sans-données-réelles-prédire-avec-une-preuve}

In **Knowledge & Chat**, left column.

| Feature | In one sentence | Read |
|---|---|---|
| **Fictitious test dataset** | a table that keeps the columns, proportions and simple links of a real table, without any of its rows | [Tables](predire.md#jeu-dessai-fictif) |
| **Predict and explain** | a statistical model learned from a table, measured on held-out rows, which answers "yes", "no" or "to review", with its reasons | [Tables](predire.md#prédire-et-expliquer) |

To try: [tutorial 17](tutoriels/17-table-fictive-et-prediction.md).

## Monitor quality {#suivre-la-qualité}

| Feature | In one sentence | Read |
|---|---|---|
| **Feedback on a run** | a "useful" or "not useful" thumb, with a word; the dashboard shows the lowest-rated pipelines | [Monitoring](suivi.md#dire-si-une-exécution-a-été-utile) |
| **Quality alert** | a Slack, Teams or webhook message when too many of a pipeline's latest runs have failed; off by default | [Monitoring](suivi.md#être-prévenu-quand-un-pipeline-se-dégrade) |

## Open the platform to the outside {#ouvrir-la-plateforme-vers-lextérieur}

| Feature | In one sentence | Read |
|---|---|---|
| **External agents (A2A)** | your agents call an agent on another platform, only if an administrator has registered it; a pipeline can also answer this protocol | [Security](securite.md#agents-extérieurs-a2a) |
| **Applications on this computer** | on Windows, an agent reads a window, clicks and types, only in the applications you allow; off by default | [Security](securite.md#applications-du-poste) |
| **Six more connectors** | Slack, Google Workspace, Linear, Sentry, HubSpot and Stripe in the MCP server catalog | [Connectors](skills-knowledge.md#catalogue-de-connecteurs) |
| **Five more pipeline templates** | market watch, customer support with approval, document analysis, meeting minutes, data file analysis | [The Studio](studio.md) |

## Protect data {#protéger-les-données}

Everything is set in **General guardrails**, by an administrator. Every option is off by default, except secret masking.

| Feature | In one sentence | Read |
|---|---|---|
| **Pick your data kinds** | each kind of data can be checked or unchecked; hover over it to see its explanation and examples | [Security](securite.md#les-réglages-fins) |
| **Company dictionary** | your own terms (clients, projects, codes), masked everywhere | [Security](securite.md#les-réglages-fins) |
| **Local detector** | a model installed on your computer spots names without a title, addresses, health and pay information | [Security](securite.md#le-détecteur-local) |
| **Confidential documents** | a marked document is no longer quoted: its passages are masked before sending, even reworded | [Security](securite.md#les-documents-confidentiels) |
| **Folder labels** | a folder "forbidden to agents" or "local models only" | [Security](securite.md#accès-aux-dossiers) |
| **Test bench** | your examples, replayed after each update, to see whether detection still holds up | [Security](securite.md#le-banc-de-mesure) |
| **Watched MCP servers** | a server that changes its tools afterwards provides none of them until an administrator has accepted | [Security](securite.md#serveurs-mcp) |

## Work together {#travailler-à-plusieurs}

| Feature | In one sentence | Read |
|---|---|---|
| **Comments on a pipeline** | remarks on the pipeline or on an agent, to mark as handled | [Team](equipe.md#commentaires-sur-un-pipeline) |
| **Two-factor authentication** | a six-digit code in addition to the password, for a team account | [Security](securite.md#comptes-et-droits) |

## Interface {#interface}

- **Languages**: the interface displays in French, English or Arabic (right-to-left screen). Setting: **Settings** → **Display** → **Interface language**. Text with no translation stays in French.
- **Exported applications**: tables, lists, links and code display in them as in the platform.

## Robustness {#solidité}

A complete review of the platform fixed 98 defects: security of agent commands, reading of damaged or booby-trapped documents, permissions on the team server, error messages, screen speed. The known limits are written in the relevant chapters, in particular [Security and privacy](securite.md#ce-quil-faut-savoir-avant-de-sengager).
