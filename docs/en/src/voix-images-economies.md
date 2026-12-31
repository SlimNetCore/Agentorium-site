# Voice, images, savings and instructions {#voix-images-économies-et-consignes}

Everything here is **off by default** and set by an administrator, in **Connectors & Settings**, **AI models** group.

## Voice in chats {#voix-dans-les-chats}

**Voice, images and instructions** card → “Voice conversation in chats”. A microphone button appears in the Assistant, the knowledge base chat and exported applications. Speech is transcribed by the engine chosen in **Audio and video** (the button stays hidden until something can transcribe).

- **Reading as the answer is written**: the answer is read sentence by sentence while it is being written, with a voice installed on the computer. The browser's online voices, which send the text to their vendor, are only used if the administrator allows them.
- **Interrupting**: speak while the answer is being read or written. Reading stops; in the chat, the answer in progress is stopped and your new question is sent. The Assistant finishes its action and your message waits for its turn. Saying “stop” stops without sending anything. With loud speakers you may need to speak louder than them: a headset avoids this.

- **Not yet tried with real services**: try it with yours before relying on it.

### Dictation {#dictée}

Next to the conversation button, a microphone button is for dictating: one click to speak, a second to finish. The text is written into the input box, after what is already there; **nothing is sent**, you read it over and then send. Dictation appears together with voice conversation (same setting, same transcription engine).

### The sound bar and the spoken language {#langue}

During dictation and conversation alike, a sound bar scrolls above the input box: its strokes take the accent colour when the level is above the silence threshold. If they stay coloured while you are silent, background noise is preventing the end of the sentence from being detected: click to finish yourself.

Next to it, **Spoken language** tells the transcription engine which language you speak. By default it is the interface language, and the choice is kept on the computer. **Automatic detection** remains possible, but the local engine takes about twice as long. Speaking a language other than the chosen one gives translated or incorrect text, and in conversation it is sent right away.

### Who transcribes: local engine or external service {#transcription}

**Audio and video** offers two choices. The same setting serves voice and the indexing of recordings and videos in knowledge bases.

**Local engine** (default). The platform provides the engine: click **Install**. It downloads, once, the `whisper-server` program (whisper.cpp project, from GitHub) and a model (from Hugging Face), each checked against its checksum. Everything then works without Internet, and the sound does not leave the machine that transcribes (from another computer, it goes from the browser to your server). The engine only starts when there is something to transcribe, only listens on this machine, and stops after ten idle minutes.

| Model | Download | Time for 6 s of speech (4-core laptop) | For |
|---|---|---|---|
| Light (base), default | about 70 MB | 3 to 4 s | dictating and asking questions |
| Accurate (small) | about 200 MB | about 13 s | fast machines, or recordings to index when accuracy matters more than time |

The language is recognised automatically.

- **Audio and video files**: without `ffmpeg`, the local engine only reads wav, mp3, flac and ogg. With `ffmpeg`, all common formats.
- **Exported applications**: the installed engine and model travel with the application. If it runs on a different system from the platform, install the program there with `agentorium-serve --installer-voix`. No program is published for Mac: an application exported from Windows or Linux and placed on a Mac needs an external service (export it from a Mac to avoid this).
- **Docker**: the platform images already contain the program; **Install** only adds the model.
- **Computer without Internet**: put the program and its libraries in a folder named by `AGENTORIUM_VOICE_ENGINE_DIR`, and the model (`ggml-small-q5_1.bin` or `ggml-base-q5_1.bin`) in `voix/modeles/` of the data folder.
- **Windows**: the program needs the Microsoft “Visual C++” libraries, present on most computers.

**External service**, OpenAI compatible (`/audio/transcriptions`): OpenAI, Groq, or a service on your network. The sound is sent to it. An installation that had already set one keeps it.

### Live voice {#voix-en-direct}

A separate, **paid** option, off by default: a second button connects the microphone to a model that listens and answers without waiting (OpenAI “Realtime” interface or compatible). Set the address, model, voice and API key on the same card. For your documents and data, this model asks the platform's chat: the answer appears on screen, is checked by the security gateway, then is given back to the model to say it.

Before turning it on: the microphone sound goes to the provider **as it is** and cannot be masked; in the gateway's strict mode, nothing is sent. From another computer, the browser only opens the microphone if the server uses HTTPS. In an exported application, the key is given with the `AGENTORIUM_SECRET_VOICE_LIVE_API_KEY` variable.

## Agents reading images {#lecture-dimages-par-les-agents}

Same card → “Agents can read images”. Agents get the `image_view` tool and can read images of the working folder, including those attached at launch. A model able to see is required.

## Paying less {#payer-moins}

**Savings on model calls** card.

- **Answer cache**: an identical request (same model, same instructions, same messages) reuses the answer already received, with no new call.
- **Deferred sending at a lower price**: an agent marked “deferred” goes through OpenAI or Anthropic batches, cheaper, with an answer that may take up to an hour. After that, the request is cancelled and the call fails. Not for a chat.

## Improving instructions {#amélioration-des-consignes}

**Voice, images and instructions** card → “Automatic improvement of instructions”. In a pipeline's **Evaluation** window, a campaign compares an agent's instructions with rewrites proposed by a model, on your evaluation set, and shows the best scored one. **Nothing is replaced without your approval.** Each try costs a full run of the set.

## Budget per pipeline {#budget-par-pipeline}

**Space policy** (team server) → “Monthly budgets, per member, per group and per pipeline”. A pipeline that reached its budget does not run again until the next month, whoever starts it.
