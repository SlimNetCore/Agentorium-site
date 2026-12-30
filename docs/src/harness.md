# Le mode harnais autonome

En **graphe fixe**, l'ordre d'exécution est celui que vous dessinez. En **harnais autonome**, un *orchestrateur* (un agent virtuel) lit la description de l'équipe et **décide lui-même** qui appeler, dans quel ordre, avec quelles consignes, et quand s'arrêter.

## Quand l'utiliser

- La tâche est **ouverte** : on ne sait pas à l'avance combien d'étapes il faudra.
- Le chemin dépend des résultats intermédiaires (diagnostic → choix de l'expert).
- Vous voulez qu'un agent se comporte comme un chef de projet.

Préférez le graphe fixe quand le processus est connu : il est **prévisible, moins cher et reproductible**.

## Comment ça marche

1. Les relations du pipeline sont présentées à l'orchestrateur comme un **organigramme** (« A peut déléguer à B », « B relit le travail de A en boucle », « A et B peuvent dialoguer »…).
2. L'orchestrateur dispose d'outils pour **conduire** : appeler un agent (seul ou plusieurs en parallèle), lire la fiche d'un agent, tenir sa liste de tâches, lire les fichiers de l'espace de travail, demander une validation humaine. Il n'a **aucun outil pour écrire un fichier, lancer une commande ou pousser du code** : le travail est fait par les agents du pipeline, jamais à leur place.
3. Il itère jusqu'à pouvoir fournir la réponse finale, ou jusqu'à sa limite d'itérations.

### Ce que la plateforme contrôle à sa place

Un modèle oublie, surtout sur une longue exécution. La plateforme tient donc elle-même le **registre des délégations** :

- chaque résultat de délégation rappelle qui a été appelé, combien de fois, et qui ne l'a pas encore été ;
- quand la conversation devient longue et qu'elle est résumée, ce registre et la liste de tâches sont recopiés tels quels ;
- la consigne qu'un agent vient de terminer n'est pas relancée à l'identique ;
- la réponse finale n'est acceptée que lorsque tous les agents prévus ont été appelés et que la liste de tâches est terminée — ou que l'orchestrateur a expliqué pourquoi une étape est écartée ;
- un agent appelé par l'orchestrateur ne relance pas lui-même d'autres agents du pipeline.

L'ordre de passage (étape 1, étape 2…) calculé depuis vos liens est écrit dans la consigne de l'orchestrateur.

## L'activer

Bouton **Mode** dans le Studio, puis le choix **« Harnais — la plateforme pilote le pipeline jusqu'à ce que tout soit fait »**. Le bouton affiche ensuite « Mode harnais ✓ ».

Le modèle de l'orchestrateur est facultatif : par défaut, c'est celui de l'agent d'entrée du pipeline. Choisissez-en un autre s'il faut un modèle plus à l'aise avec les outils. Les agents gardent chacun leur propre modèle.

## Les limites du harnais

Dans la même fenêtre :

| Réglage | Au départ | Bornes |
|---|---|---|
| **Tours maximum de l'orchestrateur** | 200 | 10 à 1000 |
| **Durée maximale (minutes)** | 180 | 5 à 1440 |
| **Tours maximum par délégation** | 0 = ceux de l'agent | 0 à 1000 |
| **Jetons maximum par délégation** | 0 = sans plafond | |
| **Budget de ce pipeline par exécution** | 0 = celui des Réglages | |

- Dépasser la **durée maximale** fait échouer l'exécution : le travail restant n'est pas fait.
- Le **budget** vaut dans les deux modes : alerte à 80 %, arrêt au-delà, reprise possible.
- Un **modèle léger** de l'orchestrateur peut se charger du plan et des résumés ; un **modèle de secours** prend le relais si le fournisseur est en panne.
- Un agent qui répète le même appel est arrêté ou arbitré au bout de 8 fois (réglage « Quotas et autonomie »).
- Une [instance](instances.md) peut avoir son propre mode.
- Les nœuds « Sous-pipeline » ne s'exécutent pas en mode harnais.

## Travailler sans personne : l'interrupteur « Mode autonome »

Dans la même fenêtre, l'interrupteur **Mode autonome** fait mener le travail de bout en bout sans attendre personne :

| Ce qui arrêtait l'exécution | En mode autonome |
|---|---|
| Lien *Validation* entre deux agents | Validé automatiquement, avec une trace dans la conversation |
| Action sensible à confirmer | Autorisée |
| Question posée par un agent (`ask_user`) | Réponse immédiate : « décide toi-même, note ta décision, continue » |
| Point d'arrêt, pas à pas | Franchi |

L'orchestrateur reçoit en plus la consigne de ne poser aucune question et de lister, dans sa réponse finale, les décisions qu'il a prises seul. Le budget, les limites de tours et de durée, et les règles sur les commandes restent appliqués. Une exception : la demande d'accès à un **dossier de la machine** attend toujours une personne.

À réserver aux pipelines dont vous acceptez toutes les actions sans relecture : plus personne ne peut refuser une action avant qu'elle ait lieu.

## Bonnes pratiques

- Donnez à chaque agent un **rôle clair en une phrase** : c'est ce que lit l'orchestrateur pour choisir.
- Mettez un **nombre d'itérations raisonnable** et surveillez le budget.
- Pour les actions sensibles, utilisez « Actions à faire confirmer » sur l'agent, ou mettez l'outil en **Accord** dans les garde-fous. Pour qu'un outil ne serve jamais, même en mode autonome, interdisez-le dans la [politique de l'espace](securite.md).
- Un agent appelé par l'orchestrateur peut créer ses propres [sous-agents](sous-agents.md) s'il y est autorisé.
