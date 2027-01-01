# Deploying an application

An agent can write, test and build an application. With **environments**, it can also put it into service on a machine: staging first, then production.

The agent never connects to the machine. It asks, and the platform acts: it sends the application, starts it, checks that it answers, and puts the previous version back if the new one does not hold. The machine's key is never shown to an agent.

![The Environments page](images/environnements.png)

## What you need

- A **Linux machine** reachable over SSH: a server of your own, or a virtual machine rented from a provider (Azure, AWS, Google Cloud, OVH…).
- **Docker** with **Docker Compose** on that machine, plus `tar` (present almost everywhere).
- A user who can run Docker and write to the application folder. Such a user effectively has full rights on the machine: dedicate a machine to it, or at least a separate account.
- In the application folder, a `compose.yml` file (or `docker-compose.yml`), or a plain `Dockerfile`.

## Setting up an environment

**Environments** menu, administrators only. An environment is **one application in one place**.

1. **The machine**: a short name (`staging`), the address, the user and the folder, for example `/opt/shop`.
2. **The key**: click **Create a key**, then add the line shown to `~/.ssh/authorized_keys` on the machine. You can also paste an existing key, without a passphrase.
3. **Recognise the machine**: **Test the machine** shows its fingerprint. Compare it with the one shown on the machine itself, then accept. If it ever changes, nothing leaves any more.
4. **The application**: the address that must answer, the time allowed to start, and the variables (`.env`) with their passwords. They stay in the keyring and are sent to the machine only.
5. **The rules**: see below.

Then, in the **Studio**, open the agent that deploys and tick the tools you want:

| Tool | What it does |
|---|---|
| `deploy_status` | Says which version is in service, with the history |
| `deploy_release` | Puts the application folder into service, or a version that already passed elsewhere |
| `deploy_rollback` | Puts the previous version back |
| `deploy_logs` | Reads the application's latest logs |

These tools are **never included in “All available tools”**, and the Assistant cannot grant them: a person ticks them. An imported pipeline loses them too: tick them again.

## The rules

- **A person approves each deployment** (on by default). The request appears in the pending approvals, with what leaves, where it goes and what it replaces. It appears even when the pipeline is autonomous, and “Allow for the session” does not exist for it. In a team, any member who can answer approvals (Operator and above) can give this agreement.
- **Only accept a version that already succeeded in…**: production then only accepts what worked in staging. It is the same archive, byte for byte.
- **The privacy check** reads every file before it leaves. A password or protected data stops the deployment, and the file is named. `.env` files, private keys, `.git` and `node_modules` never leave.
- **The compose file is reviewed**: no privileged mode, no access to the machine's folders, no code fetched from the Internet instead of yours, no volume or image from another application.
- **One deployment at a time** per environment.

A dry run, an evaluation or an agent's test bench deploys nothing: the tool says what it would have done.

## If the new version does not hold

The platform waits for the containers to run, then for the address to answer. The address is called from the computer or server where Agentorium runs: it must be reachable from there. Once the time is up, it puts the previous version back and returns the last log lines to the agent, which can fix the problem and ask again.

At any time, **Back to the previous one** restarts the former version as it was, without rebuilding it.

## Good to know

- **A database does not roll back.** If the new version changed its tables, the old one finds the changed database.
- **Keep data in named volumes.** A `./data` folder belongs to one version and does not follow to the next.
- **Pin your base image versions** (`python:3.12.4`, not `latest`): staging and production each build their own from the same archive.
- **After changing the variables**, put the same version into service again: it starts with the new ones. The former deployment stays untouched, and comes back if the new one fails.
- **Variables are not in the image**: during the build, the `.env` file is empty. Do not mount the whole application folder into a container: it would contain that file.
- **An exported application** has none of these tools.
- **No machine of your own?** An environment can also be [GitHub Actions, GitLab, Kubernetes, Google Cloud Run, Azure Container Apps or AWS ECS](deploiement-services.md).

**Start with a staging environment.** This feature is new: it was checked with a real Docker, not yet through a real SSH connection.
