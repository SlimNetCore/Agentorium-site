# Cheat sheet {#aide-mémoire}

## Relations {#relations}

| Type | Identifier | Family | Option(s) |
|---|---|---|---|
| Delegation | `delegation` | flow | condition |
| Parallel | `parallel` | flow | condition |
| Approval | `approval` | flow | — |
| For each item | `map` | flow | — |
| Review | `review` | loop | max. iterations |
| Loop until a condition | `loop` | loop | max. iterations, stop condition (`APPROVED` by default) |
| Dialogue | `dialogue` | loop | max. turns, stop condition |

Conditions on a link: `contains:MOT` or `not_contains:MOT`, ignoring upper and lower case; text without a prefix means `contains:`. A "Condition" node also accepts `regex:`, and field comparisons: `champ == valeur`, `!=`, `>`, `>=`, `<`, `<=`.

## Templates of nodes without AI {#gabarits-des-nœuds-sans-ia}

| Variable | Content |
|---|---|
| `{{tache}}`, `{{entree}}` | the instruction; everything the node receives |
| `{{sortie}}`, `{{sortie.champ}}` | the previous output, or one of its fields |
| `{{sortie:Nom}}`, `{{sortie:Nom:champ}}` | the output of a specific step, or one of its fields |
| `{{param.nom}}` | a [declared input](studio.md#entrées-déclarées) |
| `{{…\|json}}` | the value as JSON (to use in HTTP bodies) |

These templates also work in the parameters of a "Tool" step. After an agent, `{{sortie.champ}}` reads **its answer**: for the exact figure of a [custom tool](outils-maison.md#reprendre-un-chiffre-exact-après-un-agent), write `{{sortie:NomOutil:champ}}`, where `NomOutil` is the name of the "Tool" step.

## Shortcuts {#raccourcis}

| Shortcut | Action |
|---|---|
| `Ctrl+K` | Command palette |
| `Ctrl+1` … `Ctrl+9` | Go to the sections (Studio, Dashboard, Monitoring, Assistant, Knowledge, Settings, Tools, Business rules, Environments) |
| `Entrée` | Send a message in the Assistant (`Maj+Entrée`: new line) |
| `Ctrl+.` | Focus mode: hide the menu and panels |
| `?` | Show the shortcuts |

## Providers {#fournisseurs}

`openai`, `anthropic`, `gemini`, `ollama`, `claude_code`, `azure_openai`, `bedrock`, `vertex`.

## Files {#fichiers}

| Item | Location |
|---|---|
| Database | `%APPDATA%\dev.agentforge.app\agentforge.db` (Windows) |
| Backups | `sauvegardes/` next to the database |
| API keys and tool secrets | System keychain; on a team server, `secrets.enc` |
| Application log | `journaux/agentorium.log` (5 MB, three old files) |
| Tools dropped as files | `outils-deposes/`, or the `outils` folder of the installation |
| Custom tool data | `outils/donnees/` next to the database (database backups do not include it) |
| Assistant conversations | In the database |

## Tools of the builder Assistant {#outils-de-lassistant-constructeur}

`platform_overview`, `create_agent`, `update_agent`, `create_skill`, `create_pipeline`, `add_agent_to_pipeline`, `link_agents`, `set_pipeline_mode`, `describe_pipeline`, `open_in_studio`, `propose_tool` (proposes a [custom tool](outils-maison.md), inactive).

## Agent tools: trust, tables, outside world {#outils-dagent--confiance-tables-extérieur}

| Tool | Role |
|---|---|
| `test_data_create` | create a [fictitious test dataset](predire.md#jeu-dessai-fictif) from a table |
| `model_train`, `model_predict` | train a model on a table, then [predict and explain](predire.md#prédire-et-expliquer) |
| `a2a_send`, `a2a_result` | call an [external agent](securite.md#agents-extérieurs-a2a) registered by an administrator |
| `desktop_…` | read a window, click and type in an allowed [desktop application](securite.md#applications-du-poste) (Windows) |

## Variables in an agent's instruction {#variables-dans-la-consigne-dun-agent}

`date`, `heure`, `agent`, `role`, `modele`, `pipeline`.

## Limits to know {#limites-à-connaître}

| What | Value |
|---|---|
| Files attached to a run or to a message | 10 files, 20 MB each (adjustable up to 300 MB), 350 MB in total |
| Sub-agents per agent | 0 to 8 |
| Instances per pipeline | 200 |
| Items of a "For each item" link | 50 |
| Rounds of a review, loop or dialogue | 1 to 20, 3 by default |
| Pipelines in parallel | 4 by default, 1 to 32 |
| Minimum free space to start a run by hand | 3 GB |
| Times a delivery contract sends the work back | 2 |
| Threshold of earned autonomy | 40 approvals in a row by default, from 5 to 1,000 |
| Table of a test dataset or a prediction | 80 MB CSV file; table-type knowledge base: 200,000 rows |
| Rows with a known answer, to train a model | at least 200 |
| Similar cases kept by a prediction model | 2,000 rows |
