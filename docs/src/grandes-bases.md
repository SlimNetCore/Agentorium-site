# Grandes bases de connaissance dans PostgreSQL

Une base de connaissance ordinaire garde ses vecteurs dans la base de données de la plateforme (SQLite). C'est parfait pour des dossiers, des dépôts ou quelques milliers de lignes. Pour **une table de plusieurs millions de lignes** (des demandes, des tickets, des commandes), la plateforme sait aussi :

- ranger les vecteurs et les extraits dans **PostgreSQL**, avec l'extension **pgvector** ;
- lire une **table** (ou une requête) de PostgreSQL, SQLite ou MySQL, **une ligne = un document**, par lots, sans plafond de lignes ;
- indexer **sans repartir de zéro** après un arrêt, ne retraiter que ce qui a changé, et dire ce qui n'a pas pu être lu.

Rien ne change pour les bases existantes : sans réglage, une base reste **locale**, comme avant. Ce choix se fait à la création d'une base et **ne change plus ensuite** : pour passer un autre stockage, créez une nouvelle base.

> **La source n'est jamais modifiée.** Elle est ouverte en lecture seule et la plateforme n'y envoie que des `SELECT`. Les vecteurs, eux, vont dans une **autre** base PostgreSQL.

## Ce qu'il faut préparer

### 1. Une base PostgreSQL pour les vecteurs

Elle doit être **distincte de la base source** : la plateforme refuse une base de vecteurs qui a le même hôte, le même port et le même nom de base que la source, quel que soit le schéma (`localhost`, `127.0.0.1` et `::1` sont pris pour la même machine). Elle n'est ni installée ni administrée par la plateforme : demandez à votre administrateur de PostgreSQL :

1. d'installer l'extension **pgvector** sur le serveur, puis de l'activer dans cette base : `CREATE EXTENSION vector;` (cette commande demande le plus souvent un compte administrateur) ;
2. de créer **deux comptes** :
   - un compte de **lecture** (chercher dans la base) ;
   - un compte d'**écriture** (indexer), à omettre si la base ne doit jamais être indexée depuis ce poste (voir « Consultation seule » plus bas) ;
