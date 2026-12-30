# Première configuration

Une fois l'application installée, cette page passe en revue les réglages à faire avant de confier la plateforme à ses utilisateurs. Tout se trouve dans **Connecteurs & Paramètres**. Le champ « Chercher un réglage » retrouve une rubrique par son nom.

Sur un espace d'équipe, ces réglages sont réservés aux administrateurs.

## Le plan de l'écran

| Groupe | Rubriques |
|---|---|
| **Modèles d'IA** | Fournisseurs et clés, Tarifs, Audio et vidéo |
| **Connexions** | Connexions des agents, Jira, GitLab, GitHub, Confluence, « Slack, Teams, webhook », Serveurs MCP |
| **Agents** | Dossier de travail, Programmes et Docker, Accès aux dossiers, Tests en bac à sable, Accès web, Garde-fous généraux, Politique de l'espace, Journal d'audit vers un outil de sécurité, Mention IA, Quotas et autonomie |
| **Espace** | Bilan de santé, Équipe, Espace disque, Fichiers, Sauvegardes, Télémétrie |
| **Application** | Affichage, Notifications, Arrière-plan |

## 1. Les modèles

**Modèles d'IA** → **Fournisseurs et clés**. Pour chaque fournisseur utilisé : la clé, **Enregistrer**, puis **Tester la connexion**.

| Fournisseur | À renseigner |
|---|---|
| Anthropic, OpenAI, Google Gemini | la clé d'API |
| Ollama | rien ; l'adresse par défaut est `http://localhost:11434/v1` |
| Claude Code | rien ici : l'outil `claude` doit être installé et connecté sur le poste |
| Azure OpenAI | la clé et l'« Adresse de la ressource » ; le modèle est le nom du déploiement |
| Amazon Bedrock | la clé et la « Région AWS » (vide : `us-east-1`) |
| Google Vertex AI | le fichier JSON du compte de service et l'« Emplacement » (vide : `global`) |

Le champ « URL du proxy (facultatif) » sert à passer par une passerelle interne à la place de l'adresse du fournisseur.

Si un modèle n'apparaît pas dans une liste, le crayon « Saisir un nom de modèle à la main » permet de l'écrire.

## 2. Le dossier de travail

**Agents** → **Dossier de travail**. C'est là que les agents lisent et écrivent leurs fichiers.

- Champ vide : le dossier `workspace` de l'application.
- Pour travailler sur un projet existant : indiquez son dossier.
- Gardez l'option **« Un sous-dossier par exécution »** quand plusieurs exécutions peuvent tourner en même temps : elles ne se mélangent pas.

Un dossier placé sur un chemin réseau ne peut pas être utilisé avec Docker.

## 3. Docker

À faire seulement si vous utilisez les outils maison, les tests en bac à sable ou les commandes en conteneur.

Sous Windows : **Espace** → **Bilan de santé**, bouton **« Installer Docker »** ou **« Activer WSL et installer Docker »**.

1. Si WSL n'est pas activé, Windows demande une autorisation d'administrateur.
2. Un redémarrage de Windows peut être demandé ; l'installation reprend seule au lancement suivant de l'application.
3. Comptez quelques minutes et environ 500 Mo.

Le moteur démarre à la demande et s'arrête avec l'application.

## 4. Ce que les agents ont le droit de faire

Ces réglages sont détaillés dans [Sécurité et confidentialité](securite.md). Les valeurs de départ sont prudentes :

| Réglage | Valeur de départ |
|---|---|
| Programmes que les agents peuvent lancer | une liste de base ; tout programme absent est refusé |
| Commandes dans un conteneur | éteint |
| Docker pour les agents | éteint |
| Tests en bac à sable | éteint |
| Accès web | éteint |
| Demandes d'accès à un dossier | permises, chaque demande attend une réponse |
| Masquage des secrets | actif |
| Masquage des données personnelles | éteint |

Décidez au minimum : les programmes à ajouter, l'accès web, et le masquage des données personnelles.

## 5. Les limites

**Agents** → **Quotas et autonomie**.

| Réglage | Valeur de départ | Effet |
|---|---|---|
| Pipelines exécutés en parallèle | 4 | au-delà, une exécution attend une place ; pris en compte au prochain démarrage |
| Jetons max par exécution | 0 = illimité | l'exécution s'arrête, « Reprendre » reste possible |
| Coût max par exécution en $ | 0 = illimité | idem |
| Répétitions du même appel avant intervention | 8 | évite qu'un agent tourne en rond |
| Sous-agents | 2 niveaux, 4 en même temps | |

Fixez un **coût maximal par exécution** avant d'ouvrir la plateforme à d'autres : c'est le garde-fou le plus simple contre une exécution qui s'emballe. Un pipeline peut avoir son propre budget, dans sa fenêtre « Mode d'exécution ».

## 6. Les connexions

**Connexions** : Jira, GitLab, GitHub, Confluence, serveurs MCP, selon ce que les agents doivent atteindre. Voir [Skills, connaissance et connecteurs](skills-knowledge.md).

**Slack, Teams, webhook** : la carte « Notifications vers un canal » annonce les fins d'exécution et les validations en attente dans un canal. Bouton **Envoyer un essai** pour vérifier.

## 7. Vérifier

**Espace** → **Bilan de santé** → **Lancer le bilan**. En une vingtaine de secondes, sans consommer de jetons, il contrôle les modèles, Docker, les programmes, les connexions et l'espace disque, et propose une réparation pour ce qui ne va pas.

Passez ensuite à la [liste de contrôle de mise en service](mise-en-service.md).
