# Export, import, and backups {#export-import-et-sauvegardes}

## The "Agentorium package" {#le--paquet-agentorium-}

A **package** contains everything needed to reproduce a team on another machine: pipelines, agents, links, skills, pipeline settings, and mode. **API keys are never included.**

- **Export**: **Export** button in the Studio → "Target tool": **Agentorium package (everything)**. Check the pipelines to include and give the "Folder where to write the package": an `.agentorium.json` file is written there.
- **Import**: **Import** button → "Folder to import", then **Import**. There is no preview beforehand: if a pipeline with the same name exists, choose **Overwrite the existing one** (the old pipeline, its history, and the agents that only it used are deleted) or **Create another** ("(import)" suffix). A report is then shown.

For a knowledge base stored in PostgreSQL, the package takes only its definition: the vectors stay in PostgreSQL and no password goes with it (see [Large knowledge bases in PostgreSQL](grandes-bases.md#application-exportée--consultation-seule-ou-mises-à-jour)). Knowledge bases read only by a "Search" step travel in the package by their **name**; at import, a local knowledge base with that name takes their place, and a missing knowledge base is reported.

A package also takes the [custom tools](outils-maison.md): those of the "Tool" steps and of the agents' tool lists, and all active tools if an agent has "all tools". Of the tool secrets, only the **names** and descriptions go, never the values; data folders do not go.

At import, **tools arrive inactive**: review them and enable them in *Tools*, then enter the secret values. If a tool with the same name already exists, the one from the package takes a name ending in `_import`, and the imported pipeline follows it.

Other export targets exist in the same window: **Claude Code**, **GitHub Copilot**, **OpenCode**, and **Standalone app (server, API, keys)**, which turns the pipeline into a separate application: see [Export a pipeline as a standalone application](application-pipeline.md). The chat application (page, iframe, bubble) is another export, from **Knowledge & Chat → Export as app**: see [Exported application](application-exportee.md).

## Backups {#sauvegardes}

The database is backed up automatically to `sauvegardes/` next to `agentforge.db`: at every startup, once a day, and before an update. In Connectors & Settings → Space → **Backups**, you can create one on demand and **restore** a previous version. There is no button to delete old ones: remove them from the folder. The details are in [Operations](exploitation.md#sauvegardes).

| When | File | How many are kept |
|---|---|---|
| At every startup | `agentorium-<date>.db` | 10 |
| Once a day, as long as the application or server stays open | `agentorium-<date>.db` | the same 10 |
| Before a new version modifies the database | `avant-mise-a-jour-<date>.db` | 3 |
| On demand | `manuelle-<date>.db` | all |

MCP server environment variables are encrypted in the database; their key is in the secrets vault (the computer's keychain, or the encrypted file of a team server), not in the backup. A backup restored on another computer therefore keeps the MCP servers, but their variables have to be entered again.

The `backups` setting changes the frequency and the number: `{"every_hours": 6, "keep": 30}`; `every_hours` set to 0 turns off the periodic backup. An update that goes wrong can be recovered by reinstalling the previous version and then restoring the `avant-mise-a-jour-…` file.

These copies are in the same folder as the database: **copy `sauvegardes/` to another disk** to be protected from a disk failure. With PostgreSQL, see [server mode](serveur.md#sqlite-ou-postgresql).

> A system alert banner appears if a problem is detected (an empty database while backups exist, for example). **Close the application before you copy or edit `agentforge.db` by hand**, and always make a copy first.

## Import a folder of agents {#importer-un-dossier-dagents}

*Import* also accepts a folder that is not an Agentorium package: the root of a project, its `.claude`, `.github`, or `.opencode` folder, or directly a folder of agents (one `.md` file per agent). All subfolders are read, and a single pipeline is created with all the agents found.

The links between agents are inferred, from the most reliable source to the least reliable:

| Source | Link created |
|---|---|
| Orchestration command or prompt (`commands/`, `prompts/`) | The agents mentioned follow one another; "reviews the work of" creates a review |
| Header of an agent (`handoffs`, `agents`, `subagents`, `delegates`) | The agent delegates to those it names |
| `CLAUDE.md`, `AGENTS.md`, `README.md`, at the root or in a subfolder | Like a command, if it mentions at least two agents |
| Numbered files in the same folder (`01-plan.md`, `02-brouillon.md`) | They follow one another in number order |
| Numbered subfolders (`1-analyse/`, `2-realisation/`) | Each stage hands over to the next |
| Lead agent of a folder: `orchestrateur`, `lead`, `chef`, `coordinateur`…, or the agent named after the folder | It delegates to the agents in the folder and to the entry of each subfolder |
| Agent that mentions another one in its instructions | It hands over to that agent |

The order number is not part of the agent's name. Two agents with the same name in two subfolders are both kept: the second takes its folder's name as a prefix. A `README.md` is never an agent. In a code project, an `.md` file with no header and outside an `agents/` folder remains documentation. The lead rule applies only if there are subfolders: in a flat folder, an agent's name is not enough to create links.

Always review the resulting diagram in the Studio: these rules read names and a folder tree, not the meaning of the instructions.

## What a package contains {#ce-que-contient-un-paquet}

The checked pipelines with their agents, the **approved** skills, the memories, the settings, the instances and their test sets, the MCP servers, the connections **without their tokens**, the custom tools, and the **names** of their secrets.

Never included: API keys, keychain tokens, knowledge bases (to be reindexed).

The checkbox "Include MCP server environment variables (may contain tokens in plain text)" is **unchecked at first**: the variable names are kept, their values are emptied. Check it only for a package that will not leave your hands.
