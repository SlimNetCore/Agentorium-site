# Les concepts

## Agent

Un agent est un **rôle** défini par :

- un **nom** et un **rôle** (ex. « Reviewer sécurité »),
- un **prompt système** (ses consignes),
- un **fournisseur et un modèle** (ex. `gemini` / `gemini-2.5-pro`),
- une **température** et un nombre maximal d'itérations de son raisonnement,
- des **skills** (savoir-faire réutilisables) et des **outils** (fichiers, web, MCP…).

## Pipeline

Un pipeline est un **graphe d'agents** relié par des **relations**. Une exécution (*tâche*) part d'une entrée (texte, ticket, fichier…) et produit une sortie. Chaque pipeline a un **mode** : *graphe fixe* (l'ordre est celui que vous dessinez) ou *harnais autonome* ([voir](harness.md)).

## Relation (lien)

Une flèche entre deux agents. Son **type** définit comment ils collaborent : transmettre un résultat, travailler en parallèle, relire, boucler, dialoguer… Voir [Les types de relations](relations.md).

## Skill

Un bloc de connaissances/consignes réutilisable (« comment écrire un changelog », « checklist de revue Rust »). Un agent peut en porter plusieurs. Les skills peuvent être **statiques** (écrits par vous) ou **appris** (proposés par la plateforme après des exécutions, à valider).

## Tâche et étapes

Lancer un pipeline crée une **tâche**. Chaque action d'un agent (appel du modèle, appel d'outil, message) est une **étape** enregistrée : c'est ce que montrent le Dashboard et le Suivi des agents.

Voir [Lancer un pipeline](lancer.md) pour la fenêtre de lancement, les fichiers joints et les déclencheurs.

## Instance

Une **instance** est une déclinaison d'un pipeline : les mêmes agents et les mêmes liens, mais son propre dossier, sa propre mémoire et ses propres réglages. On en crée une par cible durable (un client, un dépôt, un environnement). Voir [Les instances](instances.md).

## Sous-agent

Une copie temporaire d'un agent, créée pendant une exécution pour traiter une partie d'une tâche longue en parallèle. Voir [Les sous-agents](sous-agents.md).

## Mémoire

- **Mémoire d'un agent** : des notes qu'il garde d'une exécution à l'autre ; les 40 plus récentes lui sont rappelées à chaque lancement.
- **Mémoire commune** d'un pipeline : des notes partagées par tous ses agents, écrites par eux ou à la main.

## Nœud sans IA

Une étape du pipeline qui ne fait pas appel à un modèle : Condition, Transformation, Requête HTTP, Script, Attente, Sous-pipeline, Outil, Recherche.

## Garde-fous

Les règles qui masquent ou bloquent les données sensibles avant qu'elles partent vers un modèle, et qui soumettent certains outils à un accord. Voir [Sécurité et confidentialité](securite.md).

## Fournisseur

OpenAI, Anthropic, Google Gemini, Ollama, Claude Code, Azure OpenAI, Amazon Bedrock ou Google Vertex AI. Chaque agent choisit le sien : on peut mélanger un modèle local bon marché pour le tri et un grand modèle pour la rédaction.

## Les rubriques de l'application

| Rubrique | Rôle |
|---|---|
| **Studio** | Concevoir pipelines, agents, skills, relations ; lancer, évaluer, exporter |
| **Dashboard** | Coûts, activité, efficacité et statistiques par agent |
| **Suivi des agents** | Les exécutions, en direct et passées : détail, reprise, relance |
| **Assistant** | Chat : questions + construction de pipelines |
| **Connaissance & Chat** | Indexer des documents et les interroger |
| **Outils** | Créer et activer vos [outils maison](outils-maison.md) |
| **Activité** | Sur un espace d'équipe : qui a fait quoi |
| **Connecteurs & Paramètres** | Clés, connexions, droits des agents, garde-fous, sauvegardes |

S'y ajoutent deux boutons toujours visibles : **Validations** (les demandes des agents qui attendent une personne) et **Anomalies** (ce qui empêche la plateforme de bien fonctionner).

## Où sont les boutons

Dans le Studio, la barre du haut garde l'essentiel (choix du pipeline, **Actif**, **Supervision live**, **Rejouer**, **Lancer**) ; les autres boutons sont regroupés dans le panneau **Actions**. Voir [Le Studio](studio.md).
