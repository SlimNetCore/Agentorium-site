# Sécurité et confidentialité

Cette page décrit ce qui protège les données et la machine : ce qui est masqué avant de partir vers un modèle, ce que les agents ont le droit de faire, qui a accès à quoi, et ce qui est gardé en trace. Elle dit aussi, à chaque fois, **ce que la protection ne couvre pas**.

Sauf mention contraire, les réglages sont dans **Connecteurs & Paramètres**, groupe **Agents**.

## Les garde-fous : masquer ou bloquer

### Le réglage général

Rubrique **Garde-fous généraux**. Il vaut pour toute la plateforme et s'applique tout de suite, sans redémarrage.

| Interrupteur | Effet | Au départ |
|---|---|---|
| **Masquer les secrets** | clés d'API, jetons, mots de passe, clés privées | actif |
| **Masquer les données personnelles** | e-mails, téléphones, IBAN, cartes bancaires, numéros de sécurité sociale, dates de naissance, adresses postales, noms précédés d'une civilité | éteint |
| **Mode strict : bloquer au lieu de masquer** | l'envoi est refusé au lieu d'être nettoyé | éteint |
| **Motifs propres** | vos propres expressions régulières, une par ligne | vide |

Une donnée masquée est remplacée par une mention du type « [masqué : e-mail] » et l'appel continue. En mode strict, l'appel est refusé et l'agent reçoit un message qui dit quelle donnée a été détectée.

### Les réglages fins

Dans la même rubrique, un administrateur règle la passerelle en détail. Tout ce qui suit est éteint au départ.

| Réglage | Effet |
|---|---|
| **Genres** | sous chaque interrupteur, chaque genre de donnée se décoche (« adresse IP », « nom »…). Au survol d'un genre : son explication et des exemples réellement masqués |
| **Masquer les suites aléatoires** | masque toute longue suite de lettres et de chiffres qui a l'air tirée au hasard, même sans mot pour l'annoncer. Attrape les clés inconnues ; attrape aussi des identifiants techniques sans danger |
| **Déjouer les contournements** | les caractères invisibles ou ressemblants sont remis à plat ; un texte en base64 est décodé et examiné |
| **Dictionnaire de l'entreprise** | vos propres termes, un par ligne (clients, projets, codes internes), masqués où qu'ils apparaissent, sans tenir compte des majuscules |
| **Lire les images jointes** | le texte d'une capture d'écran ou d'un scan joint à l'Assistant est lu sur le poste (Windows). Une image qui montre une donnée protégée n'est pas montrée au modèle |
| **Ne pas masquer vers un modèle de ce poste** | ce qui part vers un modèle installé sur le poste (Ollama sur « localhost ») n'est plus masqué, chat et indexation : la donnée ne quitte pas la machine. L'envoi reste noté au journal des sorties. Une autre machine du réseau et les fournisseurs extérieurs restent protégés, comme les règles propres à un pipeline ou à une base |

Un mot de passe tapé de façon courante (« mot de passe : … », « mdp = … ») est masqué avant l'envoi, et la personne en est prévenue : avis sous la réponse, pastille dans l'Assistant, cloche des alertes.

### Les secrets tapés à l'écran {#secrets-tapés}

Dans l'**Assistant** et le **chat des bases de connaissance**, un mot de passe, une clé ou un jeton que vous tapez est remplacé **avant d'être affiché, envoyé ou enregistré** (titre de la conversation compris), tant que « Masquer les secrets » est actif. En mode strict, le message est refusé. « pwd MOT » et « mdp MOT », sans « : » ni chiffre, sont reconnus quand le mot finit la ligne.

À savoir : la reconnaissance suit des motifs, un secret écrit d'une façon inhabituelle peut passer. Les messages enregistrés avant cette fonction gardent leur texte : supprimez les conversations concernées.

### Le détecteur local

Les règles ordinaires reconnaissent des **formes** : un e-mail, un numéro. Le **Détecteur local** ajoute un modèle installé sur le poste (Ollama), qui relit ce que les personnes écrivent et repère ce qui n'a pas de forme fixe : les noms écrits sans titre, les adresses, la santé et les rémunérations.

