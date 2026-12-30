# Les instances

Une **instance** est une déclinaison d'un pipeline : les mêmes agents et les mêmes liens, mais ses propres réglages, son propre dossier et sa propre mémoire. Cette page explique quand en créer, ce qu'une instance possède en propre, et comment les faire tourner côte à côte.

## À quoi ça sert

Un même pipeline sert souvent à plusieurs cibles : un projet par client, un dépôt par équipe, un environnement de test et un de production. Plutôt que de copier le pipeline (et de corriger ensuite chaque copie), on crée une instance par cible. Une amélioration du pipeline profite à toutes.

## Ce qui est commun, ce qui est propre

| Commun à toutes les instances | Propre à chaque instance |
|---|---|
| les agents et leurs consignes | le dossier de travail (son « espace ») |
| les liens | la mémoire |
| la définition des paramètres | les valeurs de lancement |
| | modèles, température, itérations |
| | outils, connexions, skills |
| | garde-fous |
| | déclencheur et mode d'exécution |
| | jeu d'essais, historique, accès |

Dans la fiche d'un agent, deux cadres le rappellent : « Propre à l'instance « X » » et « Commun à toutes les instances ».

Une instance lit aussi la **Mémoire commune** du pipeline. Dans la mémoire d'une instance, **Rendre commune** partage une note avec toutes.

## Créer et gérer les instances

1. Dans le Studio, bouton **Instances** (dans le panneau **Actions**), puis **Gérer**.
2. Dans la fenêtre « Instances — … », cliquez sur **Ajouter une instance**.
3. Donnez-lui un **nom** et un **espace** (le nom de son dossier), puis **Enregistrer**.

| Règle | |
|---|---|
| Nombre | 200 instances au plus par pipeline |
| Nom et espace | 60 caractères au plus, uniques dans le pipeline |
| Espace | un simple nom de dossier, sans point au début ; quelques noms sont réservés (`runs`, `exports`, `entrees`…) |

- **Renommer** : changez le nom dans la même fenêtre.
- **Changer l'espace** ne déplace aucun fichier : l'instance travaillera dans le nouveau dossier, l'ancien reste en place.
- **Retirer** une instance efface sa mémoire, ses droits d'accès, son jeu d'essais et l'état de son déclencheur. Son dossier et ses exécutions passées restent. C'est refusé tant qu'une de ses exécutions tourne ou attend.
- Il n'y a pas de bouton pour **dupliquer** une seule instance. Dupliquer le pipeline copie ses instances, avec des espaces suffixés « -copie ».

## La barre des instances

<div class="ag-fig">

![La barre des instances](images/instances.png)

*La barre des instances, sous le nom du pipeline.*
</div>


Elle s'affiche en haut du Studio dès que le pipeline a des instances.

- Un compteur : « 3 instances · 2 en cours ».
- L'onglet **Général** : le pipeline sans instance, et ses exécutions.
- Un onglet par instance. Toutes sont affichées ; quand elles ne tiennent pas, **deux flèches** font défiler la barre à gauche et à droite.
- À partir de sept instances, le bouton **Toutes les instances (n)** ouvre une liste avec recherche, celles en cours d'abord.
- L'éclair ⚡ marque l'instance qui reçoit les lancements automatiques.
- Quand l'onglet affiché est au repos et qu'une autre instance travaille, un rappel « En cours dans « X » — Voir » y conduit.

Le dernier onglet choisi est retenu pour chaque pipeline.

> **Les boutons du Studio agissent sur l'onglet affiché.** Garde-fous, Mémoire, Déclencheur, Mode, Accès, Lancer : avec un onglet d'instance, ils règlent ou lancent cette instance ; avec « Général », le pipeline.

## Régler une instance

Affichez son onglet, puis utilisez les mêmes boutons que pour le pipeline.

**Garde-fous.** Une instance peut avoir les siens. Ils **remplacent** ceux du pipeline pour ses exécutions : une instance peut donc être plus stricte, ou moins. « Revenir à ceux du pipeline » les retire. Les garde-fous généraux et la politique de l'espace s'appliquent toujours. Voir [Sécurité et confidentialité](securite.md).

**Agents.** Dans la fiche d'un agent, le cadre « Propre à l'instance » change son modèle, ses outils, ses connexions ou ses skills pour cette instance seulement.

**Accès** (espace d'équipe, administrateurs). Une instance peut être réservée à certains groupes ou membres, comme un pipeline.

Les réglages d'une instance valent aussi pour ses sous-agents, pour l'orchestrateur et pour ses lancements automatiques.

## Lancer une instance

| Façon | Comment |
|---|---|
| À la main | afficher son onglet, puis **Lancer** |
| Par déclencheur | soit cocher « Reçoit les lancements automatiques (déclencheur) » sur une instance (une seule au plus), soit donner à l'instance son propre déclencheur |
| Par l'API du serveur | champ `instance` : son identifiant ou son nom |
| Dans une application exportée | champ `instance` : son identifiant seulement |

Sans instance indiquée, c'est le pipeline « Général » qui tourne. Voir [Lancer un pipeline](lancer.md).

## Plusieurs instances en même temps

Deux instances peuvent tourner en même temps ; chacune prend une place parmi les exécutions en parallèle.

- **Sur le disque**, elles sont séparées : chacune a son dossier.
- **À l'écran**, chaque onglet montre son exécution en cours, sinon la dernière. Le canevas, l'orchestrateur et les consoles suivent l'onglet affiché ; on retrouve ses consoles en revenant sur l'onglet.

> **Deux exécutions de la même instance partagent le même dossier.** Rien ne les empêche d'écrire dans les mêmes fichiers. Si une instance doit traiter plusieurs demandes à la fois, créez plusieurs instances, ou laissez les exécutions se suivre.

## Les fichiers d'une instance

Le nettoyage automatique ne touche **jamais** aux espaces des instances : leurs fichiers restent d'une exécution à l'autre, ce qui est le but (un dépôt cloné, un projet en cours). Surveillez leur taille dans **Espace disque** et nettoyez-les à la main si besoin.

## Bien s'en servir

- Une instance par **cible durable** (client, dépôt, environnement), pas par demande.
- Mettez dans le pipeline ce qui vaut pour tous, dans l'instance ce qui change : le dossier, les connexions, les valeurs de lancement.
- Donnez aux espaces des noms courts et parlants : ce sont des noms de dossiers.
