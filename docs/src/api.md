# L'API et la ligne de commande

Le serveur d'équipe (et une application de pipeline exportée) se pilote par HTTP.

## Authentification

`Authorization: Bearer <jeton>`, avec la clé d'API du serveur (`AGENTORIUM_API_KEY`, droit de lancer) ou le jeton d'une session de compte (les droits du compte).

## Description de l'API

`GET /api/openapi.json` rend la description au format OpenAPI 3.1 : les routes ci-dessous et, sous `x-commands`, toutes les autres actions de l'interface, appelables par `POST /api/rpc/{commande}` avec leurs arguments et le droit demandé.

| Route | Pour |
|---|---|
| `GET /api/health` | état et version (sans authentification) |
| `GET /api/pipelines` | les pipelines |
| `POST /api/pipelines/{id ou nom}/runs` | lancer : `{"input": "…", "wait": true, "params": {…}, "instance": "…"}` |
| `GET /api/tasks`, `/api/tasks/{id}`, `/api/tasks/{id}/steps` | suivre les exécutions |
| `POST /api/tasks/{id}/cancel`, `/resume` | arrêter, reprendre |
| `GET /api/approvals` | ce qui attend une personne |
| `POST /api/approvals/{tâche}/{agent}`, `/api/questions/{id}` | répondre |

## `agentorium-cli`

```sh
export AGENTORIUM_URL=https://agentorium.exemple.com
export AGENTORIUM_TOKEN=…          # jamais en argument

agentorium-cli pipelines
agentorium-cli run "Compte rendu de réunion" "Voici les notes : …" --wait
agentorium-cli tasks --limit 10
agentorium-cli approvals
agentorium-cli commands            # toutes les commandes de l'API
agentorium-cli call pipeline_list
```

Sortie 0 : réussite ; 1 : erreur ; 2 : l'exécution attendue (`--wait`) n'a pas réussi. `--ca certificat.pem` fait confiance au certificat créé sur place par un serveur. Le jeton ne part jamais en clair vers une autre machine.

L'outil se construit avec `cargo build --release -p forge-cli` ; il est aussi dans l'image Docker du serveur.
