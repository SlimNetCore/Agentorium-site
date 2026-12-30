# 12. Découper avec des sous-agents

**Objectif** : laisser un agent confier les parties d'une tâche longue à des copies de lui-même, qui travaillent en même temps. **Durée** : 15 minutes. **Niveau** : intermédiaire.

Un **sous-agent** est une copie temporaire d'un agent, créée pendant l'exécution. Il traite une partie, rend son résultat, et disparaît. Le détail est dans [Les sous-agents](../sous-agents.md).

## Le cas

Un agent **Auditeur** doit relire quatre documents et dire, pour chacun, ce qui manque. Fait à la suite, c'est long. Les quatre relectures sont **indépendantes** : c'est le bon cas pour des sous-agents.

## Étape 1 : autoriser l'agent

1. Créez l'agent **Auditeur** avec ce prompt :
   ```text
   Tu audites des documents de projet. Pour chaque document, tu listes
   ce qui manque et ce qui est flou, en cinq points au plus.
   Tu termines par un tableau de synthèse, une ligne par document.
   ```
2. Donnez-lui les outils de lecture de fichiers et un modèle à l'aise avec les outils (pas Ollama : les sous-agents n'y sont pas disponibles).
3. Dans **Comportement**, réglez **Sous-agents en parallèle** sur `4`.
4. **Enregistrer**.

<div class="ag-fig">

![Le réglage des sous-agents dans la fiche d'un agent](../images/agent-comportement.png)

*« Sous-agents en parallèle » : à 0, l'agent fait tout lui-même.*
</div>

## Étape 2 : nommer les parties

La plateforme ne découpe pas le travail elle-même : c'est le modèle qui décide. Aidez-le en nommant les parties.

1. Cliquez **Lancer**.
2. **Joignez** quatre documents (bouton « Joindre des fichiers »).
3. Entrée :
   ```text
   Audite séparément chacun des quatre documents joints.
   Ce sont quatre parties indépendantes : traite-les en parallèle.
   ```
4. **Exécuter**.

## Étape 3 : regarder

- **Sur le canevas**, des pastilles « Sous-agent 1 » à « Sous-agent 4 » apparaissent sous l'Auditeur. Un clic ouvre la console de chacun.

<div class="ag-fig">

![Des sous-agents sous leur agent, sur le canevas](../images/sous-agents-canevas.png)

*Pendant l'exécution : deux pastilles « Sous-agent » sous l'agent qui les a créés.*
</div>

- **Dans Suivi des agents**, onglet **Cascade** : les quatre sous-agents sont décalés sous l'Auditeur, et leurs barres se recouvrent dans le temps. Dépliez une ligne pour voir ses outils.

<div class="ag-fig">

![La cascade d'une exécution avec des sous-agents](../images/cascade.png)

*La cascade : où part le temps, où part l'argent, et le détail des outils de chaque passage.*
</div>

## Étape 4 : fixer des limites

Plusieurs sous-agents en parallèle consomment vite.

1. **Connecteurs & Paramètres** → **Agents** → **Quotas et autonomie**.
2. Section **Sous-agents** : laissez « Niveaux » à 2 et « En même temps » à 4.
3. Au-dessus, fixez un **Coût max par exécution**.

## Ce que vous avez appris

- Les sous-agents se règlent **agent par agent**, et sont éteints au départ.
- Ils servent pour des parties **indépendantes et longues**, nommées dans la demande.
- Un sous-agent ne voit pas la conversation de son parent : il reçoit seulement la consigne que le parent lui écrit.

<div class="ag-box astuce">

#### À savoir

- Les sous-agents travaillent dans le **même dossier** que leur parent : donnez-leur des parties qui touchent des fichiers différents.
- L'échec d'un sous-agent ne fait pas échouer le parent.
- Par défaut, l'agent ne découpe qu'à partir de **trois** parties (« Découper dès »).
</div>

<div class="ag-box exo">

#### Exercice

<label><input type="checkbox" data-ag="t12-a"> Lancez l'audit avec <strong>Sous-agents en parallèle</strong> à 0, puis à 4, et comparez les durées dans la Cascade.</label>
<label><input type="checkbox" data-ag="t12-b"> Relancez avec une demande vague (« audite les documents ») : l'agent découpe-t-il encore ?</label>
<label><input type="checkbox" data-ag="t12-c"> Ouvrez la console d'un sous-agent pendant qu'il travaille.</label>

<details><summary>Mon agent n'utilise jamais ses sous-agents</summary>

Vérifiez trois choses : le nombre est supérieur à 0, l'agent n'est pas sur Ollama, et la demande nomme au moins trois parties indépendantes. Sinon, baissez « Découper dès » à 2 dans Quotas et autonomie.
</details>
</div>

<div class="ag-done" data-tuto="t12"></div>

Suite : [13. Des données confidentielles](13-donnees-confidentielles.md).
