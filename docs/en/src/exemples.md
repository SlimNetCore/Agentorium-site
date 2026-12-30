# Ready-to-use examples {#exemples-prêts-à-lemploi}

Pipeline ideas, from the simplest to the richest. For each one, you can ask the [Assistant](assistant.md) to build it by pasting the description.

## Simple {#simples}

| Example | Agents | Relations |
|---|---|---|
| **Translator** | Translator | — |
| **Summary + headlines** | Summarizer → Headline writer | Delegation |
| **Proofreader** | Proofreader | — |

## Intermediate {#intermédiaires}

| Example | Description | Key relations |
|---|---|---|
| **Customer support** | Triage (`URGENT`/`NORMAL`) → urgent or standard agent | Conditional delegation |
| **Advisory committee** | Framer → Legal / Technical / Marketing → Synthesis | Parallel |
| **Batch processing** | Item extractor → Analyzer → Report | Map |
| **Reviewed article** | Writer ↔ Reviewer | Review (`APPROVED`) |

## Advanced {#avancés}

| Example | Description | Key relations |
|---|---|---|
| **Code that passes the tests** | Developer ↔ Tester | Loop (`TESTS OK`) |
| **Architecture decision** | PO ↔ Architect, then Clerk | Dialogue (`AGREED`) |
| **Controlled translation** | Translator ↔ Glossary checker, then final review | Loop then Review |
| **Repository audit** | Mapper → (Security, Quality, Dependencies) → Report, with approval | Parallel + Approval |

## Complex {#complexes}

| Example | Description |
|---|---|
| **Ticket → merge request** | See [tutorial 10](tutoriels/10-equipe-complexe.md) |
| **Monitoring and publishing** | Parallel collectors (web, feeds, MCP) → Analyst → Writer ↔ Reviewer → Translator → Approval → Publication |
| **Code migration** | Mapper → Map (one module per run) → Developer ↔ Tester (Loop) → Review → Migration report |

## Prompt templates {#modèles-de-prompts}

**Keyword reviewer**:

```text
You review the text provided. Answer exactly APPROVED if it can be published.
Otherwise, list at most 5 concrete corrections, numbered, without rewriting the text.
```

**Tester with a stop condition**:

```text
Run the tests. If everything passes, answer only: TESTS OK
Otherwise, return the most useful error (30 lines max) without comment.
```

**Debater**:

```text
You defend position X. Answer in 5 sentences at most, and offer a compromise if the opposing argument is valid.
If you agree, end with: AGREED
```