- L'adresse d'Ollama est celle du poste ou du réseau privé : une adresse extérieure est refusée.
- Le modèle désigne des passages du texte : rien d'inventé n'est masqué.
- **Vos propres genres** : ce qu'il doit aussi repérer, avec un nom et une phrase de description (douze au plus), par exemple « matricule ».
- Deux cases : relire aussi les consignes des agents et les résultats des outils (plus sûr, mais chaque envoi attend le modèle local) ; **ne rien envoyer si l'IA locale ne répond pas**.

Un modèle local se trompe parfois : mesurez-le sur vos propres exemples avec le banc de mesure.

### Les documents confidentiels

**Protéger les documents confidentiels** : un administrateur marque un document (PDF, bureautique, texte). Le document est lu une fois sur le poste, puis effacé : seules des empreintes illisibles sont gardées, jamais son texte. Ensuite, tout passage qui en reprend quelques mots de suite est masqué avant l'envoi à un modèle.

- **Longueur d'un passage** : de 3 à 10 mots significatifs, 5 au départ. Plus court : plus strict, mais des expressions courantes peuvent être masquées. Un passage plus court que cette longueur n'est pas reconnu. Le choix vaut pour les documents marqués ensuite.
- **Reconnaître aussi les passages reformulés** : un modèle d'indexation local (bge-m3 est conseillé) compare le sens des phrases. La **ressemblance exigée** se règle : plus bas, plus de reformulations sont reconnues, mais une phrase ordinaire sur le même sujet peut être masquée.

### Le banc de mesure

Au bas de la rubrique, le **Banc de mesure** applique votre réglage à vos propres exemples et montre ce qui est masqué et ce qui reste en clair. Un jeu enregistré est rejoué tout seul après chaque mise à jour de l'application : l'historique montre si la nouvelle version détecte mieux ou moins bien.

### Où le masquage s'applique

| Ce qui sort | Traitement |
|---|---|
| Tout ce qui part vers un modèle : messages, résultats et arguments d'outils | masqué, ou refusé en mode strict |
| L'indexation des bases de connaissance et la génération d'images | même filtre |
| Les arguments des outils qui sortent du poste : web, navigateur des agents (adresse ouverte, texte tapé dans une page), Jira, GitHub, GitLab, serveurs MCP, agents extérieurs, outils maison avec réseau | masqués, ou refusés en mode strict |
| L'étape HTTP d'un pipeline, vers l'extérieur du réseau privé | adresse et corps masqués, ou refusés |
| Notifications, réponses Slack et Teams, télémétrie | masquées, jamais refusées |
| Les résultats des outils | masqués et inscrits au journal d'audit |

Seule exception : le réglage « Ne pas masquer vers un modèle de ce poste », quand un administrateur l'a allumé.

### Ce que le masquage ne couvre pas

