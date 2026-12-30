# Les sous-agents

Un **sous-agent** est une copie temporaire d'un agent, créée pendant une exécution pour traiter une partie d'une tâche longue. Plusieurs sous-agents travaillent en même temps, puis rendent leur résultat à l'agent qui les a créés. Cette page explique comment les autoriser, ce qui les limite, et comment les suivre.

## À quoi ça sert

Quand une tâche se découpe en parties **indépendantes et longues** (analyser dix modules, lire vingt documents, faire plusieurs recherches), un seul agent les traite l'une après l'autre. Avec des sous-agents, elles avancent en parallèle : l'exécution dure moins longtemps, et chaque partie garde un contexte court.

Les sous-agents n'apportent rien à une tâche courte ou à des étapes qui dépendent l'une de l'autre.

## Ne pas confondre

| | Qui travaille | Comment ça se déclenche | Où ça se règle |
|---|---|---|---|
| **Sous-agent** | une copie temporaire de l'agent | l'agent le décide pendant l'exécution | fiche de l'agent, « Sous-agents en parallèle » |
| **Délégation à un autre agent** | un autre agent du pipeline | l'agent le décide pendant l'exécution | fiche de l'agent, « Peut déléguer à » |
| **Orchestrateur** (mode harnais) | les agents du pipeline, appelés par l'orchestrateur | l'orchestrateur le décide | Studio → **Mode** → Harnais |
| **Nœud « Sous-pipeline »** | un autre pipeline entier | toujours, c'est une étape du graphe | ajout du nœud dans le Studio |

Le **lien** de type « Délégation » est encore autre chose : une simple suite, où B reçoit la sortie de A. Voir [Les types de relations](relations.md).

## Autoriser un agent à créer des sous-agents

C'est **éteint au départ**, et cela se règle agent par agent.

1. Dans le Studio, ouvrez la fiche de l'agent.
2. Dans **Comportement**, réglez **Sous-agents en parallèle** sur un nombre de 1 à 8.
3. Enregistrez.

À 0, l'agent fait tout lui-même.

> Les sous-agents ne sont pas disponibles pour un agent sur **Ollama**.

## Faire en sorte qu'ils soient vraiment utilisés

**La plateforme ne découpe jamais le travail elle-même.** Elle ajoute une règle à la consigne de l'agent : à partir d'un certain nombre de parties indépendantes et longues, les lancer ensemble ; en dessous, faire le travail soi-même. C'est le modèle qui décide.

Pour que la décision soit la bonne :

- **nommez les parties** dans la demande ou dans la consigne de l'agent : « analyse séparément les modules A, B, C et D » marche mieux que « analyse le projet » ;
- vérifiez qu'elles sont **indépendantes** : un sous-agent ne voit ni la conversation de son parent, ni le travail des autres ;
- vérifiez qu'il y en a **assez** : par défaut, l'agent ne découpe qu'à partir de trois parties ;
- si l'agent n'utilise jamais ses sous-agents alors que la tâche s'y prête, baissez « Découper dès » à 2.

## Ce qu'un sous-agent reçoit

Il reprend de son parent : le fournisseur et le modèle, la consigne, les skills, les connexions et les outils, les droits d'outils, les garde-fous du pipeline, la mémoire de l'agent et les réglages de l'instance.

Il ne reprend pas la conversation du parent : il reçoit seulement la consigne que le parent lui écrit. Aucun skill n'est appris à partir du travail d'un sous-agent.

> **Même dossier de travail.** Les sous-agents travaillent dans le dossier de l'exécution, comme leur parent. Rien ne les empêche d'écrire dans le même fichier en même temps : confiez-leur des parties qui touchent des fichiers différents.

## Ce qui revient au parent

Un bloc par sous-agent, avec sa consigne et sa réponse, ou la mention d'une erreur. L'échec d'un sous-agent ne fait pas échouer le parent, qui décide de la suite. Arrêter le parent arrête ses sous-agents.

Si l'agent demande plus de sous-agents que son plafond, ceux en trop ne sont pas lancés et sont listés comme restant à faire.

## Quand un sous-agent échoue

