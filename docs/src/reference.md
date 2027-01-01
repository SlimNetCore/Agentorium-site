# Aide-mémoire

## Relations

| Type | Identifiant | Famille | Option(s) |
|---|---|---|---|
| Délégation | `delegation` | flux | condition |
| Parallèle | `parallel` | flux | condition |
| Validation | `approval` | flux | — |
| Pour chaque élément | `map` | flux | — |
| Revue | `review` | boucle | itérations max. |
| Boucle jusqu'à condition | `loop` | boucle | itérations max., condition d'arrêt (`APPROVED` par défaut) |
| Dialogue | `dialogue` | boucle | tours max., condition d'arrêt |

Conditions d'un lien : `contains:MOT` ou `not_contains:MOT`, sans tenir compte des majuscules ; un texte sans préfixe vaut `contains:`. Un nœud « Condition » accepte en plus `regex:`, et des comparaisons de champ : `champ == valeur`, `!=`, `>`, `>=`, `<`, `<=`.

## Gabarits des nœuds sans IA

| Variable | Contenu |
|---|---|
| `{{tache}}`, `{{entree}}` | la consigne ; tout ce que le nœud reçoit |
| `{{sortie}}`, `{{sortie.champ}}` | la sortie précédente, ou un de ses champs |
| `{{sortie:Nom}}`, `{{sortie:Nom:champ}}` | la sortie d'une étape précise, ou un de ses champs |
| `{{param.nom}}` | une [entrée déclarée](studio.md#entrées-déclarées) |
| `{{…\|json}}` | la valeur en JSON (à utiliser dans les corps HTTP) |

Ces gabarits servent aussi aux paramètres d'une étape « Outil ». Après un agent, `{{sortie.champ}}` lit **sa réponse** : pour le chiffre exact d'un [outil maison](outils-maison.md#reprendre-un-chiffre-exact-après-un-agent), écrivez `{{sortie:NomOutil:champ}}`, où `NomOutil` est le nom de l'étape « Outil ».

## Raccourcis

| Raccourci | Action |
|---|---|
| `Ctrl+K` | Palette de commandes |
| `Ctrl+1` … `Ctrl+9` | Aller aux rubriques (Studio, Dashboard, Suivi, Assistant, Connaissance, Paramètres, Outils, Métier, Environnements) |
| `Entrée` | Envoyer un message dans l'Assistant (`Maj+Entrée` : aller à la ligne) |
| `Ctrl+.` | Mode concentration : masquer le menu et les panneaux |
| `?` | Afficher les raccourcis |

## Fournisseurs

`openai`, `anthropic`, `gemini`, `ollama`, `claude_code`, `azure_openai`, `bedrock`, `vertex`.

## Fichiers

| Élément | Emplacement |
|---|---|
| Base de données | `%APPDATA%\dev.agentforge.app\agentforge.db` (Windows) |
| Sauvegardes | `sauvegardes/` à côté de la base |
| Clés API et secrets d'outils | Trousseau du système ; sur un serveur d'équipe, `secrets.enc` |
| Journal de l'application | `journaux/agentorium.log` (5 Mo, trois anciens fichiers) |
| Outils déposés en fichiers | `outils-deposes/`, ou le dossier `outils` de l'installation |
| Données des outils maison | `outils/donnees/` à côté de la base (les sauvegardes de la base ne les contiennent pas) |
| Conversations de l'Assistant | Dans la base |

## Outils de l'Assistant constructeur

`platform_overview`, `create_agent`, `update_agent`, `create_skill`, `create_pipeline`, `add_agent_to_pipeline`, `link_agents`, `set_pipeline_mode`, `describe_pipeline`, `open_in_studio`, `propose_tool` (propose un [outil maison](outils-maison.md), inactif).

## Outils d'agent : confiance, tables, extérieur

| Outil | Rôle |
|---|---|
| `test_data_create` | fabriquer un [jeu d'essai fictif](predire.md#jeu-dessai-fictif) à partir d'une table |
| `model_train`, `model_predict` | apprendre un modèle sur une table, puis [prédire et expliquer](predire.md#prédire-et-expliquer) |
| `a2a_send`, `a2a_result` | appeler un [agent extérieur](securite.md#agents-extérieurs-a2a) inscrit par un administrateur |
| `desktop_…` | lire une fenêtre, cliquer et saisir dans une [application du poste](securite.md#applications-du-poste) permise (Windows) |

## Variables dans la consigne d'un agent

`date`, `heure`, `agent`, `role`, `modele`, `pipeline`.

## Limites à connaître

| Quoi | Valeur |
|---|---|
| Fichiers joints à un lancement ou à un message | 10 fichiers, 20 Mo chacun (réglable jusqu'à 300 Mo), 350 Mo en tout |
| Sous-agents par agent | 0 à 8 |
| Instances par pipeline | 200 |
| Éléments d'un lien « Pour chaque élément » | 50 |
| Tours d'une revue, d'une boucle, d'un dialogue | 1 à 20, 3 au départ |
| Pipelines en parallèle | 4 au départ, 1 à 32 |
| Espace libre minimal pour lancer à la main | 3 Go |
| Renvois au travail d'un contrat de livraison | 2 |
| Seuil de l'autonomie qui se gagne | 40 accords de suite au départ, de 5 à 1 000 |
| Table d'un jeu d'essai ou d'une prédiction | fichier CSV de 80 Mo ; base de type table : 200 000 lignes |
| Lignes dont la réponse est connue, pour apprendre un modèle | 200 au moins |
| Cas semblables gardés par un modèle de prédiction | 2 000 lignes |
