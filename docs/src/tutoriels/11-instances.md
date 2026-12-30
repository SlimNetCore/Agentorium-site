# 11. Un pipeline, plusieurs instances

**Objectif** : faire servir le même pipeline à deux projets, chacun avec son dossier et ses réglages, sans le copier. **Durée** : 15 minutes. **Niveau** : intermédiaire.

Une **instance** est une déclinaison d'un pipeline : mêmes agents, mêmes liens, mais un dossier, une mémoire et des réglages à elle. Améliorer le pipeline profite à toutes ses instances. Le détail est dans [Les instances](../instances.md).

## Le cas

Vous avez un pipeline « Rédaction » (le Rédacteur et le Relecteur du [tutoriel 6](06-revue.md)). Il doit servir à deux clients, **Alpha** et **Bêta**, qui n'ont ni le même ton ni les mêmes dossiers.

## Étape 1 : créer les instances

1. Dans le Studio, ouvrez le pipeline « Rédaction ».
2. Cliquez **Instances** (dans le panneau **Actions**) : la fenêtre s'ouvre avec une première ligne. Plus tard, quand la barre des instances existe, c'est son bouton **Gérer** qui rouvre cette fenêtre.
3. Première ligne : nom `Alpha`, espace `alpha`.
4. **Ajouter une instance** : nom `Bêta`, espace `beta`.
5. **Enregistrer**.

<div class="ag-fig">

![La barre des instances](../images/instances.png)

*La barre des instances, sous le nom du pipeline : « Général », puis un onglet par instance, et « Gérer » à droite. Quand il y en a trop, deux flèches la font défiler.*
</div>

L'**espace** est le nom du dossier de l'instance, dans le dossier de travail : choisissez un nom court, sans espace ni accent.

## Étape 2 : donner à chaque instance sa mémoire

1. Cliquez l'onglet **Alpha**.
2. Ouvrez la mémoire du pipeline et ajoutez : `Client Alpha : tutoiement, ton direct, phrases courtes.`
3. Cliquez l'onglet **Bêta**, et ajoutez : `Client Bêta : vouvoiement, ton institutionnel.`

Les boutons du Studio agissent sur **l'onglet affiché**. Sur « Général », vous réglez le pipeline commun.

## Étape 3 : changer un réglage pour une seule instance

1. Onglet **Bêta**, cliquez le Rédacteur.
2. Dans le cadre « Propre à l'instance « Bêta » », choisissez un autre modèle.
3. Enregistrez.

Le Rédacteur d'Alpha garde le modèle du pipeline. Le cadre « Commun à toutes les instances », lui, modifie l'agent pour tout le monde.

## Étape 4 : lancer

1. Onglet **Alpha** → **Lancer**. Le titre de la fenêtre le confirme : « Lancer « Rédaction » — instance Alpha ».
2. Entrée : `Annonce d'une nouvelle offre de support le week-end.` → **Exécuter**.
3. Onglet **Bêta** → **Lancer**, même entrée.

Les deux exécutions tournent en même temps. Chaque onglet montre la sienne ; le compteur de la barre indique « 2 instances · 2 en cours ».

## Ce que vous avez appris

- Une instance par **cible durable** : client, dépôt, environnement.
- Les agents et les liens sont communs ; le dossier, la mémoire et les réglages sont propres.
- Deux instances sont séparées sur le disque et à l'écran.

<div class="ag-box astuce">

#### À savoir

- Deux exécutions de la **même** instance partagent son dossier : évitez de les lancer ensemble si elles écrivent les mêmes fichiers.
- Le nettoyage automatique ne touche jamais aux dossiers des instances.
- Une instance peut avoir ses propres garde-fous : ils **remplacent** ceux du pipeline.
</div>

<div class="ag-box exo">

#### Exercice

<label><input type="checkbox" data-ag="t11-a"> Créez deux instances d'un de vos pipelines et donnez à chacune une note de mémoire différente.</label>
<label><input type="checkbox" data-ag="t11-b"> Lancez les deux en même temps et passez d'un onglet à l'autre.</label>
<label><input type="checkbox" data-ag="t11-c"> Ouvrez le dossier de travail sur votre disque et retrouvez les deux espaces.</label>
<label><input type="checkbox" data-ag="t11-d"> Donnez à une instance son propre <strong>déclencheur</strong> planifié.</label>

<details><summary>Puis-je dupliquer une instance ?</summary>

Pas directement. Ajoutez-en une nouvelle et réglez-la, ou dupliquez le pipeline entier : ses instances sont copiées, avec des espaces suffixés « -copie ».
</details>
</div>

<div class="ag-done" data-tuto="t11"></div>

Suite : [12. Découper avec des sous-agents](12-sous-agents.md).