- **Les images, l'audio et la vidéo** ne sont pas analysés. Ils sont notés au journal des envois, et refusés en mode strict. Seule exception : le texte des images jointes à l'Assistant, quand « Lire les images jointes » est allumé. La [voix transcrite par le moteur local](voix-images-economies.md#transcription) ne quitte pas la machine : le mode strict ne la bloque pas.
- **Le trafic réseau d'un outil maison** : seuls ses arguments sont filtrés, pas ce que son propre code envoie.
- **L'étape HTTP vers le réseau privé ou la machine** part telle quelle ; ses en-têtes ne sont jamais masqués.
- **Les arguments de `shell_run` et de `git_push`** ne passent pas par ce filtre.
- **La détection repose sur des formes connues.** Une donnée personnelle écrite d'une façon inhabituelle peut passer. Ajoutez vos propres motifs ou votre dictionnaire pour les identifiants maison (numéro de dossier, matricule), et allumez le [détecteur local](#le-détecteur-local) pour les noms et les adresses.
- **Mode strict sans rien de coché** : il ne bloque rien.

### Par pipeline et par instance

Dans le Studio, bouton **Garde-fous** :

- les mêmes interrupteurs, pour ce pipeline. Ce que le réglage général impose est verrouillé : un pipeline peut être plus strict, pas moins ;
- la section **Outils** : chaque outil est **Libre**, soumis à **Accord**, ou **Interdit** ;
- l'onglet **Journal d'audit**.

Avec une instance sélectionnée, le même bouton règle les garde-fous de cette instance. **Ils remplacent ceux du pipeline** pour ses exécutions : une instance peut donc être moins stricte que son pipeline. Le réglage général et la politique de l'espace, eux, s'appliquent toujours.

### La connaissance

- **Connaissance & Chat** → **Confidentialité** : les mêmes interrupteurs pour le chat des connaissances et son export, et le journal des accès. Ils **s'ajoutent** au réglage général : éteints ici, ils n'annulent rien de ce qu'il impose. L'indexation et les agents d'un pipeline qui cherchent dans une base ne suivent pas cette fenêtre, mais le réglage général (et, pour un agent, les garde-fous de son pipeline).
- **Base sensible** : dans la fiche d'une base, la case « Base sensible (santé, données personnelles) : ne jamais l'envoyer à un modèle distant ». Seuls les agents sur un modèle local (Ollama, sur la machine) peuvent alors l'interroger.

### Voir ce qui a été masqué

**Suivi des agents** → bouton **Sorties**, ou l'onglet **Sorties** d'une exécution :

- **Récapitulatif des masquages** : date, action, genre de donnée, agent, modèle, source. La valeur elle-même n'est jamais gardée.
- **Envois** (administrateurs) : chaque envoi tel qu'il est parti. « Voir avant masquage » montre l'original, gardé chiffré pendant 7 jours ; « Masquer désormais » ajoute le texte choisi aux motifs généraux.

Les envois des outils et des connecteurs n'y figurent pas encore, sauf ceux vers un [agent extérieur](#agents-extérieurs-a2a).

## La politique de l'espace

Rubrique **Politique de l'espace**. Elle s'impose à tous les pipelines.

| Champ | Effet |
|---|---|
| **Modèles autorisés** | seuls ces modèles peuvent être utilisés (vide : tous) |
| **Outils interdits partout** | l'outil est refusé dans tous les pipelines |
| **Outils soumis à accord partout** | chaque appel attend l'accord d'une personne |
| **Consignes cachées dans ce que lisent les outils** | « Avertir l'agent » (par défaut), « Retenir le résultat » ou « Ne rien faire » |
| **Étape « HTTP » vers le réseau de l'entreprise** | « Autoriser » (par défaut) ou « Refuser » : l'étape HTTP d'un pipeline ne peut plus joindre la machine ni une adresse privée |
| **Budgets du mois, par membre et par groupe** (équipe) | une fois le budget épuisé, les exécutions sont refusées |

> **Accord ou interdit ?** En **mode autonome**, et dans toute application exportée, les accords sont donnés automatiquement. Pour qu'un outil ne serve vraiment jamais, mettez-le dans « Outils interdits partout ».

La détection des consignes cachées reconnaît des tournures connues, en français et en anglais ; elle ne remplace pas la prudence sur les sources lues par les agents.

L'étape HTTP sert souvent à appeler un service interne : elle reste donc ouverte par défaut. Sur un serveur d'équipe, où toute personne qui modifie un pipeline choisit l'adresse appelée, préférez « Refuser » si votre réseau contient des services sans mot de passe. L'adresse où un serveur en nuage remet ses propres clés (`169.254.169.254`) est refusée dans tous les cas.

## Ce que les agents peuvent lancer

### Les commandes

L'outil `shell_run` n'exécute qu'**une commande à la fois**, sans enchaînement ni redirection, et seulement un programme autorisé.

Rubrique **Programmes et Docker**, carte « Programmes des agents » :

- **Toujours permis** : la liste de base.
- **Programmes ajoutés** : saisissez un nom, puis **Autoriser**. Un programme absent de cette page est refusé, même s'il est installé.
- Ne peuvent jamais être ajoutés : les interpréteurs, les outils de suppression, de réseau et de système.

Par défaut, ces commandes s'exécutent **sur la machine**, dans le dossier de travail.

Les chemins donnés à une lecture simple (`cat`, `type`, `ls`, `dir`…), à `git`, ou à `gh` pour publier un fichier restent dans ce dossier : un chemin qui en sort est refusé, qu'il s'écrive avec `..`, en entier (`C:\…`), avec une variable (`%USERPROFILE%`), avec des accolades ou par un lien. Lancée depuis un sous-dossier, une commande peut remonter avec `..` jusqu'au dossier de travail, pas plus haut. Les options qui font lancer un autre programme à la commande le sont aussi.

Chaque mot est vérifié tel que le programme le recevra. Sont donc refusés, avec ce qu'il faut écrire à la place : sous Windows, un `^` hors des guillemets ; sous Linux et macOS, un joker ou des accolades qui donneraient une option ; partout, un espace inhabituel (insécable, par exemple) hors des guillemets. Avec `gh`, l'action vient juste après `gh` (`gh pr view 12 --repo équipe/projet`), et aucune commande ne peut afficher votre jeton.

> **Ce que ces règles ne font pas.** Elles arrêtent une commande détournée, pas un programme : un script que l'agent écrit puis lance peut lire tout ce que votre compte peut lire. Pour l'en empêcher, activez les conteneurs, ci-dessous.

### Commandes dans un conteneur

Même carte, éteint au départ. Une fois actif, les commandes de construction et de test tournent dans un conteneur jetable qui ne voit **que le dossier de travail**.

- « Réseau dans le conteneur » : actif par défaut, pour télécharger les dépendances.
- « Image imposée » : facultatif.
- `git`, `gh`, les lectures simples et les programmes ajoutés restent sur la machine. Ils s'appellent alors par leur nom seul (`git`, pas `./git`).

C'est le réglage à activer quand les agents compilent ou testent du code que vous ne maîtrisez pas.

**Git en mode conteneur.** Git a besoin de vos identifiants : il reste sur la machine. Or un programme du conteneur peut écrire dans le dépôt. Pour qu'il ne revienne pas sur la machine par là :

- les crochets du dépôt ne sont jamais lancés, contrôles d'avant commit compris ;
- un dépôt dont la configuration peut lancer un programme ou détourner une connexion est refusé, avec la ligne en cause (un assistant d'identifiants muni d'options, par exemple). Si cette ligne est de vous, mettez-la dans votre configuration personnelle : `git config --global` ;
- un dossier qui renvoie vers un autre dépôt de la machine est refusé ;
- un dépôt distant s'écrit `https://…` ou `git@…` : un dossier de la machine est refusé ;
- les sous-modules ne sont ni récupérés ni mis à jour : faites-le vous-même ;
- `git push` d'un dépôt Git LFS est refusé, car Git LFS envoie ses fichiers par un crochet : faites cet envoi vous-même.

Il faut Git 2.31 ou plus récent. Un crochet écrit par un programme du conteneur reste dans le dossier : relisez `.git/hooks` avant d'y utiliser Git à la main.

### Docker pour les agents

Même carte, éteint au départ. Les agents peuvent alors lancer `docker`, avec des refus : mode privilégié, réseau de l'hôte, accès au moteur, montages hors du dossier de travail, envoi d'images. L'interface le dit elle-même : **c'est un garde-fou, pas un bac à sable**.

Un fichier compose est lu en entier et chaque option est comparée à une liste permise. Une option hors de la liste, un chemin qui contient une variable ou un fichier qui ne se lit pas font refuser la commande ; le message nomme l'option.

- Un chemin s'écrit avec `/` : une barre inversée est refusée. Un fichier compose choisi avec `-f` s'écrit `./dossier/compose.yml` ; ce qui ressemble à une adresse est refusé.
- Le nom d'une image commence en toutes lettres. Une variable est permise pour le registre, la fin du nom et la version : `${REGISTRE}/mon-app-${MODE}:${VERSION}`.
- Un fichier d'environnement peut fixer le nom du projet et les profils, pas désigner d'autres fichiers compose ni un autre moteur.
- La vérification se fait juste avant le lancement : un conteneur déjà lancé qui voit le dossier de travail peut changer un fichier à cet instant.

### Tests en bac à sable

Rubrique **Tests en bac à sable**. « Autoriser les agents à exécuter des tests » leur donne l'outil `run_tests` : un conteneur jetable, **sans réseau**, limité en mémoire et en durée.

### Accès aux dossiers

Rubrique **Accès aux dossiers**. Un agent peut demander à lire un dossier hors de son dossier de travail. La demande propose **Toujours**, **Cette session** ou **Refuser**.

- L'accès est en **lecture seule**.
- L'agent peut lire tout le contenu du dossier, mots de passe compris : n'accordez que des dossiers de projet.
- Ne peuvent jamais être partagés : un disque entier, le dossier personnel entier, les dossiers de clés (`.ssh`, `.aws`…), les données de l'application.
- Sur un espace d'équipe, seul un administrateur accorde un accès.

**Étiquettes de confidentialité.** Dans la même rubrique, un dossier peut porter une étiquette :

| Étiquette | Effet |
|---|---|
| **Interdit aux agents** | aucun agent ne le reçoit |
| **Modèles locaux seulement** | seul un agent dont le modèle tourne sur ce poste (Ollama) le reçoit : son contenu ne part pas chez un fournisseur |

L'étiquette vaut pour tout le contenu du dossier, passe avant un accord déjà donné, et interdit de partager un dossier qui le contient. Elle vaut aussi pour le dossier de travail d'un agent, et pour une base de connaissance indexée depuis ce dossier : « modèles locaux seulement » la rend sensible, « interdit aux agents » la ferme à tout agent.

### Documents venus de l'extérieur

Un PDF joint, indexé ou ouvert par un agent est lu par un programme à part, qui n'a aucune de vos clés. Il est arrêté au-delà de 1 Go de mémoire ou s'il n'avance plus : voir [Lecture des PDF](skills-knowledge.md). Les documents Office sont limités à 100 Mo de texte une fois décompressés.

### Accès web

Rubrique **Accès web**, éteint au départ. « Autoriser les agents à lire des pages web », et une clé Brave Search pour la recherche. Les adresses locales et privées sont toujours refusées.

### Applications du poste

*Paramètres → Applications du poste*, réservé à l'administrateur, éteint par défaut. Sous Windows, un agent peut
alors piloter des applications installées sur le poste, avec les outils `desktop_windows`, `desktop_open`,
`desktop_read`, `desktop_click`, `desktop_type`, `desktop_key` et `desktop_screenshot`.

- L'agent lit une fenêtre comme un lecteur d'écran : le nom des boutons, des champs et des textes, numérotés. Il ne
  « voit » pas l'image ; une capture est enregistrée dans le dossier de travail, pour vous.
- Il ne touche que les applications que vous listez (le nom du programme : `notepad`, `excel`…). Chaque clic et
  chaque saisie vérifient à qui appartient l'endroit visé.
- Les champs de mot de passe ne sont ni lus ni remplis.
- Les consoles et les outils du système (`cmd`, `powershell`, le terminal, l'éditeur du registre, l'explorateur…) ne
  peuvent pas être permis : ils donneraient à l'agent ce que les règles des commandes lui refusent.
- Ces outils n'existent ni sur un serveur d'équipe sans écran, ni dans une application exportée.

Mettez ces outils sous accord humain (*Politique de l'espace*) tant que vous n'avez pas vu l'agent s'en servir : un
clic dans un logiciel de gestion peut valider une écriture.

### Agents extérieurs (A2A)

*Paramètres → Agents extérieurs*, réservé à l'administrateur. Vous inscrivez des agents d'autres plateformes qui
parlent le protocole A2A : un nom, une adresse, ce qu'ils savent faire, un jeton d'accès s'il en faut un (gardé dans
le trousseau, jamais réaffiché). Vos agents reçoivent alors `a2a_send` (envoyer une demande et attendre la réponse)
et `a2a_result` (relire une demande encore en cours).

- Un agent ne parle qu'aux agents inscrits : il ne choisit jamais une adresse lui-même.
- Ce qui part passe par la passerelle, comme ce qui part vers un modèle, et paraît dans le journal des sorties.
- Dans l'autre sens, un pipeline à déclencheur webhook peut répondre au protocole A2A ; sur le serveur d'équipe
  comme sur le poste, cette écoute se fait sur la machine seulement (127.0.0.1) : exposez-la par votre proxy.

### Serveurs MCP

Un serveur MCP donne des outils à vos agents, et ce qu'il annonce peut changer sans prévenir. *Paramètres → Serveurs MCP* :

- **Empreinte des outils** : elle est retenue au premier usage. Si le serveur annonce ensuite d'autres outils, d'autres descriptions ou d'autres paramètres, les agents n'en reçoivent plus aucun tant qu'un administrateur n'a pas accepté le changement. L'anomalie apparaît dans les diagnostics.
- **Outils autorisés** : une liste facultative par serveur. Les autres outils, y compris ceux que le serveur ajouterait plus tard, ne sont pas donnés aux agents.
- **Descriptions piégées** : la description d'un outil qui tente de donner des ordres au modèle est retenue.
- Les serveurs arrivés avec un paquet importé attendent une approbation.

## La validation humaine

| Où | Ce que ça fait |
|---|---|
| Un lien **Validation** entre deux agents | l'exécution s'arrête et attend |
| Sur un agent, « Actions à faire confirmer » | l'agent demande avant ces actions |
| Garde-fous du pipeline, outil en **Accord** | chaque appel de cet outil attend |
| Politique de l'espace, « Outils soumis à accord partout » | idem, dans tous les pipelines |

Les demandes arrivent dans **Validations**. Selon le cas : **Autoriser**, **Autoriser pour la session**, **Refuser**, ou **Approuver** une étape, après l'avoir modifiée si besoin. Un rejet renvoie l'agent au travail avec vos remarques.

Sur un espace d'équipe, il faut être **Opérateur** au moins pour répondre.

Quand un accord est toujours donné, la plateforme peut proposer à un administrateur de lever la demande, et la remet après un avis négatif : voir [Autonomie qui se gagne](confiance.md#autonomie-qui-se-gagne). Chaque accord, donné ou refusé, est inscrit dans le [dossier de preuve](confiance.md#dossier-de-preuve) de l'exécution.

**Le mode autonome** (Studio → **Mode** → **Harnais** → « Mode autonome ») accorde les validations tout seul. Le budget, les limites de tours et les règles des commandes restent en vigueur ; les demandes d'accès à un dossier attendent toujours une personne. Une application exportée est toujours autonome.

## Comptes et droits

Les comptes n'existent que sur un [serveur d'équipe](installation-serveur.md). Rubrique **Équipe**, carte « Espace d'équipe ».

- **Quatre rôles** : Lecteur, Opérateur, Éditeur, Administrateur.
- **Par membre** : changer le rôle, réinitialiser le mot de passe (ses sessions se ferment), désactiver, exporter ses données, l'effacer.
- **Mots de passe** : 10 caractères au moins. Cinq échecs bloquent la connexion quinze minutes.
- **Double authentification** : chaque membre peut l'activer dans la carte « Espace d'équipe ». Un code à six chiffres, lu dans une application d'authentification, est alors demandé après le mot de passe. Téléphone perdu : un administrateur la retire pour ce membre, qui se reconnecte avec son mot de passe puis la réactive.
- **Sessions** : fin après 7 jours sans usage, 30 jours au plus.
- **Connexion d'entreprise (SSO)** : OpenID Connect. Seuls les membres et les invités peuvent entrer, sauf si l'annuaire crée les comptes.
- **Annuaire d'entreprise** : correspondance entre groupes de l'annuaire et rôles, et tenue des comptes par SCIM.

### SAML 2.0

Carte **SAML** (Équipe). Indiquez l'adresse de connexion, l'identifiant et le certificat de votre fournisseur d'identité, et l'adresse publique du serveur. Donnez-lui en retour l'identifiant et l'adresse de réception affichés (ou `…/api/team/saml/metadata`). La réponse doit être **signée** ; les assertions chiffrées ne sont pas prises en charge (la liaison HTTPS les protège).

### LDAP (Active Directory, OpenLDAP)

Carte **LDAP** (Équipe). Adresse `ldaps://…`, compte de recherche, base de recherche. La page de connexion propose alors « Identifiant de l'annuaire ». Le mot de passe est vérifié par l'annuaire et n'est pas conservé ; une liaison en clair vers une autre machine est refusée.

Comme avec le SSO, seuls les membres et les invités entrent, sauf si l'annuaire crée les comptes. Ces deux connexions ont été essayées avec des réponses et un annuaire simulés : faites un essai avec votre fournisseur avant de l'ouvrir à tous.

### Réserver un pipeline

Dans le Studio, bouton **Accès** (administrateurs). Cochez les groupes ou les membres, puis **Enregistrer**. Pour les autres, le pipeline n'existe plus : ni dans la liste, ni dans les exécutions, ni dans l'activité. **Ouvrir à tous** lève la restriction.

> Un membre à qui au moins un pipeline est caché **ne peut plus utiliser l'Assistant**, tant que la restriction existe.

## Les secrets

| Installation | Où sont les clés |
|---|---|
| Poste | trousseau du système, propre au compte |
| Serveur d'équipe | fichier `secrets.enc`, chiffré avec la clé maîtresse |
| Application exportée | variables d'environnement ; sous Windows, `cles.bat` les garde chiffrées pour le compte et le poste |

- Un **paquet exporté** ne contient jamais de clé ni de jeton.
- Une **sauvegarde** ne contient pas les clés : sur une autre machine, il faut les ressaisir.
- Les **variables des serveurs MCP** sont chiffrées dans la base, avec une clé gardée dans le coffre. Elles sont à ressaisir sur une autre machine.
- **La base n'est pas chiffrée tant que vous ne le demandez pas** (voir [HTTPS et chiffrement](reseau-et-chiffrement.md)) ; les autres fichiers du dossier de données restent à protéger par le système.

## Les journaux

| Journal | Contenu | Où le lire |
|---|---|---|
| **Journal d'audit** | chaque appel d'outil : date, agent, outil, arguments masqués, résultat, durée | Studio → Garde-fous → « Journal d'audit », avec export CSV |
| **Activité** (équipe) | connexions et refus, invitations, changements de droits, lancements, validations, créations et suppressions ; jamais le contenu | menu **Activité** |

Les deux sont gardés **un an**.

**Vers un outil de sécurité.** Rubrique **Journal d'audit vers un outil de sécurité** : l'adresse d'un collecteur en https et l'en-tête attendu. Les événements partent toutes les minutes, à compter de l'activation. « Télécharger le journal (30 jours) » donne un fichier d'une ligne JSON par événement, limité aux 5 000 derniers appels d'outils et aux 2 000 dernières actions.

## La télémétrie

Rubrique **Télémétrie** (groupe Espace). **Éteinte au départ.** Rien n'est envoyé à l'éditeur : les traces partent uniquement vers le collecteur OpenTelemetry que vous indiquez.

Chaque exécution terminée donne une trace : agents, outils, durées, statuts, modèle, jetons, coût, titre de l'exécution, nom du pipeline, et les messages d'erreur. L'option « Joindre le contenu » ajoute les consignes et les résultats, masqués.

## Ce qu'il faut savoir avant de s'engager

- Les paquets d'installation **ne sont signés que si un certificat est fourni** à la publication (voir [Signature](signature-et-mises-a-jour.md)).
- HTTPS est **éteint au départ** : activez-le sur le serveur, ou mettez un proxy devant.
- Les commandes des agents tournent sur la machine tant que « Commandes dans un conteneur » est éteint.
- Le masquage est une aide, pas une garantie : pour des données qui ne doivent pas sortir, utilisez un modèle local et une base marquée sensible.
