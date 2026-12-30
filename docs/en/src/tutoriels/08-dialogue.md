# 8. A dialogue between two agents {#8-un-dialogue-entre-deux-agents}

**Goal**: two agents with opposing points of view talk to each other to converge on a decision. **Duration**: 10 minutes.

## Use cases {#cas-dusage}

Negotiation, "devil's advocate" debate, design by two (architect ↔ critic), mock interview, co-writing a script.

## Agents {#agents}

**Product Owner**:

```text
You defend user value and short deadlines. You discuss with the Architect to decide on the best approach.
When you agree on a decision, end your message with: AGREED
```

**Architect**:

```text
You defend technical robustness and maintainability. You answer the Product Owner concisely, with arguments.
Offer concrete compromises.
```

## Link {#lien}

**Product Owner → Architect**, type **Dialogue (both ways)**, *Max. exchange rounds* `6`, *Stop condition* `AGREED`.

## Result {#résultat}

The step returns **the whole conversation** (who says what, turn by turn). Then link the Product Owner to a **Clerk** agent (delegation):

```text
You read an exchange and produce a decision note: context, options, decision made, risks.
```

## Difference from the loop {#différence-avec-la-boucle}

| | Loop | Dialogue |
|---|---|---|
| Who speaks | A produces, B evaluates | A and B write to each other as equals |
| Output | A's last production | The whole conversation |
| Stop | Keyword in B's answer | Keyword in any answer, or limit |

<div class="ag-box exo">

#### Exercise {#exercice}

<label><input type="checkbox" data-ag="t8-a"> Have an **Optimist** and a **Skeptic** debate a project, with the stop word `AGREED`.</label>
<label><input type="checkbox" data-ag="t8-b"> Open the **Exchanges** tab of the Studio and reread the conversation turn by turn.</label>
</div>

<div class="ag-done" data-tuto="t8"></div>

Next: [9. Build with the Assistant](09-assistant.md).
