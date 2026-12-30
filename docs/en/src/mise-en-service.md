# Go-live checklist {#liste-de-contrôle-de-mise-en-service}

Go through this before handing the platform to its users. Each line links to the page that explains how to do it.

## Before installation {#avant-linstallation}

- [ ] The typical computer is validated: system, disk space, WebView2. → [Requirements](prerequis.md)
- [ ] The model providers' addresses can be reached from the customer's network.
- [ ] The company proxy and certificates have been tested on a real computer.
- [ ] The type of setup is chosen. → [Choose your setup](choisir-installation.md)
- [ ] The security team has been told that the packages are not signed.

## Installation {#installation}

- [ ] The application installs and starts on a computer. → [Install the desktop app](installation.md)
- [ ] For a team: the server answers over HTTPS, the first administrator account is created. → [Install the team server](installation-serveur.md)
- [ ] For a team: the installation token, the master key and the API key are stored in a safe place.

## Configuration {#configuration}

- [ ] At least one provider: key saved, "Test connection" successful. → [First setup](premiere-configuration.md)
- [ ] The working folder is chosen.
- [ ] Docker is installed, if custom tools or sandbox tests are used.
- [ ] A maximum cost per run is set.
- [ ] The useful connections (Jira, GitLab, GitHub, Confluence, MCP) are configured.
- [ ] The notification channel is configured and the test arrived.

## Security {#sécurité}

- [ ] The general guardrails are decided: personal data, strict mode, custom patterns. → [Security and privacy](securite.md)
- [ ] The list of allowed programs is reviewed.
- [ ] "Commands in a container" is decided.
- [ ] Web access is decided.
- [ ] The workspace policy is set: allowed models, forbidden tools.
- [ ] For a team: roles assigned, pipelines restricted if needed, SSO configured if needed.
- [ ] The AI notice is decided. → [Compliance](conformite.md)

## Operations {#exploitation}

- [ ] A manual backup is made, and the `sauvegardes` folder is copied off the computer. → [Operations](exploitation.md)
- [ ] With PostgreSQL: `pg_dump` is scheduled.
- [ ] A restore has been tried once.
- [ ] Automatic cleanup and history retention are configured.
- [ ] Someone knows who does updates, and how.

## Acceptance {#recette}

- [ ] The **health check** shows nothing "Down".
- [ ] The **Anomalies** button is empty.
- [ ] A simple pipeline has run to the end, and its monitoring can be read.
- [ ] A pipeline representative of the customer's need has run on their data.
- [ ] A human approval has been requested and granted.
- [ ] The **Outputs** tab shows what was sent and what was masked.
- [ ] Users know where to find help. → [Troubleshooting](depannage.md)
