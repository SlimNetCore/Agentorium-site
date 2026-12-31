# Le Studio

Le Studio est l'écran de conception. À gauche, la liste des **agents** ; au centre, le **canevas** ; en haut, la barre d'actions du pipeline.

## Construire un pipeline

1. **Créez ou choisissez un pipeline** dans le sélecteur en haut (bouton *Pipeline*), ou partez d'un **Modèle**.
2. **Ajoutez des agents** : bouton *Agent* (carte en haut à gauche du canevas). L'agent est ajouté au pipeline et sélectionné aussitôt. Un clic sur un agent ouvre son éditeur (prompt, modèle, skills, outils, comportement).
3. **Reliez-les** : tirez d'un point de connexion à un autre. Un clic sur un lien ouvre son inspecteur pour changer son **type**, son nombre d'itérations, sa **condition d'arrêt**.
4. **Ranger** : le bouton **Disposer** dispose automatiquement le graphe dans l'ordre d'exécution.
5. **Lancer** : bouton *Lancer*, saisissez l'entrée. Le canevas s'anime (chronomètre par agent, statut) si *Supervision live* est activée.

## Les boutons du Studio

<div class="ag-fig">

![Le panneau Actions du Studio](images/studio-actions.png)

*Le panneau « Actions » et ses trois groupes.*
</div>


Le Studio a deux onglets, **Pipeline** et **Skills**. La barre garde le choix du pipeline, **Actif**, **Supervision live**, **Actions**, **Rejouer** et **Lancer** ; les autres boutons sont dans le panneau **Actions**, rangés en trois groupes.