- **Une nouvelle tentative, toute seule.** Un sous-agent arrêté par une panne (modèle injoignable, réseau) est relancé une fois, sous la même identité, avec le rappel de ce qu'il avait déjà fait. Un arrêt voulu n'est pas retenté : annulation, budget de jetons épuisé, limite de tours.
- **Le parent peut le reprendre.** S'il échoue encore, le parent reçoit l'erreur et peut relancer ce même sous-agent là où il s'est arrêté.
- **Vous pouvez le reprendre.** Cliquez la pastille du sous-agent en erreur, sous la carte de son agent : sa console s'ouvre, avec le bouton **Reprendre le sous-agent**. Si son agent travaille encore, la demande lui est transmise et il en reçoit le résultat. S'il a fini, le sous-agent repart à part : ses fichiers et son compte rendu s'ajoutent à l'exécution, mais le parent ne relit pas ce résultat.

## Les limites

**Connecteurs & Paramètres** → **Agents** → **Quotas et autonomie**, section **Sous-agents**. Elles valent pour toute la plateforme.

| Réglage | Au départ | Bornes | Effet |
|---|---|---|---|
| **Niveaux** | 2 | 1 à 3 | 1 : un agent crée des sous-agents ; 2 : ceux-ci peuvent en créer à leur tour |
| **En même temps** | 4 | 1 à 16 | combien travaillent à la fois ; un agent réglé sur 8 en lance 8, quatre par quatre |
| **Jetons par appel** | 600 000 | 10 000 au moins | partagés à parts égales entre les sous-agents d'un même appel ; celui qui épuise sa part est arrêté |
| **Découper dès** | 3 | 2 à 20 | nombre de parties à partir duquel l'agent doit découper |

Ces limites s'appliquent dès l'enregistrement.

S'y ajoutent, par pipeline, dans la fenêtre **Mode** : « Tours maximum par délégation » et « Jetons maximum par délégation ». Ces champs ne s'affichent qu'en mode harnais, mais ils s'appliquent à tout agent appelé par un autre, sous-agents compris. Entre le plafond de délégation, la part du sous-agent et ce qui reste du budget de l'exécution, c'est **le plus petit** qui l'emporte.

## Suivre les sous-agents

<div class="ag-fig">

![Des sous-agents sur le canevas](images/sous-agents-canevas.png)

*Sur le canevas, les sous-agents apparaissent sous leur agent.*
</div>

<div class="ag-fig">

![La cascade d'une exécution](images/cascade.png)

*Dans le suivi, la cascade décale les sous-agents sous leur agent et détaille les outils.*
</div>


**Dans le Studio.** Pendant l'exécution, des pastilles « Sous-agent 1 », « Sous-agent 2 », « Sous-agent 2.1 » apparaissent sous l'agent. Un clic ouvre la console du sous-agent. Vue de loin, une seule pastille indique leur nombre. Un sous-agent ne se met pas en pause séparément.

**Dans le suivi.** Chaque sous-agent a sa ligne, nommée d'après son parent (« Dev · sous-agent 2 »). Dans l'onglet **Cascade**, il est décalé sous son parent ; dépliez sa ligne pour voir le détail de ses outils. Voir [Suivi, budget et évaluation](suivi.md).

**Dans les coûts.** Chaque sous-agent est compté dans le total de l'exécution et dans « Où part l'argent ».

> **Dans les chiffres.** Les statistiques par agent du Dashboard ajoutent à chaque agent ce que ses sous-agents ont consommé (jetons, coût, appels d'outils, erreurs) ; un sous-agent n'y a pas de ligne à lui et ne compte pas comme un passage de plus. Dans le détail d'un passage, un sous-agent porte le nom de son agent suivi de « sous-agent 2 ».

## En mode harnais

- L'orchestrateur appelle les agents du pipeline, un par un ou jusqu'à trois à la fois.
- Un agent appelé par l'orchestrateur ne peut pas appeler d'autres agents, mais il peut créer ses propres sous-agents s'il y est autorisé.
- L'orchestrateur ne fait pas le travail lui-même : il n'a que des outils de lecture.

Voir [Le mode harnais autonome](harness.md).

## Bien s'en servir

- Commencez par **un seul agent** autorisé, celui qui porte les tâches larges (analyse, relevé, tests).
- Fixez un **coût maximal par exécution** avant : plusieurs sous-agents en parallèle consomment vite.
- Regardez la **Cascade** après la première exécution : elle montre si le découpage a fait gagner du temps.
