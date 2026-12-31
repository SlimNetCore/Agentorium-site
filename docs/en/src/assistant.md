# The Assistant (chat) {#lassistant-chat}

The **Assistant** section is a chat with an agent built into the platform. It plays two roles:

1. **Work assistant**, like a development harness: it answers your questions, reads the files of the workspace, runs allowed commands, searches the web.
2. **Pipeline builder**: if you describe a team, it **creates the agents, skills and links**, sets the mode, checks the result, then **opens the pipeline in the Studio**.

## Using it {#utilisation}

1. Choose the **provider** and the **model** at the top (required).
2. Write your request (Enter to send, Shift+Enter for a new line).
3. While the assistant works, its answer appears as it is written and each action shows up as a card ("Creating an agent", "Linking agents"…); click a card to see its arguments and result. The *Stop* button interrupts it. If you write while it is working, your message is **queued** (grayed out, with "Remove") and is sent at the end of its turn. The queue belongs to the conversation and survives a change of section (the message is sent when you come back to the conversation); it is lost if you reload the page.
4. At the end, an **Open "Name" in the Studio** button appears; with the *Open the built pipeline* option (on by default), the Studio opens on its own.

## On a small local model {#petit-modèle-local}

With an Ollama model running on the machine, the Assistant sends only the tools and advice useful to the current message; the others stay within reach. The request is then much shorter and fits Ollama's default context better. Online models, Ollama “cloud” ones included, receive the full request.

When Ollama has loaded the model with less than 8,192 tokens of context, the Assistant screen says so and explains how to enlarge it: a long conversation or a large result can exceed that room.

## Conversations {#conversations}

Conversations are saved **by the application or the server**, not by the browser: the left column lists your conversations (search, rename, delete). *New conversation* starts another one without losing the previous ones; the title is taken from the first message. The assistant remembers the latest exchanges of the current conversation. You can close the page while it is working: its answer is saved and you find it when you reopen.

In a team workspace, each member only sees **their own conversations** in this section. Be careful: a request to the Assistant is also a run, which appears in *Agent monitoring* like the workspace's other runs (with what it was asked); do not tell it anything your colleagues must not read. The old conversation kept in the browser is automatically brought over as the first conversation.

## One conversation per pipeline {#une-conversation-par-pipeline}

In the Studio's Assistant panel, a conversation is filed with the pipeline shown. A banner reminds you: "Conversation about "…"". Filing it there does not mean everything refers to it: the Assistant only reads and analyses that pipeline when your request **designates** it (see below).

- Switching pipelines shows that pipeline's conversation, or a blank page if it has none yet.
- The other pipeline's conversation continues in the background. It receives nothing you write here.
- "The Assistant is working on "…"" signals work in progress elsewhere; click it to go back there.
- When that work finishes, a notification announces it. The screen does not change on its own.
- An attached conversation acts freely on its pipeline and its agents. To change or run another
  pipeline, or another pipeline's agent, the platform first asks for your approval, even in
  "Accept edits" mode. In autonomous mode, with no one to answer, the action is refused.
- What the conversation created itself, and an agent that is in no pipeline, remain free.

- A request to **create** something ("create a new pipeline…") starts from scratch. Once the pipeline exists, the conversation follows it: "add an agent" refers to it, and the panel opens it in the Studio.

Limits: a conversation opened from the Assistant screen without designating a pipeline stays general and does not have this lock. Only the pipeline is remembered, not the instance. Queued messages are sent when their conversation is shown again.

## What goes with your message {#ce-qui-accompagne-votre-message}

The pipeline open in the Studio is attached only when you designate it: its name, `@`, or "this pipeline", "this agent", "here". A **chip** above the input shows what will be sent, with the instance on screen when there is one.

- The cross on the chip removes it for this message.
- **+ this pipeline** attaches it in one click when your sentence does not designate it.
- When the Assistant does not know which pipeline or agent you mean, it asks and offers the answers as buttons.

**New topic.** In a conversation already under way, if you ask to create a pipeline or name another one, the Assistant offers **Send separately**: the message opens a new conversation, without this one's history, so fewer tokens are spent. You can ignore it and send as usual. This is detected from the words of the sentence: it can miss a change of topic said another way.

## Modes: who decides on changes {#modes--qui-décide-des-modifications}

Each conversation has a **mode**, chosen at the top of the page (you can change it at any time, even during a turn):

