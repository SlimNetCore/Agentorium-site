# Skills, connaissance et connecteurs

## Skills

Un skill est un document (Markdown) qui explique **comment faire** quelque chose. Attachez-le à un ou plusieurs agents : son contenu est écrit dans leur consigne à chaque appel.

- **En-tête obligatoire.** Un skill commence par un en-tête (`---`) avec un `name` (64 caractères au plus) et une `description` (1 024 au plus), et, si besoin, `allowed-tools`. Sans en-tête, l'éditeur propose **« Ajouter le frontmatter »** ; un skill créé par l'Assistant le reçoit tout seul.
- **Taille.** Tant que les skills d'un agent tiennent en 16 000 caractères au total (environ 4 000 jetons), ils sont écrits en entier. Au-delà, seuls le nom et la description sont envoyés, et l'agent lit le reste quand il en a besoin.
- **Outils autorisés.** Si des skills déclarent des outils autorisés, l'agent est **limité** à la réunion de ces outils.
- **Raccourcir.** Dans le Studio, **Conseils** propose « Proposer une version courte » quand les skills d'un agent dépassent environ 3 000 jetons : vous comparez, puis « Remplacer par les versions courtes ».
- **Catalogue.** L'onglet **Skills** du Studio donne accès à un catalogue (skills officiels et annuaire public). Un skill importé arrive dans « À valider ».
- **Skills appris.** Après une exécution réussie d'au moins trois appels d'outils, la plateforme peut proposer un skill. Il attend dans « À valider » : approuvez ou rejetez. « Approuver automatiquement les skills appris » existe dans **Quotas et autonomie**, éteint au départ.

- **Statique** : écrit par vous (onglet *Skills* du Studio, avec un éditeur assisté).
- **Appris** : proposé automatiquement à partir d'exécutions réussies ; il reste *en attente* jusqu'à votre **approbation** ou votre rejet.
- **Importable / exportable** seul ou dans un paquet.

## Connaissance (RAG)

Dans **Connaissance & Chat**, indexez des dossiers ou documents : ils sont découpés et indexés localement. Les agents (et le chat) peuvent les interroger et citer leurs sources. La portée peut être « Agents choisis » ou « Toute une équipe (pipeline) ». L'indexation supporte de grands volumes avec suivi de progression. Pour une **table de plusieurs millions de lignes**, les vecteurs peuvent vivre dans PostgreSQL (pgvector), avec une source « table » lue par lots, reprise après arrêt et mises à jour incrémentales : voir [Grandes bases dans PostgreSQL](grandes-bases.md).

### Sources, indexation et bases sensibles

- **Neuf sources** : dossier, dépôt Git, Confluence, site web (profondeur 0 à 3, 100 pages par défaut, 500 au plus), GitHub, Jira, base SQL, serveur MCP, table.
- **Modèle d'indexation** : Ollama `nomic-embed-text` (par défaut, surtout conçu pour l'anglais), Ollama `bge-m3` (multilingue, dont le français ; 1,2 Go), OpenAI `text-embedding-3-small`, ou « Hash » (hors ligne, sans compréhension du sens). S'il manque dans Ollama, le formulaire propose de le télécharger. En changer vide l'index.
- **Base sensible** : la case « Base sensible (santé, données personnelles) : ne jamais l'envoyer à un modèle distant » la réserve aux agents sur un modèle local, et demande une indexation locale. Sur un espace d'équipe, seul un administrateur la règle.
- **Confidentialité** : le bouton du même nom règle le masquage et le mode strict pour les sources, et montre le journal des accès.
- **Base SQL : tables autorisées et colonnes jamais lues.** Toute lecture se fait en lecture seule.
  - Avec une liste de tables, une requête qui en nomme une autre est refusée, même dans un commentaire ou un texte entre apostrophes : la table du même nom dans un autre schéma, une vue matérialisée ou le catalogue de la base (PostgreSQL), une autre base du serveur (MySQL).
  - Une requête qui cite une colonne « jamais lue » est refusée. Avec `SELECT *`, sa valeur devient « [masqué] », même si une vue lui donne un autre nom ou calcule avec elle. `*` ne se combine alors pas avec `UNION`, `INTERSECT`, `EXCEPT` ni avec des colonnes renommées en bloc : nommez les colonnes à lire.
  - Dans ces deux cas sont refusées aussi les fonctions de PostgreSQL qui exécutent une requête donnée en texte (`query_to_xml`, `dblink`, `crosstab`…) et les statistiques que la base garde de ses colonnes (`pg_stats`), car elles en montrent des valeurs.
  - **Limite** : une fonction qui transforme une ligne entière (`row_to_json(t)` sur PostgreSQL), ou une fonction créée dans votre base, n'est pas reconnue. Pour une donnée très sensible, le plus sûr reste un compte de base de données qui n'a pas le droit de lire ces colonnes.
