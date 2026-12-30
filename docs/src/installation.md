# Installer le poste

Cette page décrit l'installation de l'application de bureau, son premier lancement, et où elle range ses données. Vérifiez d'abord les [prérequis](prerequis.md).

## Installer l'application

Les paquets vous sont remis par l'éditeur : demandez-les depuis la page [Contact](../contact.html).

| Système | Fichier |
|---|---|
| Windows | `Agentorium_x.y.z_x64-setup.exe` (conseillé) ou `.msi` |
| Linux | `.AppImage`, `.deb` ou `.rpm` |
| macOS | `.dmg` (Apple Silicon et Intel) |

Sous Windows :

1. Lancez `Agentorium_x.y.z_x64-setup.exe`. Si Windows affiche un avertissement (le paquet n'est pas signé), choisissez d'exécuter quand même.
2. Suivez l'assistant, qui est en anglais. L'installation se fait pour l'utilisateur courant, sans droits d'administrateur.
3. Lancez **Agentorium** depuis le menu Démarrer.

Un second lancement n'ouvre pas une deuxième application : il ramène la fenêtre déjà ouverte au premier plan.

## Premier lancement

Sur une installation neuve, le Studio affiche **« Bienvenue dans Agentorium »** et un parcours en trois étapes. Tout se fait sur cette page ; **Modifier** rouvre une étape déjà passée.

### 1. Connecter un modèle

1. Cliquez sur votre fournisseur : Claude (abonnement), Anthropic, OpenAI, Google Gemini ou Ollama. **Autre** ouvre les réglages, pour Azure, Bedrock ou Vertex.
2. Collez la clé si le fournisseur en demande une, puis cliquez sur **Vérifier la connexion**. Un refus s'affiche tout de suite, avec sa raison.
3. Gardez le modèle proposé ou choisissez-en un autre, puis **Continuer**.

Plus tard, les clés se gèrent dans **Connecteurs & Paramètres** → **Modèles d'IA** → **Fournisseurs et clés**.

Cas sans clé :

- **Ollama** : installez Ollama et téléchargez un modèle (`ollama pull qwen2.5-coder`).
- **Claude Code** : connectez-vous une fois dans un terminal (`claude`, puis `/login`). Agentorium utilise ensuite l'abonnement par cet outil. La vérification contrôle que l'outil est installé ; la connexion au compte n'est vérifiée qu'au premier lancement.

Les clés sont rangées dans le **trousseau du système** (Gestionnaire d'identification de Windows, Trousseau de macOS, Secret Service de Linux). Elles ne sont écrites ni dans la base, ni dans les exports, ni dans les sauvegardes.

### 2. Choisir une équipe

Cliquez sur un modèle prêt à l'emploi. **Rédacteur et relecteur** est fait pour un premier essai : deux agents, aucun outil. Vous avez déjà une équipe ? **Importer** ouvre un paquet Agentorium, **Pipeline vide** part de zéro. Vous pouvez aussi ouvrir l'**Assistant** et décrire l'équipe voulue.

### 3. Lancer

Une consigne d'exemple est déjà écrite ; changez-la si vous voulez, puis cliquez sur **Lancer et regarder**. L'équipe est créée, le Studio s'ouvre et les agents s'animent. **Ouvrir sans lancer** crée seulement l'équipe. Voir [Le Studio](studio.md).

### Le guide « Premiers pas »

Une fois ce parcours quitté, un bandeau **Premiers pas** reste affiché en haut de la fenêtre tant que quatre étapes ne sont pas faites. Chacune se coche seule, d'après l'état réel de l'application :

1. **Connecter un modèle** : une clé est enregistrée, ou un agent utilise Ollama ou Claude Code.
2. **Créer un pipeline** : le bouton ouvre les modèles prêts à l'emploi.
3. **Lancer une exécution** : depuis le Studio, bouton « Lancer ».
4. **Lire le suivi** : ouvrez le suivi une fois qu'une exécution existe.

Si la clé enregistrée est refusée, le bandeau l'indique et propose **Corriger la clé**. La croix masque le bandeau ; pour le revoir, ouvrez la palette (`Ctrl+K`) et choisissez **Afficher le guide de premiers pas**.

## Où sont mes données ?

Tout est dans le dossier de données de l'application, **séparé du programme**. Sous Windows : `%APPDATA%\dev.agentforge.app\`.

| Élément | Contenu |
|---|---|
| `agentforge.db` | la base : agents, pipelines, historique, réglages, connaissances |
| `sauvegardes\` | les copies de la base (voir [Exploitation](exploitation.md#sauvegardes)) |
| `workspace\` | le dossier de travail par défaut des agents ; `runs\` contient un dossier par exécution |
| `journaux\` | `agentorium.log` et ses trois fichiers précédents |
| `outils\` | les données et la construction des outils maison |
| `skills\` | les fichiers des skills |
| `moteur-docker\` | le disque du moteur Docker de la plateforme (Windows) |
| `tmp\` | les fichiers joints, le temps d'un lancement |

Ce dossier ne peut pas être déplacé pour l'application de bureau. Ce qui se déplace, c'est le **dossier de travail** des agents : voir [Première configuration](premiere-configuration.md#2-le-dossier-de-travail).

> Le dossier `sauvegardes\` est sur le même disque que la base. Recopiez-le régulièrement ailleurs.

## Garder l'application active en arrière-plan

Dans **Connecteurs & Paramètres** → **Application** → **Arrière-plan**, l'interrupteur « Garder l'application active en arrière-plan » lance Agentorium à l'ouverture de session et le laisse tourner quand la fenêtre est fermée. C'est ce qui permet aux planifications et aux déclencheurs de fonctionner sans fenêtre ouverte.

Avec ce réglage, fermer la fenêtre ne quitte pas l'application : pour l'arrêter, utilisez l'icône de la zone de notification, puis **Quitter**.

## Lancer depuis les sources

Pour les développeurs. Prérequis : [Rust](https://rustup.rs), [Node.js](https://nodejs.org) 20 ou plus, et les [prérequis Tauri](https://tauri.app/start/prerequisites/) du système.

```powershell
cd ui
npm ci
cd ..
./ui/node_modules/.bin/tauri dev
```

L'interface est servie sur `http://localhost:1420`. Ouverte dans un navigateur simple, elle utilise des données simulées, utiles pour travailler sur l'interface ; la vraie application utilise la base locale et les vrais modèles.

## Et ensuite

- [Première configuration](premiere-configuration.md) : dossier de travail, Docker, droits des agents.
- [Liste de contrôle de mise en service](mise-en-service.md).
