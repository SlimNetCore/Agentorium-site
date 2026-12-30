# The API and the command line {#lapi-et-la-ligne-de-commande}

The team server (and an exported pipeline application) can be driven over HTTP.

## Authentication {#authentification}

`Authorization: Bearer <token>`, with the server API key (`AGENTORIUM_API_KEY`, right to run) or an account session token (the account's rights).

## API description {#description-de-lapi}

`GET /api/openapi.json` returns the OpenAPI 3.1 description: the routes below and, under `x-commands`, every other action of the interface, callable with `POST /api/rpc/{command}` with its arguments and the right it needs.

| Route | For |
|---|---|
| `GET /api/health` | state and version (no authentication) |
| `GET /api/pipelines` | the pipelines |
| `POST /api/pipelines/{id or name}/runs` | run: `{"input": "…", "wait": true, "params": {…}, "instance": "…"}` |
| `GET /api/tasks`, `/api/tasks/{id}`, `/api/tasks/{id}/steps` | follow runs |
| `POST /api/tasks/{id}/cancel`, `/resume` | stop, resume |
| `GET /api/approvals` | what is waiting for a person |
| `POST /api/approvals/{task}/{agent}`, `/api/questions/{id}` | answer |

## `agentorium-cli` {#agentorium-cli}

```sh
export AGENTORIUM_URL=https://agentorium.example.com
export AGENTORIUM_TOKEN=…          # never as an argument

agentorium-cli pipelines
agentorium-cli run "Compte rendu de réunion" "Here are the notes: …" --wait
agentorium-cli tasks --limit 10
agentorium-cli approvals
agentorium-cli commands            # every API command
agentorium-cli call pipeline_list
```

Exit 0: success; 1: error; 2: the run you waited for (`--wait`) did not succeed. `--ca certificate.pem` trusts the certificate a server created for itself. The token never travels unencrypted to another machine.

Build the tool with `cargo build --release -p forge-cli`; it is also in the server's Docker image.
