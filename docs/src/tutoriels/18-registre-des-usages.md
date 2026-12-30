# 18. Tenir le registre des usages

**Objectif** : remplir la fiche d'un pipeline dans le registre des usages, obtenir son dossier, et décider quelles demandes d'accord peuvent être levées. **Durée** : 15 minutes. **Niveau** : administrateur.

Le règlement européen sur l'IA demande de savoir à quoi sert chaque système et à quel niveau de risque il se range. La plateforme tient ce registre : **un usage = un pipeline**. Le détail est dans [Confiance](../confiance.md#registre-des-usages) et [Conformité](../conformite.md).

## Le cas

Le pipeline du [tutoriel 17](17-table-fictive-et-prediction.md) aide à trier des demandes. Avant de le mettre en service, vous voulez savoir où il se range, et ce qu'il vous reste à faire.

## Étape 1 : décrire l'usage

1. **Connecteurs & Paramètres** → groupe **Confiance** → **Registre des usages**.
2. Choisissez le pipeline.
3. Décrivez l'usage : à quoi il sert, qui est concerné par ses résultats, qui en répond, et s'il est remis à d'autres organisations (application exportée, API).

## Étape 2 : le questionnaire

Répondez par oui ou par non. Chaque question reprend une disposition du règlement, citée à côté : les pratiques interdites, les domaines à haut risque, les obligations de transparence.

Enregistrez. La plateforme affiche un **niveau indicatif** : pratique interdite, haut risque, risque limité ou risque minimal. Il découle de vos réponses par des règles écrites dans le programme ; aucun modèle n'intervient.

## Étape 3 : ce qu'il reste à faire

Sous le niveau, le bloc **Ce que le règlement demande, et où vous en êtes** sépare deux choses :

- ce que la plateforme a **relevé elle-même** dans vos réglages : la mention IA, les demandes d'accord, les modèles utilisés, le registre scellé ;
- ce qui reste **à votre charge**.

## Étape 4 : le dossier

**Télécharger le dossier** ou **Imprimer le dossier** : un document à joindre à votre dossier de conformité.

Si le pipeline change après vos réponses, la fiche passe « à revoir ».

## Étape 5 : l'autonomie qui se gagne

Un outil soumis à accord interrompt l'exécution à chaque usage. Quand la réponse est toujours « oui », la demande finit par être approuvée sans être lue.

1. **Connecteurs & Paramètres** → groupe **Confiance** → **Autonomie qui se gagne**.
2. Lisez la liste des outils suivis : pour chacun, le nombre d'accords donnés **de suite par une personne**.
3. Arrivé au seuil (40 au départ), la plateforme **propose** de lever la demande. C'est vous qui décidez : **Lever l'accord**, ou non.
4. Dans **Outils dont l'accord ne se lève jamais**, inscrivez ceux qui doivent toujours être confirmés.

Un refus remet le compte à zéro. Si une exécution où l'outil est passé sans demande est jugée « pas utile », la demande d'accord revient.

## Ce que vous avez appris

- Le registre est rempli **par une personne** ; l'Assistant ne peut ni le remplir ni le modifier.
- Le niveau de risque vient de règles écrites, pas d'un modèle.
- La plateforme ne lève jamais un accord d'elle-même : elle propose, un administrateur décide.

<div class="ag-box astuce">

#### Les limites à connaître

- Le niveau est **indicatif** : la plateforme ne vérifie pas vos réponses, et le dossier **n'est pas un avis juridique**.
- Le dossier ne donne pas les dates d'entrée en application du règlement : vérifiez-les auprès d'une source officielle.
- Un accord donné par une règle automatique ne compte pas : seuls comptent ceux d'une personne.
</div>

<div class="ag-box exo">

#### Exercice

<label><input type="checkbox" data-ag="t18-a"> Remplissez la fiche d'un pipeline et téléchargez son dossier.</label>
<label><input type="checkbox" data-ag="t18-b"> Changez une réponse du questionnaire et regardez le niveau indicatif changer.</label>
<label><input type="checkbox" data-ag="t18-c"> Modifiez le pipeline, puis vérifiez que sa fiche passe « à revoir ».</label>
<label><input type="checkbox" data-ag="t18-d"> Inscrivez un outil dans la liste de ceux dont l'accord ne se lève jamais.</label>

<details><summary>Je ne peux pas modifier le questionnaire</summary>

Le questionnaire se remplit avec le droit de modifier le pipeline. Avec un compte en lecture seule, la fiche s'affiche sans pouvoir être changée.
</details>
</div>

<div class="ag-done" data-tuto="t18"></div>

Vous avez terminé le parcours. Pour installer la plateforme chez un client : [Installer et administrer](../choisir-installation.md).
