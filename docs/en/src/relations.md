# Relation types {#les-types-de-relations}

A relation goes from an agent **A** (source) to an agent **B** (target). There are seven of them. They fall into two families.

## The "flow" family: execution order {#famille--flux---lordre-dexécution}

These relations define *who works after whom*. They form a graph **without cycles** (the platform rejects a flow cycle).

| Type | Color | Behavior |
|---|---|---|
| **Delegation** | blue | B receives A's result and carries on. This is the default link. |
| **Parallel** | purple | A hands the same input to several agents B, C… that work **at the same time**; their results are put together. |
| **Approval** | pink | A person must approve A's result before B starts. The request appears in **Approvals**: you can edit the output before approving, or reject it with comments, and A redoes its work. |
| **For each item** | green | A produces a **list** (a JSON array, or a Markdown list); B runs **once per item** (in parallel), then the results are put together. 50 items at most; if the output is not a list, it counts as a single item. |

Each flow link can carry a **condition**: "Always", "If the output contains…" or "If the output does not contain…", ignoring upper and lower case. The branch is only followed if A's output meets the condition. This allows routing ("if the text contains `URGENT`, go to B, otherwise to C").

## The "loop" family: iteration between two agents {#famille--boucle---litération-entre-deux-agents}

These relations do not change the flow order: B is a **partner** of A, called *inside* A's step, several times if needed. They are excluded from cycle detection, so A and B can pass the ball back and forth without creating a flow cycle. A **maximum number of rounds** acts as a safeguard.

| Type | Color | Behavior |
|---|---|---|
| **Review** | yellow | B reviews what A produced. B approves by starting its answer with `APPROVED` (or "APPROUVÉ"); any other answer is a rejection, and A corrects it using B's comments and B reviews again, until approval or the round limit. Reaching the limit makes the step **fail** (quality is not guaranteed). |
| **Loop until a condition** | orange | B processes what A produced (for example runs tests); as long as its answer **does not contain the stop keyword** (`APPROVED` if you give none), A resumes its work taking B's feedback into account. Reaching the round limit **keeps the last result without failing**. |
| **Dialogue (both ways)** | turquoise | A and B write to each other **in turn** (A opens, B answers, A replies…) until an answer contains the stop keyword (optional) or the round limit is reached. The step's result is **the whole conversation**. |

### Choose the right type {#choisir-le-bon-type}

```text
I want one agent to review another until it approves   → Review
I want to repeat "produce → test/check" until it is OK → Loop until a condition
I want two agents to debate / negotiate / co-write     → Dialogue
I want B to work after A, only once                    → Delegation
I want several opinions at the same time               → Parallel
I want to process each item of a list                  → For each item
I want a human go-ahead                                → Approval
```

### Review or loop? {#revue-ou-boucle-}

- **Review**: the criterion is **subjective quality** ("is it well written?"), the keyword is `APPROVED`, going past the limit is a **failure**.
- **Loop**: the criterion is a **verifiable fact** ("the tests pass", "the JSON is valid"), the keyword is **customizable** (`TESTS OK`), going past the limit **does not fail**: the best attempt is kept.

## Set up a loop relation {#régler-une-relation-de-boucle}

Click the link in the Studio:

- **Max. iterations (safeguard)** or **Max. exchange rounds**: from 1 to 20, 3 by default.
- **Stop condition** (loop and dialogue): the text that B's answer (or either agent's, for a dialogue) must contain to stop. **Ask for it explicitly in B's prompt**: "Answer `TESTS OK` only if everything passes, otherwise detail the errors".
- In **harness** mode, these relations are described to the orchestrator in plain language: it knows that it can loop or have two agents talk to each other.

## Good to know {#à-savoir}

- **One partner per agent.** An agent can only have one review, loop or dialogue link: a second one is rejected.
- **Changing the type of a link** deletes it and creates it again. When switching to "Review", its condition is lost.
- **On screen**, during a review, a loop or a dialogue, the Studio lights up in each round the agent that is working.
- The **Delegation** link is a simple sequence. Do not confuse it with the delegation an agent decides on its own, or with [sub-agents](sous-agents.md).
