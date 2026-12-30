# Les fournisseurs de modèles

| Fournisseur | Identifiant | Authentification | Remarques |
|---|---|---|---|
| **OpenAI** | `openai` | clé API | Modèles GPT |
| **Anthropic** | `anthropic` | clé API | Modèles Claude |
| **Google Gemini** | `gemini` | clé API | Modèles Gemini |
| **Ollama** | `ollama` | aucune | Modèles locaux, gratuits, hors ligne |
| **Claude Code** | `claude_code` | abonnement Claude, via la CLI `claude` | Utilise votre abonnement au lieu d'une clé API |
| **Azure OpenAI** | `azure_openai` | clé de la ressource Azure | Modèles OpenAI dans votre abonnement Azure |
| **Amazon Bedrock** | `bedrock` | clé d'API Bedrock | Claude, Nova, Llama, Mistral… dans votre compte AWS |
| **Google Vertex AI** | `vertex` | compte de service Google Cloud | Gemini et modèles partenaires dans votre projet Google Cloud |

## Clés API

Saisissez-les dans **Connecteurs & Paramètres → Modèles d'IA → Fournisseurs et clés** : choisissez le fournisseur, collez la clé, **Enregistrer**, puis **Tester la connexion**.

Sur un poste, elles sont rangées dans le **trousseau du système** ; sur un serveur d'équipe, dans un fichier chiffré du serveur. Elles n'apparaissent ni dans la base, ni dans les exports, ni dans les journaux.

Le champ **URL du proxy (facultatif)**, pour Anthropic, OpenAI, Gemini et Ollama, remplace l'adresse du fournisseur par celle d'une passerelle interne.

## Choisir le modèle d'un agent

La liste des modèles vient du fournisseur. Si le modèle voulu n'y est pas, le crayon **« Saisir un nom de modèle à la main »** permet de l'écrire ; la saisie libre s'ouvre toute seule quand la liste est indisponible.

Dans **Comportement**, sur la fiche de l'agent :

- **Modèle de secours (si le fournisseur est en panne)** : après les nouveaux essais, l'agent est relancé une fois sur ce modèle.
- **Modèle léger** : un modèle moins cher du même fournisseur, pour le plan et les résumés d'historique.

## Les tarifs

Les modèles connus ont un prix public intégré ; quand aucun tarif n'est réglé, le coût affiché est une **estimation**, marquée ≈. Dans **Modèles d'IA → Tarifs**, indiquez vos propres prix : un préfixe de nom de modèle, le prix en entrée et en sortie par million de jetons. Le préfixe le plus long l'emporte.

## Fournisseurs de cloud (Azure, AWS, Google Cloud)

Pour les entreprises qui veulent que les appels restent dans leur propre contrat de cloud (facturation, région, engagements sur les données). Le réglage se fait dans **Connecteurs & Paramètres → Fournisseurs et clés**.

| Fournisseur | Clé | Second réglage | Modèle à saisir dans un agent |
|---|---|---|---|
| **Azure OpenAI** | clé de la ressource (portail Azure → « Clés et point de terminaison ») | **adresse de la ressource**, obligatoire : `https://ma-ressource.openai.azure.com` | le nom de votre **déploiement** |
| **Amazon Bedrock** | clé d'API Bedrock (console AWS → Bedrock → « Clés d'API ») | **région**, par ex. `eu-west-3` (vide : `us-east-1`) | l'identifiant Bedrock du modèle ou du profil d'inférence, par ex. `eu.anthropic.claude-…` |
| **Google Vertex AI** | contenu du fichier JSON d'un **compte de service** (rôle « Utilisateur Vertex AI ») | **emplacement**, par ex. `europe-west1` (vide : `global`) | `éditeur/modèle`, par ex. `google/gemini-2.5-flash` |

À savoir :

- Azure et Vertex ne donnent pas la liste de vos déploiements : le nom du modèle se saisit à la main. Bedrock donne sa liste quand la clé l'autorise.
- Un déploiement Azure porte le nom que vous lui avez donné : s'il ne ressemble à aucun modèle connu, ajoutez-le dans **Tarifs** pour voir les coûts.
- Avec Bedrock, la réponse arrive d'un bloc (pas d'affichage mot à mot dans le chat). Pour Claude et Nova, les instructions, les outils et le début de la conversation sont mis en cache : ils sont relus à prix réduit aux tours suivants.
- Sur un serveur ou dans une application exportée, sans trousseau : variables `AZURE_OPENAI_API_KEY` et `AGENTORIUM_AZURE_OPENAI_URL` ; `BEDROCK_API_KEY` et `AGENTORIUM_BEDROCK_URL` (région ou adresse) ; `VERTEX_API_KEY` (le **chemin** du fichier JSON, ou son contenu) et `AGENTORIUM_VERTEX_URL` (emplacement).

## Claude Code (abonnement)

Le fournisseur `claude_code` lance la commande `claude -p` en arrière-plan. Prérequis :

1. Installer Claude Code et se connecter une fois (`claude` dans un terminal).
2. Vérifier que la commande `claude` est dans le `PATH`.
3. Choisir un nom de modèle complet (par ex. `claude-sonnet-5-5`) ; les alias courts dépendent de votre version de la CLI.

Les outils de la plateforme sont exposés à la CLI par un protocole texte (`<tool_calls>[…]</tool_calls>`). Une erreur « Failed to authenticate » signifie que la CLI n'est pas connectée.

Sur un **espace d'équipe**, le serveur ne peut pas utiliser l'abonnement d'un membre par lui-même : l'exécution passe par l'application de bureau du membre qui la lance, qui doit rester ouverte. Ce fournisseur n'est pas proposé pour l'Assistant de l'espace.

## Ollama (modèles locaux)

Rien ne sort de la machine. En contrepartie, un agent sur Ollama ne peut ni déléguer à un autre agent, ni créer de sous-agents, ni poser de question à l'utilisateur.

## Choisir un modèle

- **Tri, extraction, reformulation** : petit modèle ou Ollama.
- **Raisonnement, code complexe, orchestration** : grand modèle.
- **Revue** : un modèle *différent* de celui qui écrit donne souvent de meilleurs retours.

Le bouton **Modèle** du Studio change tout un pipeline d'un coup ; le bouton **Tester** d'un agent ouvre le banc d'essai, qui compare des modèles sur votre consigne ; **Conseils** signale ce qui coûte.
