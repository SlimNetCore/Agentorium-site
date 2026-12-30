# Introduction {#introduction}

**Agentorium** is a desktop application (Windows, Linux, macOS) to **create, configure and monitor teams of AI agents**. You draw a team on a canvas (the *Studio*), connect the agents to each other, choose the model for each one, then run it all and follow the run live.

The screenshots in this guide show the French interface. The interface is also available in English and Arabic.

## What the platform does {#ce-que-fait-la-plateforme}

| Need | Feature |
|---|---|
| Describe a team of agents | **Studio**: canvas, agents, relationships, skills |
| Make agents work together | **Relationships**: delegation, parallel, review, loop, dialogue, approval, map |
| Let an agent steer the work | **Harness mode**: an autonomous orchestrator that delegates |
| Build a team by talking | **Assistant**: describe the pipeline, and it is created and shown in the Studio |
| Use the model of your choice | OpenAI, Anthropic, Google Gemini, Ollama (local), Claude Code subscription, Azure OpenAI, Amazon Bedrock, Google Vertex |
| Give skills and context | **Skills**, **knowledge** (RAG), **connectors** (MCP, files, web) |
| Control costs | **Budget**, quotas, token estimates, model comparison |
| Check quality | **Evaluation** and **test benches** for each agent |
| Share and back up | **Agentorium package** (full export/import), database **backups** |
| Protect data | **Guardrails**: masking of secrets and personal data, local detector, confidential documents, log of what goes out |
| Prove what the agents did | **Trust**: proven figures, delivery contract, sealed proof record, earned autonomy |
| Comply with the European AI Act | **Register of uses**, AI notice, consumption tracking |
| Work on tables | **Fictitious test dataset** and **explained prediction**, computed on your computer |
| Work together | **Team workspace**: accounts, roles, budgets, comments |
| Deliver to others | **Exported applications**: a chat or a pipeline in a standalone folder, with its API |

## How to read this guide {#comment-lire-ce-guide}

- New here? Read [Installation](installation.md), then [Concepts](concepts.md), then follow the [learning path](parcours.md) (**eighteen tutorials, in order**): you start with a single agent, build a team that handles a complex task, then learn to operate it and prove what it did.
- Already know the platform? The [What's new](nouveautes.md) page sums up recent additions.
- Looking for a specific option? Go to the [Cheat sheet](reference.md).
- A problem? See [Troubleshooting](depannage.md).

## Read this documentation locally {#consulter-cette-documentation-en-local}

The documentation is an [mdBook](https://rust-lang.github.io/mdBook/) site generated from the `docs/` folder of the repository.

```powershell
cargo install mdbook --locked   # only once
mdbook serve docs --open        # http://localhost:3000, automatic reload
```

To get a static site you can open without a server: `mdbook build docs`, then open `docs/book/index.html`. On every change pushed to GitHub, an action also builds and publishes the site (see [Build the packages and the documentation](build.md)).
