# L'Assistant (chat)

La rubrique **Assistant** est un chat avec un agent intégré à la plateforme. Il joue deux rôles :

1. **Assistant de travail**, comme un harnais de développement : il répond à vos questions, lit les fichiers de l'espace de travail, exécute des commandes autorisées, cherche sur le web.
2. **Constructeur de pipelines** : si vous décrivez une équipe, il **crée les agents, les skills et les liens**, règle le mode, vérifie le résultat, puis **ouvre le pipeline dans le Studio**.

## Utilisation

1. Choisissez le **fournisseur** et le **modèle** en haut (obligatoire).
2. Écrivez votre demande (Entrée pour envoyer, Maj+Entrée pour aller à la ligne).
3. Pendant que l'assistant travaille, sa réponse s'écrit au fil de l'eau et chaque action apparaît sous forme de carte (« Création d'un agent », « Liaison des agents »…) ; un clic sur une carte montre ses arguments et son résultat. Le bouton *Arrêter* interrompt. Si vous écrivez pendant qu'il travaille, votre message est mis **en file d'attente** (grisé, avec « retirer ») et part à la fin de son tour. La file est propre à la conversation et survit à un changement de rubrique (le message part quand vous revenez sur la conversation) ; elle est perdue si vous rechargez la page.
4. À la fin, un bouton **Ouvrir « Nom » dans le Studio** apparaît ; avec l'option *Ouvrir le pipeline construit* (activée par défaut), le Studio s'ouvre tout seul.

## Sur un petit modèle local {#petit-modèle-local}

Avec un modèle d'Ollama qui tourne sur la machine, l'Assistant n'envoie que les outils et les conseils utiles au message en cours ; les autres restent à sa portée. La demande est ainsi beaucoup plus courte et tient mieux dans le contexte par défaut d'Ollama. Les modèles en ligne, ceux d'Ollama « cloud » compris, reçoivent la demande complète.

Quand Ollama a chargé le modèle avec moins de 8 192 jetons de contexte, l'écran de l'Assistant le dit et explique comment l'agrandir : une longue conversation ou un gros résultat peut dépasser cette place.

## Conversations

Les conversations sont enregistrées **par l'application ou le serveur**, pas par le navigateur : la colonne de gauche liste vos conversations (recherche, renommage, suppression). *Nouvelle conversation* en démarre une autre sans perdre les précédentes ; le titre est tiré du premier message. L'assistant se souvient des derniers échanges de la conversation en cours. Vous pouvez fermer la page pendant qu'il travaille : sa réponse est enregistrée et vous la retrouvez à la réouverture.

Sur un espace d'équipe, chaque membre ne voit **que ses propres conversations** dans cette rubrique. Attention : une demande à l'Assistant est aussi une exécution, qui apparaît dans le *Suivi des agents* comme les autres exécutions de l'espace (avec ce qui lui a été demandé) ; ne lui confiez pas ce que vos collègues ne doivent pas lire. L'ancienne conversation gardée dans le navigateur est reprise automatiquement comme première conversation.

## Une conversation par pipeline

Dans le panneau Assistant du Studio, une conversation est rangée avec le pipeline affiché. Un bandeau le rappelle : « Conversation sur « … » ». Ranger n'est pas tout y rapporter : l'Assistant ne lit et n'analyse ce pipeline que si votre demande le **désigne** (voir ci-dessous).

- Changer de pipeline affiche la conversation de ce pipeline, ou une page blanche s'il n'en a pas encore.
- La conversation de l'autre pipeline continue en arrière-plan. Elle ne reçoit rien de ce que vous écrivez ici.
- « L'Assistant travaille sur « … » » signale un travail en cours ailleurs ; un clic y retourne.
- Quand ce travail finit, une notification l'annonce. L'écran ne change pas tout seul.
- Une conversation rattachée agit librement sur son pipeline et ses agents. Pour modifier ou lancer un autre
  pipeline, ou l'agent d'un autre pipeline, la plateforme vous demande d'abord votre accord, même en mode
  « Accepter les modifications ». En mode autonome, sans personne pour répondre, l'action est refusée.
- Ce que la conversation a créé elle-même, et un agent qui n'est dans aucun pipeline, restent libres.

- Une demande de **création** (« crée un nouveau pipeline… ») part de zéro. Une fois le pipeline créé, la conversation le suit : « ajoute un agent » parle de lui, et le panneau l'ouvre dans le Studio.

Limites : une conversation ouverte depuis l'écran Assistant sans désigner de pipeline reste générale et n'a pas ce verrou. Seul le pipeline est retenu, pas l'instance. Les messages mis en file d'attente partent quand leur conversation est de nouveau affichée.

## Ce qui accompagne votre message {#ce-qui-accompagne-votre-message}

Le pipeline ouvert dans le Studio n'est joint que si vous le désignez : son nom, `@`, ou « ce pipeline », « cet agent », « ici ». Une **pastille** au-dessus de la saisie montre ce qui partira, avec l'instance affichée quand il y en a.

