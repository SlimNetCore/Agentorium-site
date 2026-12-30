# 16. Prouver ce qu'un agent a livré

**Objectif** : obtenir d'un agent un rapport qu'il a vraiment écrit, avec des chiffres qui viennent d'un outil, et garder la preuve de l'exécution. **Durée** : 20 minutes. **Niveau** : intermédiaire.

Trois fonctions travaillent ensemble : le **contrat de livraison**, les **chiffres prouvés** et le **dossier de preuve**. Dans les trois cas, c'est le programme qui contrôle, jamais un modèle. Le détail est dans [Confiance](../confiance.md).

## Le cas

Un agent **Analyste** reçoit un fichier de ventes et doit écrire `rapports/synthese.md` : le total, la moyenne et les trois meilleures lignes. Sans contrôle, il peut répondre « c'est fait » sans avoir écrit le fichier, ou donner un total calculé de tête.

> Utilisez un petit fichier **fictif** au format CSV : une vingtaine de lignes avec un produit, une date et un montant.

## Étape 1 : l'agent et son dossier

1. Dans le **Studio**, créez un pipeline et un agent **Analyste** : *« Tu lis le fichier joint. Tu calcules avec un outil le total et la moyenne des montants. Tu écris le résultat dans rapports/synthese.md. Tu ne calcules jamais de tête. »*
2. Donnez-lui un **dossier de travail**, comme au [tutoriel 3](03-connexions.md).

## Étape 2 : le contrat de livraison

1. Ouvrez l'agent, section **Comportement**, puis **Contrat de livraison**.
2. Cliquez **Ajouter une pièce** et gardez le genre **Un fichier**.
3. **Fichier attendu, dans son dossier de travail** : `rapports/synthese.md`.
4. **Lignes minimum** : `8`. **Doit contenir** : `Total`.
5. **Enregistrer le contrat**. La mention « Contrat actif (1 pièce) » apparaît.

Une pièce de genre **Sa réponse** contrôle, à la place, la longueur de la réponse et un texte qu'elle doit contenir.

## Étape 3 : les chiffres prouvés

Dans la même section, allumez **Chiffres prouvés**. Si la réponse de l'agent contient un chiffre que la plateforme ne retrouve dans aucun résultat d'outil, elle la lui rend avec la liste : il doit obtenir le chiffre d'un outil, ou le retirer.

## Étape 4 : lancer

1. **Lancer**. Dans **Fichiers joints**, ajoutez votre fichier de ventes. Entrée : `Fais la synthèse des ventes.`
2. **Exécuter**.

Si l'agent s'arrête sans avoir écrit le fichier, le fil de l'exécution montre le renvoi au travail, avec ce qui manque. Il y a deux renvois au plus ; ensuite l'agent échoue, et la raison est écrite dans le suivi.

## Étape 5 : lire les preuves

1. **Suivi des agents**, ouvrez l'exécution terminée.
2. Bouton **Chiffres** : chaque chiffre de la réponse est « prouvé », avec l'outil d'où il vient, ou « non prouvé ». Le bouton passe en orange s'il en reste.
3. Bouton **Preuve** : le dossier de cette exécution. Il dit qui l'a lancée, quels modèles et quels outils ont servi, ce qui est sorti de la machine et quels accords ont été donnés. Téléchargez-le.

## Étape 6 : vérifier le registre

Cette étape demande un compte administrateur.

**Connecteurs & Paramètres** → groupe **Confiance** → **Dossier de preuve** → **Vérifier tout le registre**. La plateforme relit toute la suite des scellés : une ligne modifiée ou retirée se verrait.

## Ce que vous avez appris

- Le **contrat** dit ce qui doit être rendu ; la plateforme regarde elle-même le dossier de travail.
- Un chiffre est **prouvé** quand il vient d'un outil, de la demande ou des consignes, jamais parce que l'agent l'a écrit.
- Le **dossier de preuve** ne garde aucun contenu : des faits et des empreintes, scellés.

<div class="ag-box astuce">

#### Les limites à connaître

- Le contrôle dit qu'un chiffre **figure** dans une source, pas qu'il est attribué au bon sujet.
- Un chiffre calculé de tête reste « non prouvé », même s'il est juste.
- Seuls comptent les fichiers **écrits pendant l'exécution** : un vieux fichier resté dans le dossier ne remplit pas le contrat.
- Chaque renvoi au travail se paie : si le budget de l'exécution est atteint, aucun n'est lancé.
</div>

<div class="ag-box exo">

#### Exercice

<label><input type="checkbox" data-ag="t16-a"> Retirez « Tu ne calcules jamais de tête » de la consigne, relancez, et regardez le bouton <strong>Chiffres</strong>.</label>
<label><input type="checkbox" data-ag="t16-b"> Ajoutez une pièce <strong>Sa réponse</strong> qui doit contenir le mot « Synthèse ».</label>
<label><input type="checkbox" data-ag="t16-c"> Demandez un fichier qui n'existera pas (<code>rapports/annexe.pdf</code>) et lisez la raison de l'échec dans le suivi.</label>
<label><input type="checkbox" data-ag="t16-d"> Téléchargez le dossier de preuve de deux exécutions et comparez-les.</label>

<details><summary>Tous mes chiffres sont « non prouvés »</summary>

L'agent a sans doute calculé de tête, ou recopié un chiffre qu'il avait lui-même écrit dans un fichier. Demandez-lui, dans sa consigne, de faire chaque calcul avec un outil. Les petits décomptes (« 3 étapes ») ne sont pas contrôlés, jusqu'à 10 au départ.
</details>
</div>

<div class="ag-done" data-tuto="t16"></div>

Suite : [17. Un jeu d'essai fictif, puis une prédiction expliquée](17-table-fictive-et-prediction.md).
