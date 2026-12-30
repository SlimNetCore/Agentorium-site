# Troubleshooting {#dépannage}

Always start with two things: the **Health check** (Connectors & Settings → Space → Health check) and the **Anomalies** button. They find most causes and offer a fix.

## Installation and startup {#installation-et-démarrage}

| Symptom | Likely cause | Solution |
|---|---|---|
| Windows shows a warning when you launch the installer | The package is not signed | Choose to run it anyway, after your security team agrees |
| Installation fails on a computer without Internet | WebView2 is missing and cannot be downloaded | Install WebView2 before Agentorium |
| Application empty at startup | Empty database, or another location | Follow the banner at the top of the window: "Restore this backup"; otherwise look in the `sauvegardes` folder |
| The server refuses to start: "AGENTORIUM_API_KEY is required…" | It listens on an address open to the network, without a key | Set `AGENTORIUM_API_KEY` |
| "cannot listen on …" | The port is already taken | Change `--port`, or stop the other program |
| "first account creation closed…" | The server started without an installation token | Set `AGENTORIUM_SETUP_TOKEN` and restart |
| "secret cannot be decrypted: the master key…" | `AGENTORIUM_MASTER_KEY` is not the one that encrypted the secrets | Put back the right key; failing that, enter the secrets again |
| "PostgreSQL database unusable…" | Wrong address, unreachable database or missing extension | Check `AGENTORIUM_DATABASE_URL` and `CREATE EXTENSION vector` |
| "this application is already running…" (exported app) | Another window of the same application is open | Close it, then start again |
| The computer's webhooks do not respond | Port 4517 is taken; only the log says so | Free the port, restart the application |

## Models {#modèles}

| Symptom | Likely cause | Solution |
|---|---|---|
| "Unusable model" anomaly: "No API key saved for …" | No key for this provider | Providers and keys: enter the key, or switch the agent to Ollama |
| Health check: "Not responding … HTTP 401" | Key refused | Check the key, and the proxy URL if there is one |
| "the model … is not allowed by the workspace policy" | The model is not in "Allowed models" | Add it to the policy, or change the agent's model |
| Claude Code: "`claude` CLI not found" | The tool is not installed or not on the path | Install Claude Code, then `claude` and `/login` |
| Claude Code: "Failed to authenticate" | The tool is not signed in | Run `claude` in a terminal and sign in |
| Claude Code: unknown model | Short name not recognized | Use the model's full name |
| A model is missing from the list | The provider's list does not announce it | The pencil "Enter a model name by hand" |
| Calls fail then start again | Provider overloaded | Nothing to do: the platform retries on its own, with an increasing wait |

## Docker and commands {#docker-et-commandes}

| Symptom | Likely cause | Solution |
|---|---|---|
| "the platform's Docker engine is not installed" | Docker was never installed | Health check → "Install Docker" |
| "this run requires custom tools, and Docker is not responding" | Same, or the engine is stopped | Same, then run again |
| "WSL no longer responds on this machine" | WSL is stuck | Restart Windows, or `wsl --shutdown` in a terminal |
| "the Docker engine did not start within 30 seconds" | The engine is struggling to start | Try again; otherwise read `/var/log/dockerd.log` in the `agentorium` distribution |
| "`docker` is disabled for agents" | The option is off | Programs and Docker → "Docker for agents" |
| `docker …` refused although the option is active | Only certain subcommands are allowed, in the working folder | Read the exact refusal in the run |
| A program is refused although it is installed | It is not in the allowed list | Programs and Docker → "Added programs" |
| An agent says it has "no tools" | Its working folder does not exist on this computer, often after an import | Anomalies: "Working folder inaccessible" gives the path; fix it |
| ""…" cannot be found on this computer" (MCP server) | The MCP server's command is not installed | Install it, then restart the application |

## Runs {#exécutions}

| Symptom | Likely cause | Solution |
|---|---|---|
| "the disk is almost full …" | Less than 3 GB free | Disk space: clean up the Docker engine and files, then run again |
| "Run interrupted by closing the application" | The application was closed during the run | **Resume** |
| "token budget exceeded" or "cost budget exceeded" | The per-run cap is reached | Raise the cap, then **Resume** |
| "monthly budget … used up" | The member's or group's budget | An administrator raises it in Workspace policy |
| "this run is already in progress" | Started twice | Wait, or stop it first |
| "the attached files of this run no longer exist" | They were cleaned up | Run again from the Studio, attaching them again |
| "maximum duration of harness mode exceeded" | The pipeline's time limit is reached | Increase it in "Execution mode", or split the task |
| A loop never stops | The partner does not write the expected keyword | Ask for the exact keyword in its instructions; lower the turn limit |
| A review fails when the limit is reached | Intended behavior of a review | Switch to a **loop** to keep the last result |
| "Cycle detected" when drawing a link | Flow links cannot loop | Use a Loop, Review or Dialogue relationship |
| Cost too high | Parallelism, repetitions and loops multiply | Reduce turns, use small models for simple roles, set a budget, use the **Advice** button |
| A skill fails: "SKILL.md unreadable: header missing" ("missing frontmatter" in an older version) | The skill has no header | Apply the shortening advice again, or reopen and save the skill |

## Assistant and Studio {#assistant-et-studio}

| Symptom | Likely cause | Solution |
|---|---|---|
| The Assistant builds nothing | Model unreliable with tools | Try a more capable model; rephrase with the roles and links |
| "the Assistant is unavailable to you…" | A pipeline is hidden from you | Check with an administrator; this is linked to reserved pipelines |
| The Studio does not show the built pipeline | Option disabled | Turn on "Open the built pipeline", or click the button in the answer |

## Backup and restore {#sauvegarde-et-restauration}

| Symptom | Likely cause | Solution |
|---|---|---|
| The restore is not applied | The application is still running in the background | Exit from the notification area icon, start again |
| "this backup is not in the backups folder" | File placed elsewhere | Put it back in `sauvegardes` |
| "a server is working on this database…" | A server is not stopped | Stop all servers, try again |
| After restoring on another machine, the agents no longer have their keys | Keys are not in the backup | Enter them again, as well as the MCP server variables |

## Export the error log {#exporter-le-journal-des-erreurs}

**Anomalies** button → **Export as CSV** or **Export as JSON**. The file contains what failed over the last 30 days: agent errors, reported obstacles and failed tool calls, with the date, pipeline, agent, tool, run and message. On a team workspace, the export is reserved for administrators.

The application's own log is `journaux\agentorium.log`, in the data folder.

## Get help {#obtenir-de-laide}

Write to us from the [Contact](../../contact.html) page, attaching the application version, the system, the error export and the relevant log excerpt, **without any API key**.
