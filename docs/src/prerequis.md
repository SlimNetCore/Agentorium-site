# Prérequis

Cette page dit ce qu'il faut réunir **avant** d'installer Agentorium chez un client : la machine, le réseau, les comptes et les clés. Elle sert de liste de préparation ; l'installation elle-même est décrite dans les pages suivantes.

## La machine

| Élément | Ce qu'il faut |
|---|---|
| Système | Windows 64 bits, Linux, ou macOS (Apple Silicon et Intel). Aucun paquet n'est produit pour Windows sur processeur ARM. |
| Composant d'affichage (Windows) | **WebView2**. Il est déjà présent sur les Windows récents ; sinon l'installateur le télécharge, ce qui demande un accès à Internet. Sur un poste sans Internet, installez WebView2 avant Agentorium. |
| Espace disque | Comptez large : la plateforme **refuse de lancer une exécution sous 3 Go libres**. Le moteur Docker, s'il est installé, occupe à lui seul plusieurs Go (voir plus bas). |
| Droits | L'installateur `-setup.exe` s'installe pour l'utilisateur courant, sans droits d'administrateur. L'activation de WSL pour Docker, elle, demande un administrateur. |

La version minimale de Windows et la mémoire nécessaire ne sont pas fixées par le produit : validez-les sur un poste type du client avant un déploiement large.

> **Avertissement à l'installation.** Les paquets ne sont pas signés. Windows et macOS peuvent afficher un avertissement au premier lancement de l'installateur : prévenez les utilisateurs, ou faites valider le paquet par l'équipe sécurité du client.

## Le réseau

### Ce que la plateforme appelle (sortie)

Seuls les services réellement utilisés sont contactés.

| Usage | Adresses |
|---|---|
| Modèles Anthropic | `api.anthropic.com` |
| Modèles OpenAI | `api.openai.com` |
| Modèles Google Gemini | `generativelanguage.googleapis.com` |
| Azure OpenAI | `<ressource>.openai.azure.com` |
| Amazon Bedrock | `bedrock-runtime.<région>.amazonaws.com` |
| Google Vertex AI | `aiplatform.googleapis.com` ou `<région>-aiplatform.googleapis.com`, et `oauth2.googleapis.com` |
| Ollama (modèles locaux) | `localhost:11434`, rien ne sort de la machine |
| Claude Code (abonnement) | le trafic est celui de l'outil `claude` lui-même |
| Installation du moteur Docker | `dl-cdn.alpinelinux.org`, puis le registre d'images utilisé |
| Connecteurs, selon l'usage | GitHub, GitLab, Jira, Confluence, Slack, Microsoft Teams, la recherche web |

### Ce que la plateforme écoute (entrée)

| Programme | Adresse par défaut | À savoir |
|---|---|---|
| Application de bureau | `127.0.0.1:4517` | Réception des webhooks, sur la machine seulement. Si le port est déjà pris, les webhooks ne fonctionnent pas et seule une ligne du journal le signale. |
| Serveur d'équipe | `127.0.0.1:8788` | Pour l'ouvrir au réseau, voir [Installer le serveur d'équipe](installation-serveur.md). |
| Application de chat exportée | `127.0.0.1:8787` | |

Rien n'est ouvert au réseau par défaut : chaque programme n'écoute que sur la machine tant que vous ne le décidez pas.

### Proxy et certificats d'entreprise

- **Passerelle de modèles.** Chaque fournisseur a un champ « URL du proxy (facultatif) » : c'est l'adresse d'une passerelle qui **remplace** celle du fournisseur (un portail d'API interne, par exemple). Une adresse en `http://` n'est admise que vers la machine ou le réseau local.
- **Proxy HTTP du poste.** La plateforme s'appuie sur les réglages de proxy et sur le magasin de certificats du système. Ce fonctionnement n'a pas été essayé derrière un proxy d'entreprise réel : **faites un essai sur un poste du client** (page [Bilan de santé](exploitation.md#le-bilan-de-santé)) avant de généraliser.

## Docker : nécessaire ou non ?

Docker n'est **pas** nécessaire pour créer des agents, des pipelines et les lancer. Il l'est pour :

- les **outils maison** (vos propres scripts Python, exécutés dans un conteneur) ;
- les **tests en bac à sable** lancés par les agents ;
- l'option **« Commandes dans un conteneur »**, qui enferme les commandes des agents.

Sous Windows, Agentorium installe **son propre moteur Docker**, dans une distribution WSL dédiée. Docker Desktop n'est ni requis ni utilisé. Il faut pour cela que WSL 2 soit autorisé sur le poste (virtualisation active, pas de blocage par stratégie de groupe) et un administrateur pour l'activer la première fois. Sous Linux et macOS, installez Docker vous-même.

## Les modèles d'IA

Il faut au moins **un** moyen d'appeler un modèle :

| Fournisseur | Ce qu'il faut préparer |
|---|---|
| Anthropic, OpenAI, Google Gemini | une clé d'API |
| Azure OpenAI | une clé et l'adresse de la ressource ; le « modèle » est le nom du déploiement |
| Amazon Bedrock | une clé d'API Bedrock et la région |
| Google Vertex AI | le fichier JSON d'un compte de service et l'emplacement |
| Ollama | Ollama installé sur la machine et un modèle téléchargé ; aucune clé |
| Claude Code (abonnement) | l'outil `claude` installé et connecté sur le poste de chaque utilisateur |

Voir [Les fournisseurs de modèles](providers.md) pour le détail.

## Pour un serveur d'équipe

En plus de ce qui précède :

- une machine serveur (Linux conseillé) et un **nom de domaine** si le serveur est joint depuis d'autres machines ;
- un moyen de servir en **HTTPS** : le proxy Caddy fourni, qui obtient le certificat tout seul, votre propre proxy, ou le [HTTPS intégré au serveur](reseau-et-chiffrement.md#https), avec votre certificat ou un certificat créé sur place ;
- le choix de la base : **SQLite** (par défaut, rien à installer) ou **PostgreSQL** avec l'extension `pgvector` pour les bases de connaissance ;
- trois secrets à générer : le jeton d'installation, la clé maîtresse et, si le serveur est ouvert au réseau, la clé d'API.

## Liste de préparation

- [ ] Poste type du client validé (système, espace disque, WebView2).
- [ ] Adresses sortantes autorisées pour les fournisseurs retenus.
- [ ] Proxy et certificats essayés sur un poste réel.
- [ ] Décision prise sur Docker, et WSL 2 autorisé si besoin.
- [ ] Clés d'API ou comptes de modèles disponibles.
- [ ] Pour une équipe : serveur, domaine, base et secrets prêts.
