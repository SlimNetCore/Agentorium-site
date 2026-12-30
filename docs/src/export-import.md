# Export, import et sauvegardes

## Le « Paquet Agentorium »

Un **paquet** contient tout ce qu'il faut pour reproduire une équipe sur une autre machine : pipelines, agents, relations, skills, paramètres de pipeline et mode. Les **clés API ne sont jamais incluses**.

- **Exporter** : bouton **Exporter** du Studio → « Outil cible » : **Paquet Agentorium (tout)**. Cochez les pipelines à inclure et indiquez le « Dossier où écrire le paquet » : un fichier `.agentorium.json` y est écrit.
- **Importer** : bouton **Importer** → « Dossier à importer », puis **Importer**. Il n'y a pas d'aperçu avant : si un pipeline du même nom existe, choisissez **Écraser l'existant** (l'ancien pipeline, son historique et les agents qu'il était seul à utiliser sont supprimés) ou **Créer un autre** (suffixe « (import) »). Un compte rendu s'affiche ensuite.

Pour une base rangée dans PostgreSQL, le paquet n'emporte que sa définition : les vecteurs restent dans PostgreSQL et aucun mot de passe ne part (voir [Grandes bases dans PostgreSQL](grandes-bases.md#application-exportée--consultation-seule-ou-mises-à-jour)). Les bases lues seulement par une étape « Recherche » voyagent dans le paquet par leur **nom** ; à l'import, une base d'ici portant ce nom prend leur place, une base absente est signalée.

Un paquet emporte aussi les [outils maison](outils-maison.md) : ceux des étapes « Outil » et des listes d'outils des agents, et tous les outils actifs si un agent a « tous les outils ». Des secrets d'outils, seuls les **noms** et descriptions partent, jamais les valeurs ; les dossiers de données ne partent pas.

À l'import, **les outils arrivent inactifs** : relisez-les et activez-les dans *Outils*, puis saisissez les valeurs des secrets. Si un outil du même nom existe déjà, celui du paquet prend un nom en `_import`, et le pipeline importé le suit.

D'autres cibles d'export existent dans la même fenêtre : **Claude Code**, **GitHub Copilot**, **OpenCode**, et **Application autonome (serveur, API, clés)**, qui fait du pipeline une application à part : voir [Exporter un pipeline en application autonome](application-pipeline.md). L'application de chat (page, iframe, bulle) est un autre export, depuis **Connaissance & Chat → Exporter en application** : voir [Application exportée](application-exportee.md).

## Sauvegardes

La base est sauvegardée automatiquement dans `sauvegardes/` à côté de `agentforge.db` : à chaque démarrage, une fois par jour, et avant une mise à jour. Dans Connecteurs & Paramètres → Espace → **Sauvegardes**, vous pouvez en créer une à la demande et **restaurer** une version précédente. Il n'y a pas de bouton pour supprimer les anciennes : retirez-les depuis le dossier. Le détail est dans [Exploitation](exploitation.md#sauvegardes).

| Quand | Fichier | Combien sont gardés |
|---|---|---|
| À chaque démarrage | `agentorium-<date>.db` | 10 |
| Une fois par jour, tant que l'application ou le serveur reste ouvert | `agentorium-<date>.db` | les mêmes 10 |
| Avant qu'une nouvelle version modifie la base | `avant-mise-a-jour-<date>.db` | 3 |
| À la demande | `manuelle-<date>.db` | toutes |

Les variables d'environnement des serveurs MCP sont chiffrées dans la base ; leur clé est dans le coffre des secrets (trousseau du poste, ou fichier chiffré d'un serveur d'équipe), pas dans la sauvegarde. Une sauvegarde restaurée sur un autre poste garde donc les serveurs MCP, mais leurs variables se saisissent de nouveau.

Le réglage `backups` change le rythme et le nombre : `{"every_hours": 6, "keep": 30}` ; `every_hours` à 0 coupe la sauvegarde périodique. Une mise à jour qui se passe mal se rattrape en réinstallant la version précédente puis en restaurant le fichier `avant-mise-a-jour-…`.

Ces copies sont dans le même dossier que la base : **copiez `sauvegardes/` sur un autre disque** pour être protégé d'une panne de disque. Sur PostgreSQL, voir [le mode serveur](serveur.md#sqlite-ou-postgresql).

> Un bandeau d'alerte système apparaît si un problème est détecté (base vide alors que des sauvegardes existent, par exemple). **Fermez l'application avant de copier ou modifier `agentforge.db` à la main**, et faites toujours une copie d'abord.

## Importer un dossier d'agents

*Importer* accepte aussi un dossier qui n'est pas un paquet Agentorium : la racine d'un projet, son dossier `.claude`, `.github` ou `.opencode`, ou directement un dossier d'agents (un fichier `.md` par agent). Tous les sous-dossiers sont lus, et un seul pipeline est créé avec tous les agents trouvés.

Les relations entre agents sont déduites, de la source la plus sûre à la moins sûre :

| Source | Relation créée |
|---|---|
| Commande ou prompt d'orchestration (`commands/`, `prompts/`) | Les agents cités se suivent ; « relit le travail de » crée une revue |
| En-tête d'un agent (`handoffs`, `agents`, `subagents`, `delegates`) | L'agent délègue à ceux qu'il nomme |
| `CLAUDE.md`, `AGENTS.md`, `README.md`, à la racine ou dans un sous-dossier | Comme une commande, s'il cite au moins deux agents |
| Fichiers numérotés d'un même dossier (`01-plan.md`, `02-brouillon.md`) | Ils se suivent dans l'ordre des numéros |
| Sous-dossiers numérotés (`1-analyse/`, `2-realisation/`) | Chaque étape passe la main à la suivante |
| Agent responsable d'un dossier : `orchestrateur`, `lead`, `chef`, `coordinateur`…, ou l'agent qui porte le nom du dossier | Il délègue aux agents du dossier et à l'entrée de chaque sous-dossier |
| Agent qui en cite un autre dans ses instructions | Il lui passe la main |

Le numéro d'ordre ne fait pas partie du nom de l'agent. Deux agents de même nom dans deux sous-dossiers sont gardés tous les deux : le second prend le nom de son dossier en préfixe. Un `README.md` n'est jamais un agent. Dans un projet de code, un `.md` sans en-tête et hors d'un dossier `agents/` reste de la documentation. La règle du responsable ne s'applique que s'il y a des sous-dossiers : à plat, le nom d'un agent ne suffit pas à créer des liens.

Relisez toujours le schéma obtenu dans le Studio : ces règles lisent des noms et une arborescence, pas le sens des instructions.

## Ce que contient un paquet

Les pipelines cochés avec leurs agents, les skills **approuvés**, les mémoires, les réglages, les instances et leurs jeux d'essais, les serveurs MCP, les connexions **sans leurs jetons**, les outils maison et le **nom** de leurs secrets.

N'y sont jamais : les clés d'API, les jetons du trousseau, les bases de connaissance (à réindexer).

La case « Inclure les variables d'environnement des serveurs MCP (peuvent contenir des jetons en clair) » est **décochée au départ** : les noms des variables sont gardés, leurs valeurs vidées. Ne la cochez que pour un paquet qui ne quittera pas vos mains.
