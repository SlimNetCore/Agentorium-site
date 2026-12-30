# 17. Un jeu d'essai fictif, puis une prédiction expliquée

**Objectif** : fabriquer une table fictive à partir d'une vraie, puis apprendre un modèle qui répond par oui ou par non et explique chaque réponse. **Durée** : 25 minutes. **Niveau** : intermédiaire.

Tout se passe dans **Connaissance & Chat**, colonne de gauche. Tout est calculé **sur le poste, par le programme** : aucun modèle d'IA n'écrit un chiffre, et rien ne part de la machine. Le détail est dans [Tables](../predire.md).

## Le cas

Un service reçoit des demandes. Une table en garde la trace : le canal, la catégorie, le montant, la date et le **statut** final, « acceptée » ou « rejetée ». Vous voulez savoir, dès l'arrivée d'une demande, si elle risque d'être rejetée, et pourquoi.

Il vous faut un fichier CSV d'**au moins 200 lignes** dont le statut est connu. Depuis Excel : « Enregistrer sous », format CSV.

## Étape 1 : le jeu d'essai fictif

1. Cliquez **Jeu d'essai fictif**.
2. Choisissez votre fichier, puis **Lire la table**.
3. Relisez le tableau des colonnes. Le programme a deviné la nature de chacune : identifiant, catégorie, nombre, date, e-mail, nom de personne, texte libre. **Corrigez ce qui est faux** : une colonne mal nommée qui contient des données personnelles doit être corrigée maintenant.
4. Gardez les réglages de départ, puis **Fabriquer le jeu d'essai**.
5. Téléchargez le fichier et son rapport.

Le rapport donne la relecture du fichier contre la vraie table : lignes égales à une ligne réelle, identifiants et valeurs personnelles repris, valeurs rares écartées.

> Le fichier fictif sert à **essayer et à montrer**. Pour un modèle qui servira vraiment, refaites l'étape 3 sur la vraie table.

## Étape 2 : la question

1. Cliquez **Prédire et expliquer**, choisissez la table, puis **Lire la table**.
2. **Colonne à prédire** : `statut`. **Réponse qui vaut « oui »** : `rejetée`.
3. Écartez les colonnes que vous n'aurez pas au moment de prédire, par exemple un motif de rejet ou une date de clôture.
4. Laissez la justesse visée : 85 % pour le « oui », 95 % pour le « non ».

Les identifiants et les données personnelles ne servent jamais à prédire.

## Étape 3 : apprendre et mesurer

Cliquez **Apprendre et mesurer**. Le programme met de côté un cinquième des lignes, apprend sur les autres, puis se mesure sur celles qu'il n'a jamais vues.

Lisez le rapport :

- la **part de bonnes réponses**, comparée à celle qu'on obtiendrait en répondant toujours la réponse la plus fréquente ;
- les **trois réponses** du modèle : « oui » probable, « non » très probable, et **« à examiner »** quand il ne peut pas tenir la justesse visée. Dans ce dernier cas, une personne décide.

Si le rapport dit que le modèle ne fait pas mieux que le taux moyen, il n'est pas publié : il répond toujours « à examiner ». Cela arrive avec trop peu de lignes, ou quand les colonnes gardées ne disent rien du statut.

## Étape 4 : essayer sur une ligne

Saisissez une demande, ou prenez un cas appris. Le programme donne :

- la **probabilité** et le **verdict**, avec sa **preuve** : combien de lignes d'essai ont reçu ce verdict, et la part où il était juste ;
- les **raisons**, de la plus forte à la plus faible ;
- les **cas appris les plus semblables**, avec leur réponse.

## Étape 5 : créer le pipeline

1. Cliquez **Créer le pipeline** et choisissez le modèle de langage qui rédigera.
2. La plateforme crée un pipeline d'un agent. Il a l'outil `model_predict`, et **Chiffres prouvés** est coché pour lui : il ne calcule rien, il appelle le modèle et rédige.
3. Posez-lui une question dans le **chat**, ou lancez le pipeline avec une demande.

Le même agent répond dans l'[application exportée](../application-exportee.md) : le modèle est copié avec lui.

## Ce que vous avez appris

- Un **jeu d'essai fictif** garde la forme d'une table sans aucune de ses lignes.
- Le modèle ne donne un **verdict** que là où l'essai a montré que la justesse visée tient ; sinon il dit « à examiner ».
- Chaque prédiction vient avec sa preuve, ses raisons et des cas semblables.

<div class="ag-box astuce">

#### Les limites à connaître

- Le modèle répond à une question par oui ou par non.
- Avec peu de lignes, la justesse affichée est trop belle : retenez la **borne basse** de la marge d'erreur, et réapprenez dès que vous avez plus de lignes.
- Pour montrer des cas semblables, le modèle garde jusqu'à 2 000 lignes apprises, et elles le suivent s'il est exporté. L'interrupteur **Cas semblables** permet de n'en garder aucune ; sur une base sensible, il n'en garde jamais.
- Une prédiction **aide** une personne à décider ; elle ne décide pas à sa place.
</div>

<div class="ag-box exo">

#### Exercice

<label><input type="checkbox" data-ag="t17-a"> Fabriquez deux jeux d'essai avec la même graine et vérifiez qu'ils sont identiques.</label>
<label><input type="checkbox" data-ag="t17-b"> Remettez une colonne remplie après la décision (un motif de rejet) et lisez ce que le rapport en dit.</label>
<label><input type="checkbox" data-ag="t17-c"> Essayez une ligne qui ne ressemble à aucune autre et regardez le verdict.</label>
<label><input type="checkbox" data-ag="t17-d"> Éteignez <strong>Cas semblables</strong>, réapprenez, et comparez ce que montre l'essai sur une ligne.</label>

<details><summary>Le bouton « Créer le pipeline » n'apparaît pas</summary>

Le modèle n'a pas été publié : il ne fait pas mieux que le taux moyen. Ajoutez des lignes, ou gardez des colonnes qui ont un lien avec la réponse.
</details>
</div>

<div class="ag-done" data-tuto="t17"></div>

Suite : [18. Tenir le registre des usages](18-registre-des-usages.md).
