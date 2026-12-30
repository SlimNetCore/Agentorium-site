# Model providers {#les-fournisseurs-de-modèles}

| Provider | ID | Authentication | Notes |
|---|---|---|---|
| **OpenAI** | `openai` | API key | GPT models |
| **Anthropic** | `anthropic` | API key | Claude models |
| **Google Gemini** | `gemini` | API key | Gemini models |
| **Ollama** | `ollama` | none | Local models, free, offline |
| **Claude Code** | `claude_code` | Claude subscription, through the `claude` CLI | Uses your subscription instead of an API key |
| **Azure OpenAI** | `azure_openai` | Azure resource key | OpenAI models in your Azure subscription |
| **Amazon Bedrock** | `bedrock` | Bedrock API key | Claude, Nova, Llama, Mistral… in your AWS account |
| **Google Vertex AI** | `vertex` | Google Cloud service account | Gemini and partner models in your Google Cloud project |

## API keys {#clés-api}

Enter them in **Connectors & Settings → AI models → Providers and keys**: choose the provider, paste the key, **Save**, then **Test connection**.

On a computer, they are stored in the **system keychain**; on a team server, in an encrypted file on the server. They appear neither in the database, nor in exports, nor in logs.

The **Proxy URL (optional)** field, for Anthropic, OpenAI, Gemini and Ollama, replaces the provider's address with that of an internal gateway.

## Choose an agent's model {#choisir-le-modèle-dun-agent}

The list of models comes from the provider. If the model you want is not in it, the pencil **"Enter a model name manually"** lets you type it; free entry opens on its own when the list is unavailable.

Under **Behavior**, on the agent's sheet:

- **Backup model (if the provider is down)**: after the retries, the agent is restarted once on this model.
- **Light model**: a cheaper model from the same provider, for the plan and history summaries.

## Pricing {#les-tarifs}

Known models have a built-in public price; when no price is set, the cost shown is an **estimate**, marked ≈. In **AI models → Pricing**, enter your own prices: a model name prefix, the input and output price per million tokens. The longest prefix wins.

## Cloud providers (Azure, AWS, Google Cloud) {#fournisseurs-de-cloud-azure-aws-google-cloud}

For companies that want calls to stay within their own cloud contract (billing, region, data commitments). You set this up in **Connectors & Settings → Providers and keys**.

| Provider | Key | Second setting | Model to enter in an agent |
|---|---|---|---|
| **Azure OpenAI** | resource key (Azure portal → "Keys and Endpoint") | **resource address**, required: `https://ma-ressource.openai.azure.com` | the name of your **deployment** |
| **Amazon Bedrock** | Bedrock API key (AWS console → Bedrock → "API keys") | **region**, e.g. `eu-west-3` (empty: `us-east-1`) | the Bedrock ID of the model or inference profile, e.g. `eu.anthropic.claude-…` |
| **Google Vertex AI** | content of the JSON file of a **service account** ("Vertex AI User" role) | **location**, e.g. `europe-west1` (empty: `global`) | `publisher/model`, e.g. `google/gemini-2.5-flash` |

Good to know:

- Azure and Vertex do not give the list of your deployments: you type the model name by hand. Bedrock gives its list when the key allows it.
- An Azure deployment has the name you gave it: if it does not look like any known model, add it in **Pricing** to see costs.
- With Bedrock, the answer arrives in one block (no word-by-word display in the chat). For Claude and Nova, the instructions, the tools and the start of the conversation are cached: they are reread at a reduced price on the following turns.
- On a server or in an exported application, without a keychain: variables `AZURE_OPENAI_API_KEY` and `AGENTORIUM_AZURE_OPENAI_URL`; `BEDROCK_API_KEY` and `AGENTORIUM_BEDROCK_URL` (region or address); `VERTEX_API_KEY` (the **path** of the JSON file, or its content) and `AGENTORIUM_VERTEX_URL` (location).

## Claude Code (subscription) {#claude-code-abonnement}

The `claude_code` provider runs the `claude -p` command in the background. Requirements:

1. Install Claude Code and sign in once (`claude` in a terminal).
2. Check that the `claude` command is in the `PATH`.
3. Choose a full model name (e.g. `claude-sonnet-5-5`); short aliases depend on your version of the CLI.

The platform's tools are exposed to the CLI through a text protocol (`<tool_calls>[…]</tool_calls>`). A "Failed to authenticate" error means the CLI is not signed in.

In a **team workspace**, the server cannot use a member's subscription by itself: the run goes through the desktop application of the member who starts it, which must stay open. This provider is not offered for the workspace's Assistant.

## Ollama (local models) {#ollama-modèles-locaux}

Nothing leaves the machine. In return, an agent on Ollama can neither delegate to another agent, nor create sub-agents, nor ask the user a question.

## Choose a model {#choisir-un-modèle}

- **Sorting, extraction, rewording**: a small model or Ollama.
- **Reasoning, complex code, orchestration**: a large model.
- **Review**: a model *different* from the one that writes often gives better feedback.

The Studio's **Model** button changes a whole pipeline at once; an agent's **Test** button opens the test bench, which compares models on your request; **Advice** points out what is costly.