- La croix de la pastille le retire pour ce message.
- **+ ce pipeline** le joint d'un clic quand votre phrase ne le désigne pas.
- Quand l'Assistant ne sait pas de quel pipeline ou agent vous parlez, il le demande et propose les réponses en boutons.

**Nouveau sujet.** Dans une conversation déjà commencée, si vous demandez à créer un pipeline ou si vous en nommez un autre, l'Assistant propose **Envoyer à part** : le message ouvre une nouvelle conversation, sans l'historique de celle-ci, donc avec moins de jetons dépensés. Vous pouvez l'ignorer et envoyer normalement. Ce repérage se fait sur les mots de la phrase : il peut manquer un changement de sujet dit autrement.

## Modes : qui décide des modifications

Chaque conversation a un **mode**, choisi en haut de la page (modifiable à tout moment, même pendant un tour) :

| Mode | Ce que fait l'Assistant |
|---|---|
| **Demander** | Avant chaque modification (créer un agent, un skill ou un pipeline, ajouter un agent, relier, changer le mode d'un pipeline), une carte vous montre ce qu'il veut faire et ses arguments : **Autoriser**, **Refuser** (avec une raison facultative que l'Assistant lira) ou **Autoriser tout dans cette conversation** (passe la conversation en « Accepter »). Un refus ne crée rien et l'Assistant en est informé. Lire (inventaire, description d'un pipeline) ne demande rien. |
| **Accepter les modifications** | Il construit et modifie seul. Il demande quand même avant de **lancer, arrêter ou relancer** une exécution, avant une **suppression**, et avant de toucher aux réglages sensibles : options et outils d'un agent, skills, programmes autorisés, Docker, accès web, garde-fous, serveurs MCP. |
| **Plan seulement** | Il lit et propose, **sans aucun outil qui modifie** : ni agents ou pipelines, ni fichiers, commandes ou git. Il décrit ce qu'il ferait et attend votre accord. |

Par défaut, une conversation d'**équipe** démarre en « Demander » ; en **local**, en « Accepter ». Les conversations créées avant cette version sont en « Accepter ». Passer en « Accepter » pendant qu'une demande attend ne la résout pas : répondez-lui, ou utilisez « Autoriser tout ». Passer en « Plan seulement » pendant un tour refuse les modifications suivantes.

Sur un espace d'équipe, **seul le membre dont l'Assistant travaille répond à ses demandes d'accord**, change le mode de sa conversation ou annule ses tours.

## Annuler un tour

Sous chaque réponse qui a créé ou modifié quelque chose, **Annuler ces changements (N)** liste les changements puis remet la plateforme comme avant ce tour : ce que l'Assistant a créé (agents, skills, pipelines) est supprimé, la structure d'un pipeline qu'il a modifié est restaurée. Un tour ne s'annule qu'une fois.

Ce que quelqu'un d'autre a changé depuis n'est **jamais écrasé** : l'élément est laissé tel quel et le compte rendu le signale (par exemple un agent créé par l'Assistant puis ajouté par un collègue dans son pipeline, ou un pipeline complété depuis). Le journal garde l'état d'avant, jamais de secret.

**Ce que l'annulation ne couvre pas** : les fichiers écrits et les commandes lancées par l'Assistant, la disposition des nœuds dans le Studio, et un pipeline que l'Assistant a **lancé**. Les corrections qu'il apporte aux outils et aux options d'un agent, aux skills et aux réglages, elles, s'annulent.

## Joindre du contexte : `@` et `/`

- **`@`** dans la zone de saisie ouvre la liste des agents, des pipelines et des bases de connaissance (flèches, Entrée ou Tab pour choisir). L'élément choisi devient une pastille sous le message ; l'Assistant reçoit son contenu en tête de sa consigne : pour un agent, son rôle, son modèle, ses outils et ses instructions ; pour un pipeline, ses agents et ses liens ; pour une base, les cinq extraits les plus proches de votre question. Un élément supprimé entre-temps est signalé à l'Assistant sans faire échouer l'envoi. Jamais de clé ni de secret dans ce qui est joint.
- **`/`** en tout début de message propose une vingtaine de commandes : `/aide`, `/etat`, `/nouveau` (créer un pipeline : `/nouveau trier mes e-mails`), `/expliquer`, `/optimiser`, `/auditer`, `/lancer`, `/instances`, `/reparer`, `/anomalies`, `/couts`, `/bases`, `/demander`, `/indexer`, `/outil`, `/attribuer`, `/skill`, `/analyser`, `/regler`, `/ouvrir`. Ce sont des modèles de message : la commande est remplacée par la demande complète avant l'envoi.
- Un message mis en file d'attente pendant que l'Assistant travaille part sans ses éléments joints.

## Barre d'état et résumé automatique

La barre sous la zone de saisie montre le modèle, le mode, les **jetons** et le **coût** de la conversation, et le **remplissage du contexte**. Le coût vient des tarifs réglés dans les paramètres ; sans tarif réglé, c'est une estimation au prix public du modèle, et « — » pour un modèle inconnu (jamais 0). La taille du contexte est une estimation (un jeton pour quatre caractères) et la fenêtre du modèle est estimée par famille (Claude 200 000, Gemini 1 000 000, GPT 128 000, autres 32 000).

Quand le contexte est plein à **70 %** et que la conversation compte plus de huit tours en attente, ou dès qu'elle en compte plus de vingt-quatre, l'Assistant **résume les anciens messages** avec le modèle de la conversation (une fois par envoi), garde les six derniers tels quels et enregistre le résumé dans la conversation. Si le résumé échoue, la conversation continue avec l'historique tronqué comme avant.

## Aperçu du pipeline en construction

Dès que l'Assistant crée un pipeline, y ajoute un agent ou le relie, un panneau **Aperçu** apparaît à droite (écrans assez larges) : le pipeline y est dessiné, de gauche à droite, et se met à jour à chaque action qui modifie quelque chose. Le bouton « Aperçu » de l'en-tête le masque ou le rouvre ; « Ouvrir dans le Studio » l'ouvre pour de bon. L'aperçu ne modifie rien. Si le pipeline visé a été supprimé, il l'indique au lieu d'afficher une erreur.

## Partager une conversation (équipe)

Sur un espace d'équipe, le bouton **Partager** de l'en-tête laisse vos collègues **lire** la conversation. Elle apparaît chez eux sous « Partagées avec moi » : ils la voient se dérouler (messages et actions du tour en cours, relus toutes les 3 secondes), sans pouvoir écrire, renommer, supprimer, annuler ni changer le mode. Ils ne voient pas le détail de vos changements. Cliquez de nouveau sur le bouton pour arrêter : la porte se ferme aussitôt.

Un collègue peut **« Reprendre à mon compte »** : il obtient sa propre copie (le texte des messages, sans les erreurs, ni tâche en cours, ni résumé) en mode « Demander ». L'Assistant y agit ensuite avec **ses** droits, jamais avec les vôtres.

## Joindre des fichiers

Le trombone, `Ctrl+V` ou un glisser-déposer joignent des fichiers au message : 10 au plus, 20 Mo chacun (réglable : Paramètres → Quotas et autonomie).

- Les **images** (png, jpg, gif, webp, 5 Mo au plus) sont montrées au modèle ; les six plus récentes sont gardées.
- Les autres fichiers sont cités sous forme de texte.
- On ne peut pas joindre de fichier pendant que l'Assistant travaille.

## L'Assistant à côté de n'importe quel écran

Un bouton rond, en bas à droite, ouvre l'Assistant à côté de l'écran en cours. Le panneau **s'élargit** en faisant glisser son bord (ou avec les flèches du clavier ; double-clic : largeur d'origine), et la largeur est gardée. Dans le Studio, chaque pipeline a sa conversation : changer de pipeline affiche la sienne, l'autre continue en arrière-plan.

## Ce que l'Assistant sait faire

| Domaine | Ce qu'il fait |
|---|---|
| **Lire** | l'inventaire de la plateforme, la description d'un pipeline, l'état d'une exécution, les anomalies, les coûts |
| **Construire** | créer et modifier des agents, des skills et des pipelines ; placer et relier des agents ; choisir le mode |
| **Régler** | les outils et les options d'un agent, les skills, et les réglages utiles à une réparation |
| **Outils maison** | proposer un outil et le modifier ; l'activation reste à une personne |
| **Exécuter** | lancer un pipeline ou un agent, y compris dans une instance, attendre la fin, diagnostiquer un échec, reprendre |
| **Montrer** | ouvrir un écran ou le pipeline construit dans le Studio |

Il ne saisit jamais de clé ni de mot de passe à votre place. Sur un espace d'équipe, il agit avec **vos** droits : certaines corrections sont réservées aux administrateurs.

Quand il crée un skill, il écrit lui-même son en-tête à partir du nom et de la description, et peut l'attribuer à un agent. Si un skill du même nom existe déjà, il le réutilise.

L'assistant **refuse** de créer un cycle de flux ; il propose alors une relation de boucle à la place.

## Bien formuler une demande

- Décrivez **les rôles** et **la façon dont ils collaborent** : « un rédacteur, un relecteur qui renvoie ses remarques jusqu'à approbation ».
- Précisez le **critère d'arrêt** pour les boucles : « jusqu'à ce que les tests passent ».
- Indiquez les **modèles** souhaités, sinon l'assistant utilise celui du chat.
- Vous pouvez affiner ensuite : « ajoute un agent qui traduit en anglais à la fin ».

> L'assistant crée des éléments dans votre base. Relisez le pipeline dans le Studio avant de le lancer, comme pour un pipeline fait à la main. L'export/sauvegarde permet de revenir en arrière.