| Mode | What the Assistant does |
|---|---|
| **Ask** | Before each change (creating an agent, a skill or a pipeline, adding an agent, linking, changing a pipeline's mode), a card shows you what it wants to do and its arguments: **Allow**, **Deny** (with an optional reason that the Assistant will read) or **Allow everything in this conversation** (switches the conversation to "Accept"). A denial creates nothing and the Assistant is told. Reading (inventory, description of a pipeline) asks for nothing. |
| **Accept edits** | It builds and edits on its own. It still asks before **running, stopping or rerunning** a run, before a **deletion**, and before touching sensitive settings: an agent's options and tools, skills, allowed programs, Docker, web access, guardrails, MCP servers. |
| **Plan only** | It reads and proposes, **with no tool that changes anything**: no agents or pipelines, no files, commands or git. It describes what it would do and waits for your approval. |

By default, a **team** conversation starts in "Ask"; a **local** one in "Accept". Conversations created before this version are in "Accept". Switching to "Accept" while a request is waiting does not resolve it: answer it, or use "Allow everything". Switching to "Plan only" during a turn refuses the following changes.

In a team workspace, **only the member whose Assistant is working answers its approval requests**, changes the mode of their conversation or undoes its turns.

## Undo a turn {#annuler-un-tour}

Below each answer that created or changed something, **Undo these changes (N)** lists the changes and then puts the platform back as it was before that turn: what the Assistant created (agents, skills, pipelines) is deleted, and the structure of a pipeline it changed is restored. A turn can only be undone once.

What someone else has changed since is **never overwritten**: the item is left as it is and the report says so (for example an agent created by the Assistant and then added by a colleague to their pipeline, or a pipeline that has been added to since). The log keeps the previous state, never a secret.

**What undo does not cover**: the files written and commands run by the Assistant, the layout of the nodes in the Studio, and a pipeline the Assistant has **run**. The fixes it makes to an agent's tools and options, to skills and to settings can be undone.

## Attach context: `@` and `/` {#joindre-du-contexte---et-}

- **`@`** in the input box opens the list of agents, pipelines and knowledge bases (arrows, Enter or Tab to choose). The chosen item becomes a chip below the message; the Assistant receives its content at the top of its instructions: for an agent, its role, model, tools and instructions; for a pipeline, its agents and links; for a knowledge base, the five extracts closest to your question. An item deleted in the meantime is reported to the Assistant without making the sending fail. Never a key or a secret in what is attached.
- **`/`** at the very start of a message offers about twenty commands: `/aide`, `/etat`, `/nouveau` (create a pipeline: `/nouveau sort my e-mails`), `/expliquer`, `/optimiser`, `/auditer`, `/lancer`, `/instances`, `/reparer`, `/anomalies`, `/couts`, `/bases`, `/demander`, `/indexer`, `/outil`, `/attribuer`, `/skill`, `/analyser`, `/regler`, `/ouvrir`. They are message templates: the command is replaced by the full request before sending.
- A message queued while the Assistant is working is sent without its attached items.

## Status bar and automatic summary {#barre-détat-et-résumé-automatique}

The bar below the input box shows the model, the mode, the **tokens** and **cost** of the conversation, and how **full the context** is. The cost comes from the prices set in the settings; with no price set, it is an estimate at the model's public price, and "—" for an unknown model (never 0). The context size is an estimate (one token per four characters) and the model's window is estimated by family (Claude 200,000, Gemini 1,000,000, GPT 128,000, others 32,000).

When the context is **70%** full and the conversation has more than eight turns waiting, or as soon as it has more than twenty-four, the Assistant **summarizes the old messages** with the conversation's model (once per sending), keeps the last six as they are and saves the summary in the conversation. If the summary fails, the conversation continues with the history cut short, as before.

## Preview of the pipeline being built {#aperçu-du-pipeline-en-construction}

As soon as the Assistant creates a pipeline, adds an agent to it or links one, a **Preview** panel appears on the right (on wide enough screens): the pipeline is drawn there, from left to right, and updates with each action that changes something. The "Preview" button in the header hides or reopens it; "Open in the Studio" opens it for real. The preview changes nothing. If the pipeline in question has been deleted, it says so instead of showing an error.

## Share a conversation (team) {#partager-une-conversation-équipe}

In a team workspace, the **Share** button in the header lets your colleagues **read** the conversation. It appears for them under "Shared with me": they see it unfold (messages and actions of the current turn, reread every 3 seconds), without being able to write, rename, delete, undo or change the mode. They do not see the details of your changes. Click the button again to stop: access closes at once.

A colleague can **"Take over"**: they get their own copy (the text of the messages, without errors, running task or summary) in "Ask" mode. The Assistant then acts there with **their** permissions, never with yours.

## Attach files {#joindre-des-fichiers}

The paperclip, `Ctrl+V` or drag and drop attach files to the message: 10 at most, 20 MB each (adjustable: Settings → Quotas and autonomy).

- **Images** (png, jpg, gif, webp, 5 MB at most) are shown to the model; the six most recent are kept.
- Other files are quoted as text.
- You cannot attach a file while the Assistant is working.

## The Assistant next to any screen {#lassistant-à-côté-de-nimporte-quel-écran}

A round button, bottom right, opens the Assistant beside the current screen. The panel can be **widened** by dragging its edge (or with the arrow keys; double-click: original width), and the width is kept. In the Studio, each pipeline has its own conversation: switching pipelines shows its own, the other one carries on in the background.

## What the Assistant can do {#ce-que-lassistant-sait-faire}

| Area | What it does |
|---|---|
| **Read** | the platform inventory, the description of a pipeline, the state of a run, anomalies, costs |
| **Build** | create and edit agents, skills and pipelines; place and link agents; choose the mode |
| **Configure** | an agent's tools and options, skills, and the settings useful for a repair |
| **Custom tools** | propose a tool and change it; enabling it remains up to a person |
| **Run** | run a pipeline or an agent, including in an instance, wait for the end, diagnose a failure, resume |
| **Show** | open a screen or the built pipeline in the Studio |

It never enters a key or a password for you. In a team workspace, it acts with **your** permissions: some fixes are reserved for administrators.

When it creates a skill, it writes the skill's header itself from the name and description, and can assign it to an agent. If a skill with the same name already exists, it reuses it.

The assistant **refuses** to create a flow cycle; it then suggests a loop relation instead.

## Phrase a request well {#bien-formuler-une-demande}

- Describe **the roles** and **the way they work together**: "a writer, and a reviewer who sends back comments until approval".
- State the **stop criterion** for loops: "until the tests pass".
- Say which **models** you want, otherwise the assistant uses the chat's.
- You can refine afterwards: "add an agent that translates into English at the end".

> The assistant creates items in your database. Review the pipeline in the Studio before running it, as you would for a pipeline built by hand. Export/backup lets you go back.
