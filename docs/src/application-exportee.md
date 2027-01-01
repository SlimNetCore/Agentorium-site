# Application exportée : chat, widget et iframe

*Exporter en application autonome* (bouton **Exporter en application** de l'écran Connaissance & Chat ; le bouton « Exporter » du chat, lui, enregistre la conversation) crée un dossier qui fonctionne sans Agentorium : les agents choisis, leurs bases de connaissance indexées et `agentorium-serve`, un serveur qui contient tout. À l'export, on choisit le modèle de langage (celui de chaque agent, ou un seul pour tous), le thème, l'icône et le logo du chat. Le fichier `cles.bat` du dossier reçoit les variables attendues : collez-y votre clé. Chaque agent emporte les bases marquées « dans le chat · exportée » dans le panneau Connaissance.

## Passerelle (proxy) du fournisseur de modèle

Si, dans Agentorium, vous faites passer un fournisseur par une passerelle (Paramètres), l'export la reprend sous la forme d'une variable `AGENTORIUM_ANTHROPIC_URL` (ou `_OPENAI_URL`, `_GEMINI_URL`…) : une ligne de `start.bat` sous Windows, de `cles.sh` sous Linux/macOS, et une variable du dossier `docker`.

- Variable renseignée : la clé est envoyée à cette passerelle.
- Variable vide ou absente : la clé est envoyée au fournisseur par défaut.

Une variable déjà définie sur la machine l'emporte. Sans cette adresse, une clé qui ne vaut que par la passerelle est refusée par le fournisseur (« invalid x-api-key »).

Ce dossier se livre de trois façons, avec la **même interface de chat**.

| Livraison | Adresse | Usage |
|---|---|---|
| Application autonome | `http://hôte:port/` | Page de chat complète, avec historique des conversations |
| Iframe | `http://hôte:port/embed` | Le chat dans une page ou un intranet existant |
| Widget (script) | `http://hôte:port/widget.js` | Une bulle de chat flottante à ajouter à n'importe quelle application web |

L'API REST et sa documentation Swagger (`/docs`) restent disponibles pour une intégration sur mesure.

## Les fonctions du chat

Ce sont celles du chat de connaissance d'Agentorium :

- réponse **en flux**, avec des citations `[n]` cliquables qui ouvrent l'extrait (fichier, lignes) ; la **question réécrite** pour la recherche est indiquée sous la réponse ;
- **filtre de fichiers** : limiter la recherche à certains fichiers, avec une recherche dans la liste ;
- **bases interrogées** : parmi celles de l'agent (toutes par défaut), plus *plus de contexte* (25 extraits au lieu de 10) et *re-classement* par le modèle ;
- **modifier** une question envoyée, **régénérer** (aussi avec plus de contexte), **arrêter**, **copier**, noter 👍 / 👎 ;
- **exporter** la conversation en Markdown ;
- **historique** des conversations, conservé dans le navigateur de l'utilisateur (40 au plus) ; thème clair ou sombre ;
- **[rappel des réponses](confiance.md#rappel-des-réponses)** : en rouvrant une conversation, une mention apparaît sous les réponses dont le document a changé (pas dans le widget) ;
- plusieurs agents : un sélecteur apparaît dès qu'il y en a deux ou plus.

## Intégrer le chat dans une application existante

Dans la fenêtre d'export, la section **Intégration dans d'autres applications (facultatif)** demande :

- les **origines autorisées** : les pages (`https://intranet.exemple.fr`, `https://crm.exemple.fr`…) qui pourront afficher le chat ; une origine s'écrit `https://hôte[:port]`, sans chemin ;
- le **titre** de la bulle et sa **couleur** d'accent (facultatifs).

L'export génère une **clé de widget** aléatoire et affiche les deux extraits à copier ; le fichier `integration.html` du dossier les reprend.

```html
<!-- Bulle de chat : à coller avant </body> -->
<script src="https://assistant.exemple.fr/widget.js" data-key="CLÉ" defer></script>

<!-- Ou le chat dans la page -->
<iframe src="https://assistant.exemple.fr/embed#k=CLÉ" title="Assistant" style="width:100%;height:640px;border:0"></iframe>
```

Remplacez l'adresse par celle de votre serveur (derrière un proxy HTTPS en production). Le script accepte `data-title`, `data-accent` (couleur) et `data-position="left"`. Le chat s'ouvre dans une iframe : les styles de votre page ne l'affectent pas, et il n'affecte pas les vôtres.

### Sécurité

- La **clé de widget** est publique par nature (elle est dans la page de votre application). Elle n'ouvre que le chat (`/api/info`, `/api/agents`, fichiers d'un agent, `/api/chat`, `/api/chat/stream`) : jamais la recherche brute, la liste des bases ni la réindexation, qui restent réservées à la clé d'API (`AGENTORIUM_API_KEY`). Dans l'iframe, elle passe dans le fragment d'URL (`#k=…`) : elle n'est jamais envoyée dans une requête de page.
- Les **origines autorisées** sont vérifiées par le serveur : une requête de navigateur qui ne vient ni du serveur lui-même ni d'une origine déclarée est refusée (403), et les en-têtes CORS ne sont renvoyés que pour les origines déclarées. La page `/embed` n'accepte d'être mise en iframe que par ces origines (`frame-ancestors`) ; la page `/` ne l'accepte par personne d'autre qu'elle-même.
- **`AGENTORIUM_API_KEY` est obligatoire** dès que le serveur écoute ailleurs que sur la machine locale (`--host 0.0.0.0`, comme dans l'image Docker) : il refuse de démarrer sans elle. Sur la machine locale, sans clé, l'API reste ouverte et la clé de widget n'est pas exigée.
- Les origines se modifient après coup dans `agentorium-app.json`, bloc `widget` (`key`, `origins`, `title`, `accent`, `greeting`, `position`) ; redémarrez le serveur. Pour changer la clé, remplacez `key` (et la valeur `data-key` des pages).
- Un utilisateur du chat voit toutes les bases de l'agent, et lui seul : l'accès n'est jamais élargi par la demande (une base hors accès est ignorée).

## Bases de connaissance et surveillance

**À l'export.** Pour chaque base, la fenêtre d'export demande ce que devient sa source : la **garder** (réglage et contenu indexé partent, et l'application surveille la source dès son démarrage ; les adresses sont nettoyées de tout identifiant, les mots de passe et jetons ne partent jamais) ou la **demander** (la base part vide, avec son type et ses champs de confidentialité, et la source se saisit dans l'application). Les bases *sensibles* gardent leur marque.

**Le panneau.** Dans l'application autonome, le bouton **Bases de connaissance** (absent de la page `/embed` et du widget) ouvre un panneau : par base, son nom, le badge « sensible » le cas échéant, le type et le résumé de la source, l'état de la surveillance (« Vérifiée il y a 3 min · prochaine dans 12 min », « Erreur : … », « Source à définir »), le formulaire de la source (chemin pour un dossier ou un dépôt Git ; adresse, profondeur et nombre de pages pour le web ; adresse, e-mail et espace pour Confluence ; dépôt, tickets et demandes de fusion pour GitHub ; requête JQL pour Jira ; fichier ou adresse pour SQL), **Enregistrer la source**, **Indexer maintenant**, l'interrupteur de surveillance, le **mode** (surveillance permanente ou vérification à l'usage), l'intervalle et le **journal** (50 dernières lignes). Le type d'une base ne change pas dans l'application. Les champs de confidentialité d'une source SQL (tables lisibles, colonnes masquées, requêtes, nombre de lignes) s'affichent en lecture seule : ils se règlent depuis la plateforme, puis se ré-exportent.

**Surveillance permanente** (mode par défaut). Une source distante est vérifiée à l'intervalle choisi : 1 min, 5 min, 15 min (par défaut), 1 h, 6 h ou 24 h. Un dossier ou un dépôt Git local est vérifié toutes les 20 secondes, sans choix d'intervalle. Quand le contenu a changé, la base est réindexée toute seule.

**Vérification à l'usage.** La source n'est vérifiée qu'au moment où la base sert : avant la réponse du chat (page, widget, `/api/chat`, `/api/chat/stream`) et avant une recherche (`/api/search`). La réponse attend la fin de la mise à jour, et seul ce qui a changé est réindexé. Dossier, dépôt Git, GitHub, Jira, Confluence, base SQLite et base SQL avec requête de contrôle sont vérifiés à chaque usage ; un site web et une base SQL sans requête de contrôle au plus une fois par intervalle (15 min par défaut, **À chaque usage** pour toujours vérifier). GitHub, Jira, Confluence, le web, SQLite et SQL avec requête de contrôle sont en outre relus en entier au moins toutes les 24 heures, au premier usage après l'échéance. La première indexation d'une base et le remplacement après un changement de source restent faits tout de suite, quel que soit le mode. Pendant la mise à jour, la bulle de réponse affiche « Mise à jour de la base « X »… » avec le nombre de fichiers traités, puis une ligne sous la réponse (« Base « X » à jour : 2 documents réindexés. ») ; la fenêtre du serveur affiche une ligne horodatée au début et à la fin. Le flux `/api/chat/stream` porte ces informations dans les événements `updating` et `notice` ; la réponse de `/api/search` ne change pas de forme. Le mode, la pause et l'intervalle réglés sur la plateforme partent avec la base à l'export.

**Source qui ne répond pas.** Rien n'est bloqué : une requête réseau sans réponse au bout de 60 secondes compte comme injoignable, et la réponse part sur le dernier index. Le chat le dit sous la réponse (« Base « X » : source injoignable (motif). Le dernier index a servi. »), et le journal note l'erreur une seule fois pour la série. Dans les deux modes, une base en erreur ou sans source interrogée par le chat le signale de la même façon ; une base en pause n'avertit pas.

**Index protégé.** Une source injoignable (réseau coupé, dossier démonté, jeton refusé) ne vide jamais l'index : les anciens documents restent interrogeables, l'erreur est affichée et journalisée, et la base se met à jour dès que la source revient (« Source rétablie »).

**Journal.** Chaque base garde les événements de sa surveillance : changement détecté, réindexation (fichiers indexés et retirés, durée), erreur, source rétablie ou modifiée, surveillance arrêtée ou reprise, avec l'origine (surveillance, manuel, ou utilisation pour une vérification faite quand la base a servi). Aucun secret n'y est écrit.

**Jetons et clés.** Une source Confluence, GitHub, Jira ou SQL par adresse a besoin d'un jeton, qui ne figure pas dans l'export. Saisissez-le avec `cles` (ou `cles.bat`) ; le panneau affiche « Clé à saisir avec cles : NOM » pour chaque clé manquante, par exemple `AGENTORIUM_SECRET_CONNECTOR_JIRA` et `AGENTORIUM_SECRET_CONNECTOR_JIRA_EMAIL` pour Jira, tandis que le mot de passe d'une base SQL (`AGENTORIUM_SECRET_CONNECTOR_SQL`) est facultatif et n'est pas signalé par le panneau.

**Qui peut régler.** Les routes d'écriture (`PUT /api/knowledge/{id}/source`, `PUT /api/knowledge/{id}/watch`, `POST /api/knowledge/{id}/index`) demandent la clé d'API (`AGENTORIUM_API_KEY`). Sans clé d'API configurée, elles ne répondent que depuis la machine locale (`localhost`) : depuis un autre poste, le serveur répond 403 et le panneau affiche son message. La clé de widget ne les ouvre jamais.

**Dossiers interdits.** Le chemin doit être complet. Le serveur refuse comme source un disque entier, un dossier qui contient tout le profil de l'utilisateur, les dossiers du système ou des applications, ainsi que le dossier de l'application et celui de ses données. Une adresse qui contient un identifiant ou un mot de passe est refusée : le secret se saisit avec `cles`.

**Bases MCP.** Une base dont la source est un serveur MCP garde son contenu indexé, mais n'est pas surveillée dans cette application, qui n'a pas de serveurs MCP : le panneau l'indique et n'offre aucun formulaire. À l'export, une telle base ne propose donc pas « Source à saisir dans l'application », et les arguments de ses appels ne sont pas emportés.

**Bases dans PostgreSQL.** Les vecteurs d'une base rangée dans PostgreSQL ne sont jamais copiés dans l'export : l'application de chat les lit sur le serveur, toujours en consultation seule. Voir [Grandes bases dans PostgreSQL](grandes-bases.md#application-exportée--consultation-seule-ou-mises-à-jour) et [Exporter un pipeline en application autonome](application-pipeline.md#bases-dans-postgresql).

**Conteneur.** Dans un conteneur (Docker), le dossier source doit être monté (`-v /chemin/hôte:/données:ro`), puis saisi dans le panneau avec son chemin dans le conteneur ; sinon la source est introuvable.

## Ce que le serveur ajoute à l'API

- `GET /api/agents/{id}/files` : les fichiers indexés que l'agent peut interroger (pour le filtre).
- `POST /api/chat` et `/api/chat/stream` acceptent en plus `files`, `kbs`, `wide` et `rerank` (voir `/docs`).
- `/api/chat/stream` envoie, avant la réponse, `updating` (mise à jour d'une base en vérification à l'usage : `kb_name`, `files_done`, `files_total`) et `notice` (`text` : base mise à jour, en erreur ou sans source).
- `PUT /api/knowledge/{id}/watch` accepte `mode` : `permanente` ou `a_l_usage` (absent : mode courant ; inconnu : 400), et `interval_secs` à 0 pour « à chaque usage ».
- En-tête `X-Widget-Key` : la clé du widget, en plus de `X-API-Key` / `Authorization: Bearer`.

## Compléments

**Le dossier exporté.** `agentorium-serve` (le serveur), `data/agentforge.db`, `agentorium-app.json`, `start` et `cles` (en `.bat` et `.sh`), `integration.html`, `LISEZMOI.md`, et un dossier `docker/`. Port par défaut : 8787.

**Les clés.** Sous Windows, double-cliquez sur `cles.bat` : la saisie est masquée et la clé est gardée chiffrée pour le compte Windows et le poste.

**La bulle.** En plus du titre et de la couleur : une icône, un logo, un thème (classique, océan, forêt, crépuscule, terre, ardoise), la position (`right`, `left`, `top-right`, `top-left`) et l'option « Recherche avancée dans le widget », éteinte au départ.

**Mettre à jour une application déjà exportée.** Dans la fenêtre d'export, cette option ne remplace que le serveur. Arrêtez l'application avant.

**Mention IA.** Si elle est active dans Connecteurs & Paramètres → Agents → Mention IA **au moment de l'export**, l'application l'affiche et les réponses de `/api/chat` portent `ai_generated` et `ai_notice`. Voir [Conformité](conformite.md).

**Réseau.** L'application refuse de démarrer sur une adresse ouverte au réseau sans `AGENTORIUM_API_KEY`. `AGENTORIUM_CORS_ORIGIN` règle les origines autorisées.

**Plafond.** Au plus 60 questions au modèle par minute : ensemble pour ceux qui ont la clé d'API, sinon pour chaque visiteur. Au-delà, la réponse est `429`, et l'en-tête `Retry-After` donne l'attente en secondes. Le nombre se change dans `agentorium-app.json` (`chats_per_minute` ; `0` : pas de plafond). Derrière un proxy installé sur une autre machine, réglez aussi `AGENTORIUM_TRUSTED_PROXIES` (`private`, ou la liste de ses adresses) : sans cela, tous les visiteurs comptent pour un seul.

**Autres routes.** `/api/health`, `/api/matches`, `/api/passage`, `/api/followups`, et, par base, `/api/knowledge/{id}/storage`, `compare`, `vote`, `votes`, `unanswered`. `/api/chat` accepte aussi `search_only` (recherche sans appel au modèle), `picked` et `docs`.
