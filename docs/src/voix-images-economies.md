# Voix, images, économies et consignes

Tout ce qui suit est **éteint au départ** et se règle par un administrateur, dans **Connecteurs & Paramètres**, groupe **Modèles d'IA**.

## Voix dans les chats

Carte **Voix, images et consignes** → « Conversation vocale dans les chats ». Les boutons de la voix apparaissent dans l'Assistant, le chat des bases de connaissance et les applications exportées. La voix est transcrite par le moteur choisi dans **Audio et vidéo** (tant que rien ne transcrit, le micro reste caché).

Deux boutons : la **dictée** (micro) écrit vos paroles dans la zone de saisie, que vous relisez avant d'envoyer ; la **conversation vocale** (personne qui parle) envoie et lit la réponse, comme décrit ci-dessous. Dans une application exportée, ils s'appellent « Dicter » et « Parler ».

- **Lecture au fil de la réponse** : la réponse est lue phrase par phrase pendant qu'elle s'écrit, avec une voix installée sur le poste. Les voix en ligne du navigateur, qui envoient le texte à leur éditeur, ne servent que si l'administrateur les admet.
- **Couper la parole** : parlez pendant la lecture ou la réponse. La lecture se tait ; dans le chat, la réponse en cours est arrêtée et votre nouvelle question part. L'Assistant, lui, finit son action et votre message attend son tour. Dire « stop » arrête sans rien envoyer. Avec des haut-parleurs forts, il peut falloir parler plus fort qu'eux : un casque évite cela.

- **Pas encore essayée avec de vrais services** : faites un essai avec le vôtre avant de vous y fier.

### Dictée {#dictée}

À côté du bouton de conversation, un bouton micro sert à dicter : un clic pour parler, un second pour terminer. Le texte s'écrit dans la zone de saisie, à la suite de ce qui y est déjà ; **rien n'est envoyé**, vous relisez puis vous envoyez. La dictée apparaît avec la conversation vocale (même réglage, même moteur de transcription).

### La barre de son et la langue parlée {#langue}

Pendant la dictée comme pendant la conversation, une barre de son défile au-dessus de la zone de saisie : ses traits prennent la couleur d'accent quand le niveau dépasse le seuil du silence. S'ils restent colorés alors que vous vous taisez, le bruit de fond empêche de détecter la fin de la phrase : cliquez pour terminer vous-même.

À côté, **Langue parlée** annonce votre langue au moteur de transcription. Par défaut, c'est celle de l'interface, et le choix est gardé sur le poste. **Détection automatique** reste possible, mais le moteur local met environ deux fois plus de temps. Parler une autre langue que celle choisie donne un texte traduit ou incorrect, et en conversation il part aussitôt.

### Qui transcrit : moteur local ou service externe {#transcription}

Dans **Audio et vidéo**, deux choix. Le même réglage sert à la voix et à l'indexation des enregistrements et vidéos des bases de connaissance.

**Moteur local** (par défaut). La plateforme fournit le moteur : cliquez sur **Installer**. Il télécharge une fois le programme `whisper-server` (projet whisper.cpp, depuis GitHub) et un modèle (depuis Hugging Face), chacun vérifié par son empreinte. Ensuite tout marche sans Internet, et le son ne quitte pas la machine qui transcrit (depuis un autre poste, il va du navigateur à votre serveur). Le moteur ne démarre qu'au moment de transcrire, n'écoute que sur cette machine et s'arrête après dix minutes sans usage.

| Modèle | Téléchargement | Durée pour 6 s de parole (portable à 4 cœurs) | Pour |
|---|---|---|---|
| Léger (base), par défaut | environ 70 Mo | 3 à 4 s | dicter et poser des questions |
| Précis (small) | environ 200 Mo | environ 13 s | les machines rapides, ou les enregistrements à indexer quand la justesse compte plus que le temps |

La langue est reconnue toute seule.

- **Fichiers audio et vidéo** : sans `ffmpeg`, le moteur local ne lit que wav, mp3, flac et ogg. Avec `ffmpeg`, tous les formats courants.
- **Applications exportées** : le moteur et le modèle installés partent avec l'application. Si elle tourne sur un autre système que la plateforme, installez-y le programme avec `agentorium-serve --installer-voix`. Aucun programme n'est publié pour Mac : une application exportée depuis Windows ou Linux et posée sur un Mac a besoin d'un service externe (exportez-la depuis un Mac pour l'éviter).
- **Docker** : les images de la plateforme contiennent déjà le programme ; « Installer » n'ajoute que le modèle.
- **Poste sans Internet** : déposez le programme et ses bibliothèques dans un dossier désigné par `AGENTORIUM_VOICE_ENGINE_DIR`, et le modèle (`ggml-small-q5_1.bin` ou `ggml-base-q5_1.bin`) dans `voix/modeles/` du dossier des données.
- **Windows** : le programme a besoin des bibliothèques « Visual C++ » de Microsoft, présentes sur la plupart des postes.

**Service externe** compatible OpenAI (`/audio/transcriptions`) : OpenAI, Groq, ou un service sur votre réseau. Le son y est envoyé. Une installation qui en avait déjà réglé un le garde.

### Voix en direct {#voix-en-direct}

Option à part, éteinte par défaut et **payante** : un second bouton relie le micro à un modèle qui écoute et répond sans attendre (interface « Realtime » d'OpenAI ou compatible). Réglez l'adresse, le modèle, la voix et la clé d'API sur la même carte. Pour vos documents et vos données, ce modèle pose la question au chat de la plateforme : la réponse s'affiche à l'écran, est relue par la passerelle de sécurité, puis lui est rendue pour qu'il la dise.

À savoir avant de l'allumer : le son du micro part **tel quel** chez le fournisseur, il ne peut pas être masqué ; en mode strict de la passerelle, rien ne part. Depuis un autre poste, le navigateur n'ouvre le micro que si le serveur est en HTTPS. Dans une application exportée, la clé se donne par la variable `AGENTORIUM_SECRET_VOICE_LIVE_API_KEY`.

## Lecture d'images par les agents

Même carte → « Lecture d'images par les agents ». Les agents reçoivent l'outil `image_view` et peuvent lire les images du dossier de travail, dont celles jointes au lancement. Il faut un modèle capable de voir.

## Payer moins

Carte **Économies sur les appels aux modèles**.

- **Cache de réponses** : une demande identique (même modèle, même consigne, mêmes messages) reprend la réponse déjà reçue, sans nouvel appel.
- **Envoi différé à prix réduit** : l'agent marqué « différé » passe par les envois groupés d'OpenAI ou d'Anthropic, moins chers, avec une réponse qui peut prendre jusqu'à une heure. Au-delà, la demande est annulée et l'appel échoue. Ne convient pas à un chat.

## Amélioration des consignes

Carte **Voix, images et consignes** → « Amélioration automatique des consignes ». Dans la fenêtre **Évaluation** d'un pipeline, une campagne compare la consigne d'un agent à des réécritures proposées par un modèle, sur votre jeu d'évaluation, et présente la mieux notée. **Rien n'est remplacé sans votre accord.** Chaque essai coûte une exécution complète du jeu.

## Budget par pipeline

**Politique de l'espace** (serveur d'équipe) → « Budgets du mois, par membre, par groupe et par pipeline ». Un pipeline qui a atteint son budget ne tourne plus jusqu'au mois suivant, quel que soit le membre qui le lance.