| Groupe | Bouton | Effet |
|---|---|---|
| **Construire** | **Importer** | Importer un pipeline, des skills ou un paquet complet ([voir](export-import.md)) |
| | **Bibliothèque** | Les pipelines partagés dans un dépôt Git commun |
| | **Modèles** | Démarrer depuis un pipeline type, ou enregistrer le pipeline ouvert comme modèle |
| **Pipeline** | **Conseils** | Conseils d'optimisation : jetons, vitesse, skills trop longs, serveurs MCP |
| | **Évaluer** | Jeux d'essais et notation du pipeline |
| | **Paramètres** | [Entrées déclarées](#entrées-déclarées) du pipeline |
| | **Modèle** | Mettre tous les agents sur le même fournisseur et le même modèle d'un coup |
| | **Mode** | Graphe fixe ou [harnais](harness.md), limites et budget du pipeline |
| | **Garde-fous** | Masquage, mode strict, outils soumis à accord ou interdits, journal d'audit ([voir](securite.md)) |
| | **Mémoire commune** | Les notes partagées par les agents du pipeline |
| | **Déclencheur** | Lancer automatiquement ([détail](#déclencheurs)) |
| | **Historique** | Versions du pipeline, retour en arrière |
| | **Commentaires** | Laisser une remarque sur le pipeline ou sur un de ses agents, et la marquer comme traitée ; le bouton affiche combien restent à traiter ([voir](equipe.md#commentaires-sur-un-pipeline)) |
| | **À tous** | Envoyer un message à tous les agents au travail |
| | **Instances** | Créer et gérer les [instances](instances.md) |
| **Partager** | **Exporter** | Exporter le pipeline, ou en faire une application autonome |
| | **Accès** | Réserver le pipeline à certains membres (espace d'équipe, administrateurs) |
| | **Dupliquer** | Copier le pipeline |
| | **Git** | [Versionner le pipeline dans Git](#pipelines-versionnés-dans-git) |
| | **Cycle de vie** | [Essai, recette, production](#cycle-de-vie--essai-recette-production) |

Dans la barre :

| Bouton | Effet |
|---|---|
| **Actif** | Un pipeline inactif ne peut pas être lancé, ni à la main ni par déclencheur |
| **Supervision live** | Le canevas suit l'exécution en cours |
| **Lancer** | Ouvre la fenêtre de lancement ([voir](lancer.md)) |
| **Pause**, **Arrêter tout**, **Relancer à l'identique** | Selon l'état de l'exécution ([voir](lancer.md#arrêter-reprendre-relancer)) |
| **Rejouer** | Rejoue une exécution passée sur le canevas, sans rien exécuter |

Quand le pipeline a des instances, ces boutons agissent sur l'onglet d'instance affiché.

### Autour du canevas

- En haut à gauche : **Pipeline**, **Agent**, et **Autres** (« Ajouter un nœud sans IA », « Ajouter un agent existant »).
- En haut à droite : **Détail**, **Activité** et **Échanges**, qui ouvrent le panneau de droite (onglets Inspecteur, Activité, Échanges).
- En bas : Note, Groupe, Regrouper, Disposer, Couloirs, Liens, « Aller à… », puis annuler, rétablir, copier, coller et la légende.

### Raccourcis

`Ctrl+K` ouvre la palette : aller à un écran, à un pipeline, à un agent, chercher dans les exécutions et la connaissance, changer l'affichage. `?` affiche la liste des raccourcis. Dans le Studio : `Ctrl+Z`, `Ctrl+Y`, `Ctrl+C`, `Ctrl+V`, et Maj + glisser pour sélectionner plusieurs nœuds. `Ctrl+.` masque le menu et les panneaux pour se concentrer sur le canevas.

## Déclencheurs

Un pipeline « Actif » peut partir tout seul. Le bouton **Déclencheur** propose :

| Type | Ce qui lance une exécution |
|---|---|
| **Planifié** | Un intervalle en minutes et/ou une heure fixe chaque jour |
| **Nouveau fichier dans un dossier** | Un fichier nouveau ou modifié ; son chemin et son contenu deviennent la consigne |
| **Webhook** | Une requête HTTP portant le jeton ; en mode serveur, utilisable depuis Teams (Power Automate), Zapier, GitHub… ([voir](serveur.md)) |
| **Message dans un canal Slack** | Un message posté dans le canal (filtrable par mot-clé) ; le résultat peut être renvoyé dans le fil |
| **Message dans un canal Microsoft Teams** | Un message posté dans le canal (filtrable par mot-clé) ; le résultat peut être posté dans le canal |
| **E-mail reçu (IMAP)** | Un nouveau message dans la boîte (filtrable par expéditeur et objet) ; expéditeur, objet et texte deviennent la consigne |
| **Tickets Jira (JQL)** | Un ticket correspondant à la requête, une seule fois par ticket |
| **Nouvelle ligne dans une base de données** | Une ligne jamais vue dans le résultat d'une requête SQL ; la ligne devient la consigne |

**Slack** : créez une application sur api.slack.com avec les droits `channels:history` (`groups:history` pour un canal privé) et `chat:write`, installez-la dans l'espace de travail, invitez le bot dans le canal, puis collez son jeton (`xoxb-…`) et l'identifiant du canal. Le canal est lu une fois par minute.

**Microsoft Teams** : inscrivez une application dans Microsoft Entra, donnez-lui le droit d'application `ChannelMessage.Read.All` (Microsoft Graph) avec le consentement de l'administrateur, créez-lui un secret, puis saisissez le locataire, l'identifiant de l'application, son secret et les identifiants de l'équipe et du canal (lisibles dans « Obtenir le lien du canal »). Le canal est lu une fois par minute. Microsoft ne laisse pas une application répondre dans le fil d'un message : pour recevoir le résultat, créez dans le canal un flux Workflows « Publier dans un canal lorsqu'une requête webhook est reçue » et collez son adresse ; le résultat arrive comme un nouveau message qui cite la demande.

**E-mail** : indiquez le serveur IMAP (connexion chiffrée, port 993), l'identifiant et un mot de passe — Gmail, Outlook et la plupart des fournisseurs exigent un « mot de passe d'application ». La boîte est lue une fois par minute en lecture seule : rien n'est marqué comme lu, ni déplacé, ni supprimé. Les pièces jointes sont ignorées.

**Base de données** : choisissez SQLite (un fichier), PostgreSQL ou MySQL (une adresse sans mot de passe ; le mot de passe est gardé à part, dans les secrets), puis écrivez la **Requête surveillée**, par exemple :

```sql
SELECT id, objet FROM demande WHERE etat = 'nouvelle'
```

- La base est lue une fois par minute, jamais modifiée : seule une requête `SELECT` est acceptée. **Tester la requête** montre la première ligne sans rien lancer.
- Chaque ligne nouvelle lance une exécution. Une **Consigne placée avant la ligne** dit à l'agent quoi en faire.
- **Une ligne dont une valeur change compte comme nouvelle**, de même qu'une ligne qui sort du résultat puis y revient. Si une modification ne doit rien relancer, ne sélectionnez que les colonnes qui identifient l'événement, comme l'identifiant.
- Au départ, 500 lignes sont lues à chaque passage et 20 exécutions lancées au plus ; le reste part aux passages suivants. Si la requête peut rendre plus de lignes, restreignez-la ou triez-la, les plus récentes d'abord : les lignes au-delà de la limite ne sont pas vues.
- Changer de base ou de requête repart de zéro : les lignes déjà là ne lancent rien.
- Dans un espace d'équipe, seul un administrateur choisit la base, et un fichier SQLite doit se trouver dans l'espace de travail du serveur.

Dans tous les cas, les messages et les lignes déjà présents au moment de l'activation ne déclenchent rien, un même message n'est jamais traité deux fois, et le bouton de test vérifie l'accès avant d'enregistrer. Si un passage échoue (jeton refusé, serveur injoignable…), l'erreur s'affiche en haut de la fenêtre Déclencheur.

## Entrées déclarées

Le bouton **Paramètres** déclare ce que le pipeline attend. Chaque entrée a un **libellé** (affiché dans le formulaire), un **nom** stable utilisé par les gabarits et l'API (proposé d'après le libellé : « Public visé » donne `public_vise` ; il ne change plus quand le libellé change), un type, et au besoin une description, une valeur par défaut et la mention **Requis**.

| Type | Valeur |
|---|---|
| Texte court | 1 000 caractères au plus, sauf autre longueur maximale |
| Texte long | 100 000 caractères au plus, sauf autre longueur maximale |
| Nombre | décimales avec un point |
| Liste de choix | un des choix, séparés par des virgules |
| Oui-non | `true` ou `false` |

**Lancement manuel** : un formulaire. Les valeurs sont conservées à part avec l'exécution. Les agents les reçoivent dans un bloc « Paramètres de l'exécution », chaque ligne citée : ce sont des données, jamais des instructions. Dans une application exportée ou par l'API, elles passent par `params` ([détail](application-pipeline.md#les-entrées-déclarées)).

**Lancements sans formulaire** (planification, dossier, webhook, Slack, e-mail, Jira, sous-pipeline) : les valeurs par défaut s'appliquent. S'il manque un champ obligatoire sans défaut, ou si un défaut ne convient pas à son type, le lancement est refusé : un déclencheur l'affiche en haut de la fenêtre **Déclencheur**, le webhook répond 400, l'étape « sous-pipeline » échoue.

**Ancien format** : les paramètres enregistrés avant les entrées déclarées se lisent tels quels, avec un nom tiré du libellé. Tant qu'ils n'ont pas été enregistrés de nouveau, ils ne bloquent aucun lancement sans formulaire. Les valeurs fournies par un formulaire ou par `params` sont, elles, toujours contrôlées. Ces valeurs ne sont plus ajoutées à la consigne : un nœud sans IA qui les lisait dans `{{tache}}` doit les demander par `{{param.nom}}`. Un pipeline sans entrées déclarées ne change pas, sauf qu'un champ envoyé dans `params` y est refusé comme inconnu.

### Dans les gabarits des nœuds sans IA

| Variable | Remplacée par |
|---|---|
| `{{param.nom}}` | la valeur de l'entrée `nom` |
| `{{sortie:Nom:champ}}` | un champ du JSON rendu par l'étape « Nom » (`{{sortie:Extracteur:client.ville}}`) |
| `{{…\|json}}` | la même valeur écrite en JSON : texte entre guillemets et échappé, nombre resté nombre, objet ou tableau tel quel |

`{{param.nom}}` et `|json` servent dans les gabarits des nœuds Transformation, Condition, Requête HTTP et Sous-pipeline (sa consigne), pas dans le prompt système d'un agent, qui reçoit déjà le bloc de paramètres. `{{sortie:Nom:champ}}` marche aux deux endroits.

Une valeur insérée par un gabarit dans la consigne d'un sous-pipeline y devient du texte de consigne : les agents du sous-pipeline la lisent comme le reste de la demande, et non comme une donnée citée.

Pour assembler un JSON, et donc pour le **corps d'une requête HTTP**, écrivez toujours `|json`, sans ajouter de guillemets : un texte contenant des guillemets ou des retours à la ligne casserait sinon le document, ou y ajouterait des champs.

```
{"client": {{param.client|json}}, "age": {{param.age|json}}, "avis": {{sortie:Rédacteur|json}}}
```

Dans une **requête HTTP**, un paramètre :

- ne peut pas fournir l'hôte, le port ni l'adresse entière : écrivez-les en dur, et placez le paramètre après le `/`, le `?` ou le `#` qui suit l'hôte (il y est encodé) ;
- ne peut pas former un segment `.` ou `..` du chemin, ni, s'il est vide, laisser un segment vide ;
- ne peut pas contenir de retour à la ligne dans un en-tête.

## Organiser le canevas

La petite barre en bas du canevas sert à le rendre lisible ; rien de ce qu'elle ajoute ne change l'exécution.

- **Note** : une note adhésive (texte libre, couleur, taille réglable) pour expliquer un choix ou laisser une consigne à l'équipe.
- **Groupe** : un cadre titré et coloré — une équipe, une étape, un couloir. Déplacer le groupe par son bandeau emmène les agents et les notes qu'il contient ; le chevron le **replie** et masque son contenu, avec ses liens, pour alléger un grand pipeline.
- **Annuler / Rétablir** (`Ctrl+Z`, `Ctrl+Y`) : reviennent sur la mise en page — déplacements, disposition automatique, notes et groupes. La création ou la suppression d'agents et de liens n'en fait pas partie (utilisez l'**Historique** des versions).
- **Copier / Coller** (`Ctrl+C`, `Ctrl+V`) : copie l'agent ou le nœud sélectionné avec ses réglages (modèle, prompt, options, outils autorisés, connexions) et le colle dans ce pipeline ou dans un autre, sous un nom distinct. Les liens ne sont pas copiés.

La **mini-carte** (en bas à droite) et le bouton **Disposer** (rangement automatique en colonnes) complètent l'ensemble.

### Grands pipelines

Au-delà d'une douzaine de liens, le canevas s'allège de lui-même : les liens deviennent fins et leur étiquette ne s'affiche plus que sur demande.

- **Survol** (pipelines de plus de 10 agents) : passez la souris sur un agent (ou sur la carte d'un groupe replié). Les liens par lesquels il **délègue** s'animent en cyan, ceux par lesquels **on lui délègue** en rose, et le reste s'estompe. Jusqu'à 10 agents, le survol ne change rien.
- **Mise en avant** : cliquez un agent. Lui, ses liens et ses voisins directs restent nets, le reste s'estompe. Un clic dans le vide rétablit tout.
- **Regrouper** (barre du canevas) : crée un groupe replié par famille d'agents, c'est-à-dire ceux dont le nom partage un mot (« Symfony », « Council »…, au moins trois agents). Les liens entre deux boîtes repliées sont fusionnés en un seul trait qui porte leur nombre. Un groupe s'ouvre par-dessus ses voisins, comme un dossier ; repliez-le pour retrouver la vue d'ensemble. L'opération remplace les groupes existants et s'annule avec Ctrl+Z.
- **Disposer** : range les agents en colonnes, une par étape, en plaçant chacun à la hauteur de ceux auxquels il est relié pour réduire les croisements. Une étape de plus de huit agents se replie sur plusieurs colonnes ; une boucle n'étire plus le graphe.

- **Vue de loin** : en dézoomant sous 50 %, chaque nœud ne montre plus que son nom, en grand, et le titre des groupes grossit aussi. Un point de couleur signale les agents qui ont un conseil.
- **Aller à…** (barre du canevas) : tapez un bout de nom ou de rôle, Entrée centre la vue sur l'agent et l'ouvre dans l'inspecteur. S'il est rangé dans un groupe replié, le groupe s'ouvre.
- **Sélection multiple** : Maj + glisser trace un rectangle, Ctrl + clic ajoute un agent. Les agents sélectionnés se déplacent ensemble (un seul Ctrl+Z annule), et le bouton **Groupe** les entoure d'un cadre.
- **Liens** : bascule entre courbes et angles droits, plus lisibles quand les liens sont nombreux. Le choix est gardé sur le poste.
- **Aimant** : les nœuds se posent sur une grille de 10 px, ce qui les aligne sans effort.

- **Couleur par équipe** : chaque agent porte la couleur de son équipe (liseré, icône, fond en vue de loin, minicarte), et les liens internes à une équipe la prennent aussi. Une équipe est un groupe créé par « Regrouper » ou autour d'une sélection ; à défaut, les agents dont le nom partage un mot et qui sont reliés entre eux (« Reviewer Symfony », « Tester Symfony »…).
- **Légende des équipes** (bas du canevas) : survoler une pastille met l'équipe en lumière ; cliquer **filtre** le canevas, qui ne garde que ses agents et ses liens, et cadre la vue dessus. Ctrl + clic ajoute une autre équipe ; « Tout afficher » (ou un second clic) rétablit tout.
- **Groupes** : un groupe créé par « Regrouper » ou autour d'une sélection entoure toujours ses agents. Cliquez son bandeau pour le voir en plein écran (replié, il s'ouvre) : le reste s'estompe, et **Disposer le groupe** ne range que lui. Sans groupe choisi, **Disposer** range tout en gardant chaque groupe entier. Au survol : choisir la couleur, supprimer. Aucun agent ne sort de son groupe par un simple déplacement : le cadre s'agrandit pour le suivre. **Alt + glisser** le retire ; déposer un agent libre dans un cadre l'y fait entrer.
- **Couloirs** (barre du canevas) : une bande verticale numérotée derrière chaque colonne d'agents, titrée par le mot que partagent ses agents (« Analyst », « Reviewer »…) ou « Étape N ». Le titre se modifie sur place. Les couloirs suivent les colonnes : rangez d'abord les agents avec **Disposer**.

Le volet de droite et le canevas restent synchronisés : le nœud affiche le nom, le rôle et le modèle pendant que vous les saisissez (l'enregistrement reste le bouton **Enregistrer**), et ses pastilles comme l'ampoule des conseils se recalculent dès qu'un skill, un outil, une connexion ou un réglage change.

## Écrire les instructions d'un agent

Le champ **Prompt système** de la fiche d'un agent aide à écrire et à vérifier les instructions.

**Variables.** Tapez `{{` : la liste des variables s'ouvre, filtrée à mesure que vous écrivez (flèches pour choisir, Entrée ou Tab pour insérer, Échap pour fermer). Elles sont remplacées par le moteur au moment où l'agent démarre :

| Variable | Remplacée par |
|---|---|
| `{{tache}}` | la consigne de la tâche, sans les sorties des agents précédents |
| `{{sortie}}` | la sortie de l'agent précédent (ou la tâche s'il n'y en a pas) |
| `{{sortie:Nom}}` | la sortie d'un agent précédent précis |
| `{{sortie.champ}}` | un champ du JSON rendu par l'agent précédent, par exemple `{{sortie.client.nom}}` |
| `{{sortie:Nom:champ}}` | un champ du JSON rendu par un agent précédent précis |
| `{{entree}}` | tout ce que l'agent reçoit |
| `{{date}}`, `{{heure}}` | la date et l'heure de l'exécution |
| `{{agent}}`, `{{role}}`, `{{modele}}`, `{{pipeline}}` | le nom de l'agent, son rôle, son modèle, le nom du pipeline |

Une variable inconnue, ou un champ absent de ce que l'agent a reçu, est laissée telle quelle dans le texte : l'agent démarre quand même. Le champ signale en ambre les variables qu'il ne reconnaît pas.

**Compteur.** Sous le champ, le nombre de caractères et une estimation des jetons (environ 4 caractères par jeton).

**Aperçu et essai.** Le bouton ouvre une fenêtre plus grande, avec à droite :

- **Prompt final** : ce que le modèle reçoit vraiment à chaque appel, découpé par origine (vos instructions, les règles ajoutées par la plateforme, la mémoire, les skills, les définitions d'outils) avec le poids de chaque partie. Une consigne d'exemple, facultative, remplit `{{tache}}` et `{{sortie}}` dans l'aperçu.
- **Essai immédiat** : l'agent tourne seul sur votre consigne avec les instructions en cours d'écriture, même non enregistrées. C'est un vrai appel au modèle.

## Lire un nœud d'un coup d'œil

Chaque nœud du canevas résume l'agent sans ouvrir son éditeur :

- **Pendant et après une exécution** (supervision live) : son état et sa durée, les jetons envoyés (↑) et produits (↓), le coût du passage si des tarifs sont configurés, puis le début de sa dernière réponse.
- **Hors exécution** : ses moyennes par passage tirées de l'historique (durée, jetons, coût), précédées de `~`.
- **Ampoule** en haut à droite : le conseiller a une remarque sur cet agent (ambre si elle est importante). Survolez pour la lire, cliquez pour ouvrir les **Conseils**.

## Nœuds sans IA

« Ajouter un nœud sans IA » pose dans le pipeline une étape déterministe, sans modèle ni coût : **Condition** (oriente la suite sur `[[VRAI]]` / `[[FAUX]]`), **Transformation** (gabarit), **Requête HTTP**, **Script**, **Attente**, **Sous-pipeline**, **Outil** (voir [Outils maison](outils-maison.md)) et **Recherche**.

Le nœud **Sous-pipeline** lance un autre pipeline comme une seule étape : choisissez le pipeline et, si besoin, la consigne à lui passer (par défaut, la donnée reçue). Il tourne comme une exécution à part, visible dans le suivi avec sa trace, ses validations et son coût ; le nœud attend sa fin et rend son résultat. Son échec fait échouer le nœud, et arrêter l'exécution parente l'arrête aussi. Un pipeline ne peut pas se rappeler lui-même, même indirectement, et l'imbrication est limitée à 5 niveaux. Ce nœud ne fonctionne qu'en mode graphe (pas au banc d'essai ni en mode harnais).

### Le nœud Recherche

Le nœud **Recherche** interroge des bases de connaissance sans modèle ni coût, et rend les lignes trouvées. C'est la seule façon dont un outil maison accède à la connaissance : la recherche se fait dans cette étape, puis son résultat est passé à une étape « Outil ».

Quatre réglages :

- **Bases** : une ou plusieurs bases de connaissance (par identifiant ; un nom exact est aussi accepté). Une base introuvable, qui n'a jamais été indexée (base locale sans extrait) ou dont le mot de passe de lecture manque fait échouer l'étape, avec un message qui nomme la base.
- **Requête** : un gabarit (`{{param.sujet}}`, `{{tache}}`, `{{sortie.champ}}`…). Si la requête est vide une fois le gabarit rendu, l'étape échoue (« la requête est vide… ») : aucune recherche à vide n'est lancée.
- **k** : le nombre de lignes voulues. 0 (ou vide) donne 6 ; le maximum est 50, une valeur plus grande est ramenée à 50.
- **Filtres** : des égalités `colonne = valeur` sur les informations des lignes (les colonnes d'informations d'une base « table » dans PostgreSQL). Les valeurs sont des gabarits. Une colonne inconnue fait échouer l'étape et la liste des colonnes permises est donnée.

La sortie est un objet JSON :

```json
{
  "results": [
    { "row_id": "42", "text": "Fuite d'eau au troisième", "distance": 0.12, "info": { "statut": "ouvert", "ville": "Lyon" } }
  ],
  "skipped": ["Archives"]
}
```

- `row_id` : l'identifiant de la ligne dans la table source (`null` pour une base locale de fichiers) ; `info` : ses informations (`{}` si la base n'en garde pas) ; `distance` : plus petite = plus proche.
- `skipped` : les bases écartées faute d'une des colonnes filtrées dans une recherche sur plusieurs bases. Elles ne sont jamais écartées en silence.

La suite lit la sortie par `{{sortie.results}}` (la liste entière, par exemple pour un paramètre de type liste d'une étape « Outil »), `{{sortie.results.0.row_id}}` (champ d'une ligne), ou par une condition. Comme pour une étape « Outil », les variables `{{sortie…}}` d'un pipeline qui a une étape « Recherche » lisent les sorties enregistrées par le moteur : un texte de ligne qui imiterait un titre « # Sortie de … » ne trompe pas les étapes suivantes.

Garde-fous, comme pour un agent qui appelle l'outil `knowledge_search` :

- Le masquage des secrets et des données personnelles du pipeline s'applique à la sortie (texte, identifiant et informations) avant qu'elle aille plus loin ; les appels sont inscrits au journal d'audit sous le nom `knowledge_search`, qui peut aussi être interdit ou soumis à l'accord d'un humain dans les garde-fous du pipeline.
- Une **base sensible** n'est lue que si rien dans l'exécution ne peut envoyer les extraits hors de la machine : toutes les étapes à modèle du pipeline (et du pipeline qui l'a lancé) utilisent Ollama, et il n'y a ni nœud Requête HTTP ni Sous-pipeline. Sinon l'étape échoue en nommant la base. La règle ne contrôle que ces nœuds : un nœud **Script** peut envoyer des données où il veut, et n'est **pas** vérifié par elle. Ne mettez pas de nœud Script en aval d'une recherche dans une base sensible si les extraits ne doivent pas sortir.
- Les bases sont mises à jour à l'usage comme pour un agent (bases web, SQL avec requête de contrôle…).

L'étape peut être relancée en cas d'échec (réglage « En cas d'échec »). Un point d'arrêt posé sur ce nœud s'arrête comme sur les autres nœuds sans IA.

**Application exportée.** Les bases lues par un nœud Recherche sont embarquées dans l'export d'un pipeline en application.

## Étapes qui écrivent {#étapes-qui-écrivent}

Une étape **Requête HTTP** ou **Outil** qui crée ou change quelque chose dans une application peut le dire : activez « Cette étape écrit dans une application ». Sans ce réglage, rien ne change.

**Une seule fois.** La **clé** est un gabarit qui désigne la chose écrite, par exemple `commande-{{param.id}}`. Chaque variable de la clé doit avoir une valeur : vide ou `null`, l'étape échoue sans rien écrire. La même clé ne s'écrit qu'une fois dans le pipeline :

- clé déjà écrite : rien n'est renvoyé à l'application, l'étape rend la réponse enregistrée et la trace dit « Déjà écrit le … (exécution …) » ;
- clé réservée sans issue connue (délai dépassé, coupure, erreur 5xx) : l'étape échoue. Vérifiez dans l'application, puis **libérez la clé** dans « Écritures de ce pipeline », au détail d'une exécution (droit de modifier ; refusé tant que l'exécution qui la tient tourne) ;
- refus certain (réponse 4xx, adresse refusée, connexion jamais établie, gabarit fautif, accord refusé) : la clé est rendue et une prochaine exécution réessaie.

Une requête HTTP qui écrit porte l'en-tête `Idempotency-Key: <clé>`, sauf si vos en-têtes le donnent déjà. Elle ne suit que les redirections 307 et 308. « Une seule fois » est garanti par le journal de la plateforme ; si une coupure survient pendant l'envoi, seule une application qui lit cette clé permet de le savoir sans vérifier à la main.

Pour un **outil maison**, seuls les refus d'avant son lancement (paramètres refusés, outil désactivé, secret manquant) rendent la clé : tout autre échec la garde.

**Essai à blanc.** Aucune étape qui écrit ne s'exécute : elle rend `{"essai": true, "cle", "methode", "url", "corps"}` (ou `{"essai": true, "cle", "outil", "args"}`), sans rien envoyer ni toucher au journal. Les autres étapes s'exécutent. Il se règle sur le pipeline (bouton « Mode »), ou à un lancement (fenêtre « Lancer », ou `"dry_run": true` à l'API). Une reprise ou une relance reste à blanc. Une évaluation, et le banc d'essai d'un agent, sont toujours à blanc.

**Accord avant d'écrire.** L'exécution attend qu'une personne accepte, en voyant ce qui va partir (méthode, adresse, corps). Un refus fait échouer l'étape et rend la clé. En mode autonome, l'accord est donné d'office.

Ces garanties ne valent que pour les étapes marquées « écrit ». Un **agent doté d'outils** (requêtes, fichiers, commandes) écrit sans journal, sans essai à blanc et sans clé : faites écrire par une étape.

## Secrets et connexions des étapes HTTP {#secrets-et-connexions}

**Secrets.** Dans les **en-têtes** d'une étape HTTP, `{{secret.NOM}}` (majuscules, chiffres et « _ ») tient la place d'un jeton. Un administrateur saisit la valeur dans « Paramètres → Secrets des étapes HTTP », avec les **hôtes autorisés** : la valeur ne part que vers eux, redirections comprises, et n'est jamais réaffichée, journalisée ni exportée. Elle part en **HTTPS** seulement, sauf vers la machine elle-même (`localhost`, `127.0.0.1`) ou vers un hôte écrit `http://hôte` dans les hôtes autorisés (envoi en clair, à vos risques). La même règle vaut pour les connexions. Ailleurs qu'en en-tête (adresse, corps, autres étapes), c'est une erreur. Sur un serveur ou dans une application exportée, la variable est `AGENTORIUM_SECRET_HTTP_NOM`.

**Connexions.** Quand l'application visée demande d'abord une authentification qui rend un jeton (souvent un JWT), un administrateur la décrit dans « Paramètres → Connexions des étapes HTTP » :

- l'adresse de connexion (appelée en POST) et le corps envoyé, où le mot de passe s'écrit `{{secret.MDP}}` (un mot de passe en clair est refusé) ;
- le chemin du jeton dans la réponse JSON (`token`, `data.access_token`) ;
- l'en-tête qui le porte, par défaut `Authorization: Bearer {token}` ;
- les hôtes autorisés, pour la connexion comme pour les appels ; les secrets du corps doivent autoriser le même hôte.

L'étape HTTP la choisit sous « S'authentifier avec ». La plateforme se connecte au premier besoin, garde le jeton **en mémoire seulement** jusqu'à son expiration, et, sur une réponse **401**, se reconnecte et rejoue l'appel une fois. Un essai à blanc ne se connecte pas. Une connexion qui échoue fait échouer l'étape sans rien écrire.

## Contrôles avant lancement

Dans la fenêtre « Lancer », des **vérifications préalables** s'affichent :

- **Erreurs (✖)** : aucun agent, clé manquante, agent sans modèle.
- **Avertissements (⚠)** : fournisseur qui ne répond pas, modèle introuvable, agent rédacteur sans outil d'écriture de fichiers, dossiers de travail incohérents, agent sans lien, plusieurs points d'entrée.

Une erreur n'empêche pas de lancer : le bouton devient **Exécuter quand même**. Il n'y a pas de contrôle des boucles sans condition de sortie : c'est la limite de tours du lien qui protège.

## Agents : l'éditeur

Un seul panneau, à faire défiler :

- **Identité** : nom, rôle, prompt système, avec « Aperçu et essai ».
- **Modèle** : fournisseur, modèle, température, « Itérations max. » (de 1 à 500, ou « Ne pas limiter »). Un nouvel agent part sur Ollama, 8 itérations.
- **Compétences (skills)**, **Connexions de l'agent**, **Bases de connaissance de l'agent**, **Serveurs MCP de l'agent**.
- **Outils autorisés** : une liste, ou « Tous les outils disponibles ».
- **Comportement** : voir ci-dessous.
- **Mémoire** : les notes de l'agent.

Boutons : **Enregistrer**, **Tester**, **Historique**, **Retirer du pipeline**, **Supprimer**.

**Tester** ouvre le banc d'essai : une consigne d'essai, une variante A/B, et jusqu'à quatre modèles de plus à comparer côte à côte.

### Comportement

| Réglage | Effet | Au départ |
|---|---|---|
| **Peut déléguer à** | les agents que celui-ci peut appeler de lui-même | aucun |
| **Sous-agents en parallèle** | de 0 à 8 copies de lui-même pour les tâches longues ([voir](sous-agents.md)) | 0 |
| **Peut vous poser une question** | l'agent peut s'arrêter pour demander une précision | |
| **Actions à faire confirmer** | les actions pour lesquelles il demande un accord | |
| **En cas d'échec** | de 0 à 3 nouveaux essais | aucun |
| **Durée max. par tentative** | en secondes, 0 = sans limite | |
| **Modèle léger** et « Commencer par le modèle léger » | un modèle moins cher pour le plan et les résumés | |
| **Rédiger un plan avant d'agir** | l'agent écrit son plan d'abord | actif |
| **Modèle de secours** | utilisé si le fournisseur est en panne | aucun |
| **Sortie structurée** | un schéma JSON que la réponse doit respecter ; deux corrections au plus | |

Quand le pipeline a des [instances](instances.md), la fiche distingue ce qui est « Commun à toutes les instances » de ce qui est « Propre à l'instance ».

## Cycle de vie : essai, recette, production

**Actions → Cycle de vie** fait passer une version d'un pipeline d'un environnement au suivant.

- **Essai** : le pipeline que vous modifiez.
- **Recette** : une copie figée, pour vérifier une version avant de la mettre en service. « Promouvoir en recette » y copie la version actuelle de l'essai.
- **Production** : la copie en service. « Mettre en production » y copie **exactement** la version qui est en recette (réservé aux administrateurs).

Chaque copie est un pipeline à part (« Support — recette », « Support — production ») avec ses propres agents, son déclencheur, ses instances et son historique d'exécutions. Elle ne se modifie pas à la main : on modifie l'essai, puis on promeut. Seuls son déclencheur, son activation et ses instances se règlent sur place.

**Le jeu d'essais garde l'entrée en recette.** Si le pipeline a un jeu d'essais (Actions → Évaluer), la promotion est refusée tant qu'il n'a pas été joué sur la version actuelle, si sa note est sous le seuil, ou si elle a baissé de plus d'un point par rapport à la version déjà en recette. Un administrateur peut passer outre (« Promouvoir quand même ») ; la recette en garde la mention. Quand le jeu d'essais n'a pas encore été joué sur la version actuelle, le bouton devient « Jouer le jeu d'essais et promouvoir » : il le joue sur place, puis promeut la version si elle passe.

À savoir : les skills, les outils, les connexions et les bases de connaissance restent partagés entre les environnements ; une étape « sous-pipeline » appelle le même pipeline dans les trois.

## Pipelines versionnés dans Git

**Actions → Git** écrit le pipeline dans un dépôt Git : un fichier par pipeline (`pipelines/<nom>.agentorium.json`), un commit par enregistrement.

1. Un administrateur indique une fois le **dossier du dépôt** (chemin complet d'un dossier existant ; il devient un dépôt Git s'il ne l'est pas). Sur un espace d'équipe, c'est un dossier du serveur.
2. « Enregistrer dans Git » crée un commit au nom de la personne, avec la note saisie. Si rien n'a changé, aucun commit n'est créé.
3. L'historique liste les enregistrements ; « Reprendre » recrée une version passée comme **nouveau pipeline**, sans toucher à l'actuel.
4. « Envoyer » (administrateur) pousse les commits vers le dépôt distant `origin`, s'il y en a un.

Le fichier contient les agents, les liens et les réglages ; jamais les clés, la mémoire ni les réglages propres à la machine. Chaque promotion (recette, production) y laisse aussi un commit. Agentorium ne garde aucun identifiant Git : l'envoi utilise les accès déjà configurés sur la machine (clé SSH, gestionnaire d'identifiants), et le dépôt distant s'ajoute une fois à la main avec `git remote add origin <adresse>`.