3. de leur donner l'accès à un **schéma** (par défaut `agentorium`) : `GRANT USAGE ON SCHEMA …` pour la lecture, `GRANT USAGE, CREATE ON SCHEMA …` pour l'écriture, de sorte que la plateforme puisse créer ses tables dans ce schéma (ou le créer s'il manque, si le compte en a le droit).

Le compte de lecture n'a rien à recevoir de plus sur les tables : en les créant, puis à chaque indexation, le compte d'écriture lui donne `USAGE` sur le schéma et `SELECT` sur les tables de la base. Cela suppose que ces tables appartiennent au compte d'écriture. Si l'administrateur les a créées avec un autre compte, c'est à lui d'accorder ces droits.

Le bouton **Tester** de l'écran de création vérifie tout cela d'un coup : le serveur répond, pgvector est installé (sa version est donnée), le compte de lecture voit le schéma, le compte d'écriture peut créer une table et y insérer une ligne (essai fait dans une transaction toujours annulée : rien ne reste). Pour chaque droit manquant, l'écran dit **ce qu'il faut demander** à l'administrateur, avec les commandes SQL, et propose un message à lui transmettre tel quel.

**Rôle de lecture : ne lui donnez que `SELECT`.** Le compte de lecture de la base de vecteurs (et le compte qui lit la source) ne doit avoir **que** le droit de lire. La plateforme ouvre ses connexions de lecture en lecture seule, mais **elle ne vérifie pas côté serveur** que le compte n'a pas d'autres droits : c'est à l'administrateur de les retirer. Il en va de même du compte de la source : donnez-lui seulement `SELECT` sur la table (ou les tables de la requête).

### 2. La source

Pour une source « table » : l'adresse de connexion de la base qui contient les données (par exemple `postgres://lecteur@serveur:5432/ventes`) et le mot de passe d'un compte qui n'a que le droit de lire. L'adresse **ne doit contenir ni compte ni mot de passe** (c'est refusé à la création) : le mot de passe se saisit à part.

### 3. Les mots de passe

Les mots de passe ne vont jamais dans la définition d'une base, un réglage, un journal ou un paquet d'export : ils sont saisis **une seule fois** et rangés dans le coffre de secrets de la plateforme, **un par base et par rôle** : la source, la lecture des vecteurs, l'écriture des vecteurs. L'écran ne les réaffiche jamais ; en modification, laisser un champ vide ne change rien.

### 4. Les ressources du poste

- **Dimensions des vecteurs.** pgvector indexe les vecteurs jusqu'à **2 000 dimensions** (type `vector`) et, passé ce nombre, utilise le type `halfvec` jusqu'à **4 000 dimensions**. Un modèle d'indexation au-delà est **refusé à la création** (et au changement de modèle), avec un message en français : choisissez un autre modèle.
- **Disque.** Les vecteurs prennent environ `extraits × dimensions × 4 octets` (2 octets par valeur en `halfvec`), plus le texte des extraits, plus les index. L'estimation (voir plus bas) chiffre le tout. Le disque du poste qui fait tourner PostgreSQL doit pouvoir le recevoir.
- **Temps.** Le temps d'indexation dépend surtout du **modèle d'embedding** et de la machine. Avec un modèle local sur un poste ordinaire, plusieurs millions d'extraits demandent **des jours**. L'estimation donne une durée mesurée sur un échantillon : si elle est trop longue, réduisez les colonnes de texte, restreignez la table (une requête avec un filtre de date) ou utilisez une machine avec carte graphique.
- **Les extraits de texte vivent dans la base de vecteurs.** Ce n'est pas qu'un index : le texte des lignes indexées (colonnes de texte et d'informations) est **copié** dans la base PostgreSQL des vecteurs. L'écran le rappelle à la création. Les droits d'accès à cette base doivent donc être au moins aussi stricts que ceux de la source. Le modèle d'indexation reste libre ; avec Ollama en local, aucun texte ne part chez un fournisseur extérieur. Une base marquée **sensible** n'accepte que des embeddings locaux (voir [Skills, connaissance et connecteurs](skills-knowledge.md)).

## Créer la base

Dans **Connaissance & Chat**, créez une base et réglez :

1. **Stockage des vecteurs : PostgreSQL.** Hôte, port, base, schéma, compte de lecture, compte d'écriture (facultatif), mots de passe, TLS. Cliquez **Tester** et corrigez jusqu'à « Base prête ». Avec TLS demandé, la connexion est chiffrée mais **le certificat du serveur n'est pas vérifié** ; sans TLS demandé, elle tente le chiffrement et l'accepte absent.
2. **Source : table.** Choisissez le moteur (PostgreSQL, SQLite, MySQL) et l'adresse, puis **Tester la connexion et lire les tables**. Choisissez :
   - la **table**, ou une **requête de lecture** (un seul `SELECT`, éventuellement avec `WITH` ; tout mot d'écriture est refusé) ;
   - la colonne **identifiant** : obligatoire, **unique**, **jamais nulle**. Types acceptés : texte, entiers, uuid, dates et heures ; pour un autre type (numérique décimal, binaire), la plateforme explique comment le convertir (`CAST(colonne AS BIGINT)` ou `AS TEXT`) ;
   - les colonnes de **texte** : c'est ce qui est cherché. Chaque ligne devient un document « colonne : valeur » par colonne renseignée, tronqué à 100 000 caractères avec une mention ;
   - les colonnes d'**informations** : rendues avec chaque résultat (statut, motif, date…) et **filtrables par égalité** ;
   - la colonne de **date de modification** : facultative, mais recommandée (voir « Mises à jour »).
3. Le modèle d'indexation, comme pour toute base.

À la création, la plateforme ne lance **aucune indexation** : elle propose l'estimation.

### Ce que « Tester » vérifie sur la source

« Tester » **se connecte réellement** à la source, depuis la machine qui fait tourner la plateforme (le serveur d'équipe, sur un serveur), avec le mot de passe saisi. Il ne se contente pas d'ouvrir la connexion : il lit un échantillon et refuse ce qui ferait perdre des lignes sans le dire.

- Les colonnes existent et leur type est pris en charge.
- L'**identifiant** n'est jamais nul et **unique** : une contrainte d'unicité sur cette seule colonne suffit ; sinon la plateforme compte les doublons d'un échantillon, puis fait un comptage complet. Si l'unicité ne peut pas être prouvée, c'est un **problème bloquant** (demandez un index unique).
- La **date** n'est jamais nulle, et est indexée (sinon un avertissement chiffre le coût).
- Nombre de lignes, taille estimée, lignes sans texte dans l'échantillon.

Les **problèmes** bloquent la création dans l'écran ; les **avertissements** informent. Le **serveur** refait ce contrôle au lancement de chaque première passe (pas à sa reprise après une interruption : ce qui est déjà lu a été contrôlé ; un arrêt demandé pendant ce contrôle l'interrompt), quelle que soit la façon dont elle est demandée (écran, commande, API) : une source qui a un problème (identifiant en double ou nul, date nulle, type non pris en charge, source injoignable) est **refusée**, avec le problème nommé, et rien n'est indexé. La création et la modification d'une base, elles, ne se connectent pas à la source (elle peut être momentanément injoignable) : c'est la première passe, obligatoire après toute création ou modification de la source, qui bloque.

## La première indexation

### Estimation, puis confirmation

Avant la première passe, l'écran affiche une **estimation** : nombre de lignes, taille de la source, **durée estimée** (mesurée en lisant, découpant et vectorisant 200 lignes avec le modèle de la base), place nécessaire (vecteurs, texte, source), et les avertissements. La passe ne démarre qu'après votre **confirmation** (une case à cocher). Si la durée n'a pas pu être mesurée (échantillon sans texte), l'écran le dit et demande une seconde confirmation.

Cette règle est tenue partout : **une première passe non confirmée n'est jamais lancée** par la surveillance, par la vérification à l'usage, par l'API ou par une application exportée. Elle reste « à reprendre » jusqu'à ce que vous la lanciez vous-même depuis l'écran. Après un redémarrage de la plateforme, la confirmation est perdue : relancez-la depuis l'écran. Si vous modifiez la source (table, colonnes, requête…), la première passe est de nouveau à confirmer.

**Changer de table ou de requête ne vide pas l'index.** La nouvelle première passe ajoute les lignes de la nouvelle source ; les documents de l'ancienne restent jusqu'à la comparaison des suppressions. Si **aucun** ancien identifiant n'existe dans la nouvelle source, cette comparaison est **retenue** (« la source est vide ou injoignable… rien n'a été supprimé ») à chaque vérification automatique, jusqu'à ce que vous lanciez vous-même une indexation depuis l'écran, qui fait foi et retire les anciens documents. Pour repartir d'un index vide, créez plutôt une nouvelle base.

### Avancement, pause, arrêt, reprise

- L'écran montre les lignes **faites**, **restantes**, la **vitesse** et l'estimation de ce qui reste.
- **Pause** : la passe s'arrête entre deux lots, garde sa place, et reprend avec **Reprendre**. Le temps de pause n'entre pas dans la vitesse.
- **Arrêter** (ou un arrêt brutal : coupure de courant, plateforme fermée) : chaque lot est écrit avec sa position **dans la même transaction**. Au redémarrage, la passe **reprend au dernier lot écrit** : aucune ligne ne manque, aucun doublon n'apparaît.
- La base reste **interrogeable** pendant l'indexation, marquée « **incomplète** » tant que la première passe n'est pas finie (avec la raison : en cours, en pause, arrêtée, échecs…).
- Dans PostgreSQL, l'**index rapide** (HNSW) n'est construit qu'à la fin d'une passe complète. Avant, la recherche compare les vecteurs un à un : correcte, mais plus lente. Si sa construction échoue, la passe réussit quand même et l'écran le signale (« index de recherche rapide non construit »).

### Ce qui n'a pas pu être lu : jamais en silence

Une ligne en échec **n'arrête pas le lot** : elle est comptée et **listée avec sa raison** (bouton des échecs de l'écran, regroupés par raison). Sont comptés en échec :

- une ligne **sans texte** (colonnes vides ou blanches) ;
- une ligne dont le texte est refusé par le modèle d'embedding ;
- une ligne à **identifiant NULL** (jamais lisible : listée sous « identifiant NULL ») ;
- une ligne à **date NULL** quand une colonne de date est réglée (les 1 000 premières sont nommées, le reste est compté en une entrée).

Les lignes à identifiant ou date NULL apparues après la première passe sont recomptées **à chaque passe** : elles sont dites, pas écartées. Une ligne déjà indexée dont la date devient NULL, ou dont le texte est vidé, est retirée de l'index ; ces retraits sont comptés **tous ensemble** (dates devenues NULL — toutes, même au-delà des 1 000 que la liste nomme — et textes vidés), une seule fois en fin de passe, et suivent la même protection que les suppressions : s'ils touchent plus de la moitié des lignes indexées **au début de la passe** (après un refus, celles du début de la passe refusée, jusqu'à confirmation : les lignes ajoutées entre-temps ne font pas passer les retraits) lors d'une vérification automatique, rien n'est retiré (pas même une partie). Tant qu'ils ne sont pas faits (passe arrêtée, erreur, protection), la passe suivante relit toute la source pour les retrouver et la vérification est retenue, jusqu'à une indexation lancée depuis l'écran. Une ligne en échec disparaît de la liste quand elle est écrite plus tard, ou quand elle disparaît de la source.

**Dix lots d'affilée entièrement en échec arrêtent la passe**, avec la dernière raison (service d'embedding en panne, source injoignable, type d'identifiant non géré…). Corrigez, puis relancez : la passe reprend au dernier lot écrit.

## Mises à jour

Une fois la première passe finie, la surveillance (ou la vérification à l'usage, voir [Surveillance des sources](skills-knowledge.md#surveillance-des-sources)) tient la base à jour. La **cadence** par défaut est celle du réglage `sync` de la source :

| Réglage | Valeur par défaut | Sens |
|---|---|---|
| `overlap_minutes` | 10 | marge de recouvrement de la lecture par date |
| `deletions_every_hours` | 24 | comparaison des identifiants pour détecter les suppressions |
| `full_every_days` | 7 | relecture complète, comparée par empreinte |

Une valeur à 0 rend l'opération due à chaque vérification. Ces réglages se modifient dans la définition JSON de la source (champ `sync`), pas dans l'écran ; les changer **ne relance pas** la première passe.

- **Avec une date de modification** : chaque vérification reprend sur le couple **(date, identifiant)**, reculé de la marge de recouvrement. Cela évite de rater les lignes qui partagent la même date et les écritures validées en retard. Seules les lignes dont l'empreinte a changé sont revectorisées ; les autres ne sont pas réécrites.
- **Sans date** : entre deux relectures complètes, seules les lignes **après la dernière position** (les nouvelles) sont lues. Les lignes modifiées ne sont rattrapées qu'à la relecture complète, tous les `full_every_days` jours, comparée par empreinte. Un avertissement de coût s'affiche à l'estimation.
- **Relecture complète périodique** : pour toute source, avec ou sans date, elle rattrape ce que la date a manqué.
- **Suppressions** : les identifiants de l'index sont comparés à la source par lots (une fois par jour par défaut). La **protection contre les retraits massifs** s'applique ici aussi : si la source a perdu plus de la moitié des lignes d'un coup, est vide ou injoignable, **rien n'est retiré** et la base affiche une erreur ; seule une indexation manuelle (**Indexer**) accepte ce résultat. Une ligne devenue inutilisable (texte vide, date devenue NULL) est retirée de l'index et listée.

## Chercher

La recherche est la même que pour toute base : par le sens et par les mots, fusionnés. Chaque résultat rend en plus l'**identifiant de la ligne** et ses **informations** (statut, motif…), affichés dans les citations du chat, dans les résultats de l'outil de recherche des agents et dans `/api/search` (champs `row_id` et `info`).

- **Filtres par égalité** sur les colonnes d'informations (`statut = ouvert`) : argument `filters` de l'outil de recherche et de `/api/search`, filtres de l'étape « Recherche ». Une colonne qui n'est pas une colonne d'informations est refusée, avec la liste de celles qui sont permises. Si plusieurs bases sont interrogées, celles qui n'ont pas la colonne sont écartées et **nommées** (note dans le texte, en-tête `X-Bases-Ecartees` pour `/api/search` : chaque nom encodé en pourcent, séparés par une virgule).
- **Une recherche filtrée est exacte** : le filtre désactive l'index rapide et compare tous les vecteurs retenus. Le résultat est juste, mais sur une très grande base avec un filtre peu sélectif elle peut être **lente**.
- La recherche par mots utilise le français, **sans traitement des accents** : « securite » ne trouve pas « sécurité » par les mots (la recherche par le sens, elle, le trouve).
- **Étape « Recherche » dans un pipeline.** Un outil maison n'a pas accès à la recherche ; l'étape « Recherche » du Studio la fait et passe les lignes à l'étape suivante (voir [Le nœud Recherche](studio.md)). Une base sensible n'est lue que si tout le pipeline reste sur des modèles locaux (Ollama), sans requête HTTP ni sous-pipeline. Une base **d'agent** n'est lue que depuis un pipeline où travaille son agent (ou un agent auquel elle est attribuée) : ailleurs, l'étape est refusée à l'exécution (« introuvable ou non autorisée »). L'enregistrement de l'étape ne refuse qu'une base d'agent qui n'appartient plus à aucun agent : l'agent de la base peut rejoindre le pipeline ensuite. Une base **d'équipe** reste lisible par toute étape.

## Application exportée : consultation seule ou mises à jour

Les vecteurs ne sont **jamais copiés** dans le paquet : l'application exportée lit la même base PostgreSQL. À l'export d'un **pipeline** en application, on choisit base par base (une application de **chat**, elle, lit toujours en consultation seule) :

- **Consultation seule** (par défaut) : l'application cherche avec le compte de lecture et **n'indexe jamais**. Le compte d'écriture ne part pas.
- **Avec mises à jour** : l'application a aussi le compte d'écriture et indexe. **Un seul écrivain à la fois, plateforme comprise** : un droit d'écriture à durée limitée (bail) est tenu dans PostgreSQL ; un second écrivain est refusé avec le nom de celui qui écrit et l'heure de fin. Si l'écrivain plante, son droit expire et le suivant le reprend. L'écran de la plateforme et la page de l'application affichent qui tient le droit.

L'application exportée **demande les adresses à la configuration**. Les mots de passe se saisissent avec `cles`, jamais dans le paquet. L'adresse de la base de vecteurs et celle de la source se **saisissent dans l'application** (page « Bases de connaissance »). Le détail de ce qui se configure, des variables d'environnement et du bail est dans [Exporter un pipeline en application autonome](application-pipeline.md#bases-dans-postgresql) ; les bases lues seulement par une étape « Recherche » partent aussi avec l'application.

Une application « avec mises à jour » ne peut pas faire la **première passe** (elle ne sait pas estimer ni confirmer) : la plateforme doit l'avoir terminée avant l'export, sans quoi l'application attend un ordre qu'elle ne peut pas donner.

## Espace d'équipe

Sur un serveur d'équipe, une base à **source « table »** ou à **stockage PostgreSQL**, ainsi que le test d'un stockage et l'estimation d'une table, sont **réservés aux administrateurs** : l'adresse du serveur de données est choisie par celui qui crée la base, et c'est le serveur qui s'y connecte. Un éditeur ne peut pas en créer, en modifier ni les essayer ; il peut, bien sûr, interroger les bases qui lui sont ouvertes.

## Bilan de santé

Le bilan de santé (Connecteurs & Paramètres → Espace → Bilan de santé) gagne une ligne **Stockage PostgreSQL** par base rangée dans PostgreSQL : le serveur répond-il, pgvector est-il installé, les comptes ont-ils les droits ? Quand rien n'est configuré, la ligne est « sans objet ». L'essai d'écriture se fait dans une transaction annulée. Les mots de passe ne figurent jamais dans le bilan.

## Limites connues

- **SQL PostgreSQL jamais essayé contre un vrai serveur lors de cette livraison.** Les essais qui exigent PostgreSQL avec pgvector existent (marqués `#[ignore]`, lancés avec `AGENTORIUM_TEST_PG_URL` sur une base jetable) mais n'ont pas tourné dans l'environnement de développement. Faites un premier essai sur une petite table avant de lancer une grande base.
- **MySQL, Docker et Linux** : le SQL MySQL est vérifié par sa génération, pas contre un serveur ; le décodage réel des colonnes non signées n'est pas essayé.
- **Date numérique ou texte libre** (un nombre d'époque, un texte qui n'est pas une date ISO) : la plateforme ne sait pas reculer d'une marge, elle **relit toute la table** à chaque vérification par date. C'est exact, mais coûteux : préférez une vraie colonne de date et d'heure.
- **La comparaison complète** (relecture complète et suppressions) **n'est pas reprise après un arrêt** : elle repart du début. L'identifiant d'une ligne à date NULL au-delà des 1 000 premières n'est pas nommé : ces lignes gardent leur ancien contenu.
- **Échec de vectorisation** d'une ligne déjà indexée : l'ancien contenu est gardé (l'échec peut être passager), la ligne est listée.
- **Une ligne refusée par le modèle** au milieu d'un lot est traitée ligne par ligne, dans un temps borné (10 minutes) : au-delà, le lot est refait.
- **Le bail ne couvre que les passes d'indexation.** Supprimer une base ou changer son modèle le prend aussi, mais les opérations de structure (création des tables) n'y sont pas soumises. Une perte de bail est détectée au plus tard en 40 secondes : dans ce cas extrême, deux écrivains peuvent se chevaucher brièvement, sans doublon (les écritures sont idempotentes).
- **Supprimer une base PostgreSQL** exige que son serveur réponde, sauf pour une base en consultation seule (la définition part, les tables distantes restent en place).
- **Variables d'environnement PostgreSQL** (`PGHOSTADDR`, `PGOPTIONS`, `PGSSLROOTCERT`, `PGSSLCERT`, `PGSSLKEY`) : renseignées, elles sont **refusées** avec un message qui nomme la variable, parce que la connexion ne doit dépendre que de ce que vous avez saisi. Les autres variables `PG…` et le fichier `.pgpass` sont ignorés.
- **Source `MySQL`/`PostgreSQL` par une requête** : l'unicité de l'identifiant se prouve par un comptage complet, une seule fois, à « Tester » ; c'est long sur une très grande table (demandez plutôt un index unique).
- **Écran** : les composants de l'interface n'ont pas de tests de rendu ; une erreur au lancement de la première passe n'est plus visible une fois la boîte de dialogue fermée : relancez depuis l'écran pour la revoir.

Voir aussi : [Skills, connaissance et connecteurs](skills-knowledge.md), [Application exportée](application-exportee.md), [Exporter un pipeline en application autonome](application-pipeline.md), [Dépannage](depannage.md).

## Estimer, relire, demander les droits

- **Estimer avant de créer** : calcule le volume et le coût de l'indexation sans rien créer. **Créer et estimer** fait les deux.
- **Relire toute la table** à la demande, sans attendre la comparaison complète hebdomadaire. Dans une application exportée : `POST /api/knowledge/{id}/compare`.
- **Copier la demande pour l'administrateur** : après un essai de connexion PostgreSQL qui échoue faute de droits, ce bouton prépare le texte à envoyer à l'administrateur de la base.