- **Contrôles par base** : questions restées sans réponse, doublons, et un jeu de questions pour mesurer la qualité des réponses.
- **Audio et vidéo** : leur indexation se règle dans **Modèles d'IA → Audio et vidéo**.

### Le chat de connaissance

Chaque réponse cite ses sources `[n]` ; cliquez un numéro pour retrouver l'extrait.

- **Arrêter** : coupe la réponse en cours côté serveur (le texte déjà reçu est conservé). Seul celui qui a posé la question peut l'arrêter.
- **Régénérer** (ou **avec plus de contexte**, 25 extraits au lieu de 10), **Modifier** une question envoyée (elle revient dans la zone de saisie, la suite est retirée), **Copier**, et 👍 / 👎 sur chaque réponse.
- **Bases interrogées** : quand l'agent a plusieurs bases, choisissez lesquelles interroger (toutes par défaut ; le choix est mémorisé par agent). Une base que l'agent n'a pas le droit d'interroger est ignorée.
- **Précision renforcée** : le modèle relit les extraits trouvés, écarte ceux qui n'aident pas et trie les autres. Plus précis, un peu plus lent ; désactivé par défaut. Si ce tri échoue, la question est traitée normalement.
- Les extraits voisins d'un même fichier sont fusionnés : le modèle lit un passage continu.
- **Exporter** : la conversation en fichier Markdown (questions, réponses, sources avec chemin et lignes, notes ; jamais les extraits de code).
- **Partager** (espace d'équipe) : la conversation devient lisible par les autres membres dans « Partagées avec moi » ; ils peuvent la **reprendre à leur compte** (copie), jamais l'écrire. Arrêter le partage la referme aussitôt.

Les conversations (30 au plus par agent et par membre, 2 Mo chacune) sont enregistrées côté application : chaque membre retrouve les siennes. En application locale, l'ancien historique est repris une fois ; sur un espace d'équipe il reste en place, sans propriétaire connu, et n'est pas repris.

### Ne répondre qu'avec une source {#sans-source}

Une recherche classe toujours des extraits, même quand la question n'a aucun rapport avec la base. Le modèle reçoit alors des extraits hors sujet et peut répondre de mémoire, avec assurance. Cette option coupe ce cas à la racine : **quand la question n'a aucun rapport avec la base, le modèle n'est pas appelé.** Le chat répond lui-même « Ce n'est pas dans les documents consultés », liste les extraits les plus proches à titre indicatif, et note la question dans les **questions sans réponse** de la base.

**L'allumer.** Dans la fenêtre d'une base (création ou modification), cochez **Ne répondre qu'avec une source**. Elle est éteinte au départ. La base porte alors la pastille « source exigée ». L'option suit la base dans une application exportée.

**Comment la plateforme décide.** Aucun modèle de langage n'intervient. Une fois par base, la plateforme mesure son **bruit de fond** : à quelle distance la base répond à vingt phrases de la vie courante, sans rapport avec elle (une recette, la météo, un résultat sportif). Une question est refusée seulement si deux signaux sont d'accord :

1. son meilleur extrait n'est pas plus proche que ce bruit de fond ;
2. aucun mot important de la question ne figure dans les extraits retenus ni dans leurs noms de fichiers.

Dans le doute, la question passe au modèle, comme sans l'option. La mesure est refaite quand le contenu de la base ou son modèle d'embedding change.

**Limites à connaître :**

- l'option arrête une question **hors sujet**, pas une question dans le sujet dont la réponse manque : celle-là passe au modèle, qui a pour consigne de dire qu'il ne sait pas ;
- sans effet sur une base de moins de 20 extraits, sur une question de suivi dans une conversation, quand vous avez choisi vous-même des extraits ou des fichiers, et quand l'agent a des outils à lui (il peut chercher ailleurs) ;
- une question sur la base elle-même (« combien de documents ? », « résume ce dossier ») n'est jamais refusée ;
- quand plusieurs bases sont interrogées, il faut que toutes aient l'option ;
- avec l'embedding « Hash » (sans modèle), la mesure est peu fiable : préférez un vrai modèle d'embedding.

### Surveillance des sources

Chaque base est tenue à jour depuis sa source, sans que vous ayez à cliquer sur « Indexer ». Le **mode** se choisit base par base dans le panneau de connaissance (liste **Mode**) :

- **Surveillance permanente** (par défaut, y compris pour les bases existantes) : l'application relit la source à intervalle régulier, que la base serve ou non.
  - **Dossier et dépôt Git** : vérifiés toutes les 20 secondes.
  - **Sources distantes** (site web, Confluence, GitHub, Jira, base SQL, serveur MCP) : vérifiées toutes les 15 minutes par défaut. L'intervalle se règle par base, de 1 minute au minimum à 24 heures.
- **Vérification à l'usage** : la source n'est vérifiée qu'au moment où la base sert, et la demande attend la fin de la mise à jour.
  - **Quand** : avant la réponse du chat (plateforme, application de chat, widget), avant une recherche par l'API (`/api/search`), et une fois avant le premier agent d'une exécution de pipeline, pour toutes les bases de ses agents (de nouveau à la reprise d'une exécution ; une tâche confiée à un seul agent vérifie ses bases). Lister les fichiers d'une base ne déclenche rien.
  - **À chaque usage** : dossier, dépôt Git, GitHub, Jira, Confluence, base SQLite, et base PostgreSQL ou MySQL dotée d'une requête de contrôle.
  - **Au plus une fois par intervalle** : site web, base SQL sans requête de contrôle, serveur MCP. L'intervalle vaut 15 minutes par défaut ; le choix **À chaque usage** les vérifie à chaque fois (en surveillance permanente, ce choix compte pour 1 minute).
  - La première indexation d'une base et le remplacement après un changement de source restent faits tout de suite, en arrière-plan, quel que soit le mode. Ensuite, une base en vérification à l'usage n'est plus jamais relue tant qu'elle ne sert pas.
  - **Quota d'API** : en vérification à l'usage, des questions anonymes répétées posées au robot web (chat public ou widget d'une application exportée) peuvent consommer le quota d'API d'une source distante : GitHub, Jira et Confluence sont vérifiés à chaque question. Si le chat est ouvert au public, préférez la surveillance permanente pour ces sources, et un intervalle plutôt qu'**À chaque usage** pour un site web, une base SQL ou un serveur MCP.
  - Pendant la mise à jour, le chat affiche « Mise à jour de la base « X »… » avec le nombre de fichiers traités, puis une ligne sous la réponse (« Base « X » à jour : 3 documents réindexés, 1 retiré. »). Vous pouvez abandonner votre message : la mise à jour, elle, va à son terme. Deux questions arrivées en même temps sur la même base attendent la même mise à jour. La console d'une exécution montre une ligne au début et à la fin de la mise à jour (étape « Bases de connaissance »), la fenêtre d'un serveur aussi. Une vérification qui ne trouve rien de changé reste silencieuse.
- **Source « table »** (une ligne = un document) : première passe à confirmer après une estimation, puis mises à jour par date de modification (marge de recouvrement de 10 minutes), relecture complète comparée par empreinte tous les 7 jours et suppressions comparées chaque jour. Elle n'est jamais vérifiée par les modes ci-dessus tant que sa première passe n'est pas finie : voir [Grandes bases dans PostgreSQL](grandes-bases.md#mises-à-jour).
- **Seul ce qui a changé est réindexé** : un fichier modifié, ajouté ou supprimé ne relance pas toute la base. Pour une source distante, l'application demande la liste des documents avec leur date ou leur numéro de version (GitHub : date de mise à jour des tickets et demandes ; Jira : date de mise à jour des tickets de la requête ; Confluence : numéro de version des pages), et ne télécharge que ce qui diffère. Un site web est relu page par page avec une requête conditionnelle (ETag ou date), sinon relu en entier. Une base SQLite est comparée par la date et la taille du fichier. Un serveur MCP est relu en entier.
- **Requête de contrôle** (PostgreSQL, MySQL, facultative) : une requête saisie avec la base, par exemple `SELECT count(*), max(modifie_le) FROM commandes`. Même résultat qu'à la dernière indexation : rien à faire. Elle obéit aux mêmes règles de lecture seule que les requêtes de la base, ne se règle que sur la plateforme, et part avec la base à l'export.
- **Relecture complète de 24 h** : pour GitHub, Jira, Confluence, un site web, une base SQLite et une base SQL avec requête de contrôle, la source est relue en entier au moins une fois toutes les 24 heures, pour rattraper ce qu'une date ne montre pas (droits, fuseaux horaires). En vérification à l'usage, elle a lieu au premier usage après l'échéance, et la demande attend. Pas de relecture complète pour un dossier ni un dépôt Git. Une indexation manuelle est une relecture complète.
- **Liste incomplète** : quand la liste d'une source distante est incomplète (page ou document en erreur, site qui ne répond plus), les documents lus sont mis à jour, aucun document n'est retiré, et la base passe en erreur jusqu'à une lecture complète.
- **Plafond atteint** : une source plus grande que son plafond (nombre maximal de pages d'un site, 1 000 tickets GitHub ou Jira) n'est pas en panne. Les documents listés sont indexés, aucun document n'est retiré, la base reste en bon état avec la note « Plafond atteint… » sur sa ligne d'état, et aucun avertissement n'est donné dans le chat. Une partie de la source n'est donc pas indexée : resserrez la requête Jira, le dépôt ou l'adresse de départ, ou augmentez le nombre de pages du site. Seul le remplacement qui suit un changement de source retire ce qui manque à la liste (les documents de l'ancienne source), pour se terminer.

**Source qui ne répond pas.** Rien n'est bloqué : le dernier index sert. Une requête réseau sans réponse au bout de 60 secondes compte comme injoignable ; de même un serveur MCP qui ne répond pas en 60 secondes, connexion comprise, et un site dont trois pages de suite ne répondent pas. Le chat le dit sous la réponse (« Base « X » : source injoignable (motif). Le dernier index a servi. »), la console d'une exécution aussi, et le journal note une seule erreur pour la série. Dans les deux modes, interroger une base en erreur ou sans source le dit de la même façon : note dans le chat, ligne en console, note à la fin du résultat de l'outil de recherche des agents. Une base en pause n'avertit pas.

**Note de version.** Les bases à source distante qui existaient avant cette version sont, elles aussi, surveillées dès la mise à jour : elles sont relues toutes les 15 minutes, ce qui sollicite le service (site, Confluence, GitHub, Jira, base SQL, serveur MCP) à ce rythme. Réglez l'intervalle ou arrêtez la surveillance base par base si besoin.

**Protection de l'index.** Quand la source paraît anormale, rien n'est retiré de l'index et la base affiche une erreur : dossier absent, source vide ou injoignable, ou source distante qui perd plus de la moitié de ses documents d'un coup. Corrigez la source, ou confirmez que la baisse est voulue par une indexation manuelle (**Indexer**) : seule cette action accepte le résultat.

**Dossier en partie illisible.** Quand une partie du dossier ne peut pas être lue (sous-dossier refusé, partage réseau coupé en route), les fichiers lisibles sont indexés mais aucun document n'est retiré, ni par la surveillance ni par une indexation manuelle : un fichier absent de la lecture est peut-être seulement illisible. La base reste en erreur et le message nomme les premiers emplacements illisibles. Pour en sortir, rendez ces emplacements lisibles, ou écartez-les avec un fichier `.ignore` (ou `.gitignore`) placé dans le dossier, une ligne par sous-dossier (`archives/`). Une règle invalide dans un de ces fichiers n'est pas comptée comme un emplacement illisible.

Quand la source redevient lisible en entier, la base est rétablie d'elle-même.

**Encodage des textes.** Un fichier texte se lit en UTF-8, en UTF-16 ou dans l'encodage de Windows pour l'Europe de l'Ouest (le CSV d'Excel). Sur un poste Windows, ce qu'écrit la console (`dir > liste.txt`) se lit aussi. Enregistrez en UTF-8 un texte arabe, grec ou cyrillique : dans un ancien encodage, il est traité comme un fichier binaire et ne se retrouve que par son nom. Un ancien texte polonais, tchèque ou turc est lu, mais avec des lettres fausses, car rien dans le fichier ne le distingue d'un texte d'Europe de l'Ouest : enregistrez-le aussi en UTF-8. Un agent qui ouvre un fichier dont l'encodage n'est pas indiqué en est prévenu.

**Document laissé de côté.** Un fichier Word, Excel ou PowerPoint qui donne plus de 100 Mo de texte une fois décompressé n'est pas lu. L'indexation continue avec les autres documents et cite son nom et la raison. Un PDF dont les dessins se contiennent en boucle, ou se répètent sans fin, est lu sans ces dessins ; s'il n'a pas d'autre texte, il est laissé de côté.

**Lecture des PDF.** Chaque PDF est lu par un second exemplaire du programme, lancé pour lui seul : sans aucune clé, avec 1 Go de mémoire au plus, et arrêté s'il passe plus d'une minute sur la même page, ou plus d'une heure en tout. Un PDF abîmé ou piégé n'arrête donc que sa propre lecture. Sous Windows, un PDF fait d'images passe par la reconnaissance de texte, sur 400 pages au plus. Quand la fin d'un document n'a pas été lue, son texte se termine par « Suite du document non lue » et la raison. Une page d'images illisible n'empêche pas de lire les autres : son numéro est donné à la fin (« Pages non lues »).

**Changer de source** : les documents de l'ancienne source sont remplacés par ceux de la nouvelle à la vérification suivante (ou tout de suite par une indexation manuelle).

Le mode, la pause et l'intervalle réglés sur une base suivent cette base quand elle est exportée dans une application, que sa source soit gardée ou à saisir. Le mode se change aussi depuis l'application exportée.

**Journal.** Le bouton **Journal** du panneau de connaissance liste les derniers événements de la base, avec leur heure et leur origine (surveillance, action manuelle, ou utilisation pour une vérification faite quand la base a servi) : changement détecté, réindexation (fichiers indexés et retirés, durée), erreur, source rétablie, source modifiée, surveillance arrêtée ou reprise.

**Pause.** L'interrupteur **Surveillance** arrête la surveillance d'une base sans toucher à son contenu ; **Indexer** reste disponible. Le réglage est propre à chaque base.

## Connecteurs

| Connecteur | Usage |
|---|---|
| **Espace de travail** | Dossier où les agents lisent/écrivent des fichiers (confiné : ils n'en sortent pas, sauf accès en lecture seule à un autre dossier, accordé par une personne : voir [Sécurité](securite.md#accès-aux-dossiers)) |
| **Web** | Recherche et lecture de pages |
| **MCP** | Serveurs [Model Context Protocol] globaux ou **propres à un agent** |
| **Déclencheurs** | Jira (JQL), etc., pour lancer un pipeline automatiquement |

[Model Context Protocol]: https://modelcontextprotocol.io

Donnez à chaque agent **uniquement** les outils dont il a besoin : moins d'outils, c'est moins de jetons et moins de risques.

### Catalogue de connecteurs

**Connecteurs & Paramètres → Connexions → Serveurs MCP → Catalogue** propose des serveurs MCP préréglés : Microsoft 365 (Outlook, Teams, SharePoint), Salesforce, ServiceNow, Atlassian (Jira, Confluence), GitHub, Notion, Slack, Google Workspace (Gmail, Agenda, Drive), Linear, Sentry, HubSpot, Stripe, un navigateur piloté (Playwright) et un dossier de fichiers.

1. Cherchez le service, ouvrez sa fiche.
2. Remplissez ses champs (adresse, jeton, dossier…). La fiche dit ce qu'il faut avoir sur la machine (Node.js, uv ou Docker) et ce qu'il faut faire avant (se connecter, créer un jeton).
3. « Ajouter et tester » ajoute le serveur à la liste, l'enregistre et le teste. S'il manque un programme, le test propose de l'installer.

Chaque fiche porte une étiquette : **Éditeur officiel** (publié par l'éditeur du service) ou **Communauté** (projet tiers : lisez sa page avant de lui confier un accès). Les commandes viennent de la documentation des éditeurs ; elles n'ont pas été essayées avec de vrais comptes, c'est le test qui dit si le serveur répond. Comme pour tout serveur MCP, un jeton saisi est chiffré dans la base de l'application ; la clé reste dans le coffre des secrets (trousseau du poste, ou fichier chiffré d'un serveur d'équipe). Il n'y a pas de fiche SAP : aucun serveur fiable n'a été trouvé ; un serveur SAP s'ajoute à la main avec « Ajouter un serveur ».

### Connexions nommées et serveurs MCP par agent

- **Connexions des agents** (groupe Connexions) : dossier local, fichier en lecture seule, GitHub, GitLab, Jira. Chaque connexion a un nom et se coche agent par agent.
- **Serveurs MCP d'un agent** : « Tous », « Certains » ou « Aucun », dans sa fiche. Les serveurs arrivés avec un paquet importé attendent une approbation.
- **Variables des serveurs MCP** : elles sont chiffrées. Une base copiée sur une autre machine demande de les ressaisir.
