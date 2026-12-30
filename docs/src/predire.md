# Tables : jeu d'essai fictif et prédiction expliquée

Deux parcours partent d'une table (un fichier CSV, ou une base de connaissance branchée sur une table) :

- **Jeu d'essai fictif** : fabriquer une table qui ressemble à la vraie, sans aucune de ses lignes, pour essayer et montrer sans exposer de vraies personnes.
- **Prédire et expliquer** : apprendre un modèle statistique sur la table, le mesurer, puis expliquer chaque prédiction.

Les deux se lancent depuis **Connaissance & Chat**, colonne de gauche. Tout est calculé **sur le poste, par le programme** : aucun modèle d'IA n'écrit un chiffre, et rien ne part de la machine.

## D'où vient la table

| Source | Ce qu'il faut savoir |
|---|---|
| **Un fichier CSV** | Depuis Excel : « Enregistrer sous », format CSV. Le fichier ne quitte pas le poste. 80 Mo au plus. |
| **Une base de type table** | Une base de connaissance dont la source est une table. La table est lue **en lecture seule**, 200 000 lignes au plus ; la lecture demande le droit de modifier et s'inscrit au journal d'audit. |

Le programme devine la **nature** de chaque colonne d'après son titre et ses valeurs : identifiant, catégorie, nombre, date, e-mail, téléphone, nom de personne, donnée personnelle, texte libre. Vous pouvez corriger chaque nature avant de continuer : c'est le moment de le faire si une colonne mal nommée contient des données personnelles.

## Jeu d'essai fictif

Bouton **Jeu d'essai fictif**.

1. **La vraie table.** Choisissez la source, puis **Lire la table**.
2. **Ce qui sera fait de chaque colonne.** Un tableau dit ce que devient chaque colonne. Vous pouvez changer sa nature ou l'écarter.
3. **Les réglages** : le nombre de lignes à fabriquer, le plus petit groupe repris (5 au départ), ce que deviennent les textes libres (recomposés, remplacés par un texte de remplissage, ou vides), et une graine : la même graine redonne le même fichier.
4. **Fabriquer le jeu d'essai.** Le programme tire les valeurs, puis **relit le fichier contre la vraie table**.

Ce que devient chaque nature de colonne :

| Nature | Dans le fichier fictif |
|---|---|
| Identifiant | numéros refaits, différents de tous ceux de la table |
| Catégorie | valeurs tirées au sort dans les mêmes proportions ; une valeur portée par trop peu de lignes n'est pas reprise |
| Nombre | même répartition, valeurs extrêmes rabotées |
| Date | dates tirées dans la même période |
| E-mail | adresses inventées en `@example.com` |
| Téléphone | numéros inventés, de même forme |
| Nom de personne | noms inventés, toujours le même pour une même personne |
| Donnée personnelle | lettres et chiffres tirés au sort, de même forme |
| Texte libre | phrases recomposées avec les mots courants de la colonne, sans mot rare ni nom propre |

Les liens simples entre colonnes sont gardés (par exemple : le statut suit la catégorie).

**Le résultat** : un fichier CSV et un rapport, à télécharger. Le rapport donne la relecture :

- lignes égales à une ligne réelle ;
- identifiants, valeurs personnelles et textes repris de la vraie table ;
- valeurs rares écartées.

**Par un agent.** L'outil `test_data_create` fait la même chose sur un fichier CSV du dossier de travail d'un pipeline.

**Limites à connaître :**

- le fichier ressemble à la table colonne par colonne et pour les liens simples ; un lien entre trois colonnes ou plus peut être perdu ;
- la nature d'une colonne est devinée : une donnée personnelle rangée dans une colonne mal nommée doit être corrigée à la main **avant** de fabriquer ;
- une catégorie très rare disparaît du fichier ;
- ce fichier sert à essayer et à montrer, pas à entraîner un modèle ni à produire des statistiques officielles.

## Prédire et expliquer

Bouton **Prédire et expliquer**. Le parcours répond à une question par oui ou par non : « cette ligne sera-t-elle *rejetée* ? », « ce client va-t-il *partir* ? ».

### 1. La table et la question

Choisissez la source, puis **Lire la table**. Ensuite :

- **Colonne à prédire** : une colonne qui range les lignes en quelques réponses ;
- **Réponse qui vaut « oui »** : le modèle estimera la probabilité de cette réponse contre toutes les autres ;
- **les colonnes à utiliser** : écartez celles que vous n'aurez pas au moment de prédire ;
- **la justesse visée** du « oui » (85 % au départ) et du « non » (95 % au départ).

Certaines colonnes ne servent **jamais** à prédire : les identifiants et les données personnelles (nom, e-mail, téléphone). Une date ne sert qu'à mettre de côté les lignes les plus récentes.

### 2. Apprendre et mesurer

Le bouton **Apprendre et mesurer** demande le droit de modifier. Le programme :

1. met de côté une partie des lignes (un cinquième ; les plus récentes s'il y a une colonne de date) ;
2. apprend sur les autres ;
3. se mesure sur les lignes mises de côté, qu'il n'a jamais vues.

Le rapport affiche la part de bonnes réponses, comparée à celle qu'on obtiendrait en répondant toujours la réponse la plus fréquente, et la qualité du classement (AUC).

**Trois réponses, pas deux.** Le modèle ne donne un verdict que là où l'essai a montré que la justesse visée tient, marge d'erreur comprise :

- **« oui » probable** au-dessus d'un seuil de probabilité ;
- **« non » très probable** en dessous d'un autre seuil ;
- **« à examiner »** entre les deux, ou quand la ligne ne ressemble pas à ce qui a été appris : une personne décide.

**Ce que vaut la promesse d'un verdict.** Le programme accepte un risque de 2,5 % qu'une zone ouverte ne tienne pas sa justesse visée sur de nouvelles lignes : c'est ce que veut dire « marge d'erreur comprise » (intervalle à 95 %). Mesuré le 28/12/2026 sur des tables simulées, 2 000 apprentissages par taille :

- avec 1 500 lignes d'essai ou plus (une table d'environ 7 500 lignes), la promesse du « oui » n'a pas été tenue 2,3 à 2,4 fois sur 100 ;
- avec 800 lignes d'essai, 3 fois sur 100 ;
- avec 400 lignes d'essai (une table de 2 000 lignes), le verdict ne s'ouvre qu'une fois sur sept, et **une zone ouverte sur cinq ne tient pas sa promesse** : la justesse affichée est alors trop belle, de 5 points en moyenne.

Retenez donc la **borne basse** de la marge d'erreur plutôt que la justesse affichée, surtout quand le verdict repose sur à peine plus de 100 lignes d'essai, et réapprenez sur plus de lignes dès que vous le pouvez.

**Les garde-fous du programme :**

- une colonne qui donne presque à elle seule la réponse (un motif de rejet, une date de clôture) est sans doute remplie **après** la décision : elle est écartée, et le rapport le dit ;
- un modèle qui ne fait pas mieux que « le taux moyen partout » **n'est pas publié** : il est gardé, mais répond toujours « à examiner », et aucun pipeline n'est créé pour lui ;
- il faut au moins 200 lignes dont la réponse est connue.

### 3. Essayer sur une ligne

Saisissez une ligne, ou prenez un cas appris. Le programme donne :

- la **probabilité** et le **verdict**, avec sa **preuve** : le nombre de lignes d'essai qui ont reçu ce verdict et la part où il était juste ;
- les **raisons**, de la plus forte à la plus faible. La somme des effets redonne exactement le calcul ;
- les **cas appris les plus semblables**, et leur réponse.

### 4. Créer le pipeline

**Créer le pipeline** fabrique un pipeline d'un agent, qui a l'outil `model_predict` et le modèle attaché. Vous choisissez le modèle de langage qui rédige. L'agent ne calcule rien : il appelle le modèle et rédige ; le réglage [Chiffres prouvés](confiance.md#chiffres-prouvés) est coché pour lui, donc chacun de ses chiffres doit se retrouver dans le résultat du modèle.

Le même agent répond dans le **chat** et dans l'**application exportée** : le modèle est copié avec lui à l'export.

Dans un pipeline, deux autres usages existent :

- `model_predict` avec un **fichier** CSV du dossier de travail : le programme ajoute à chaque ligne sa probabilité et son verdict ;
- `model_train` : un agent apprend un modèle sur un fichier du dossier de travail et en écrit le rapport.

### Ce que le modèle emporte

Pour montrer des cas semblables, le modèle garde jusqu'à 2 000 lignes apprises : seulement les colonnes utilisées, chaque cellule coupée à 200 caractères. **Ces lignes suivent le modèle s'il est exporté.** L'interrupteur **Cas semblables** permet de n'en garder aucune ; le modèle prédit alors sans montrer de cas proches.

Quand la table vient d'une **base sensible**, le modèle n'en garde jamais, quel que soit cet interrupteur. Un modèle appris **avant** que sa base soit marquée sensible garde les siennes : réapprenez-le, puis supprimez l'ancien.

### Limites à connaître

- le modèle répond à une question par oui ou par non ;
- il additionne l'effet de chaque colonne : un effet qui n'existe que par la rencontre de deux colonnes lui échappe ;
- les seuils de verdict sont choisis sur les lignes d'essai : sur des lignes nouvelles, la justesse peut être plus basse que celle affichée, surtout avec peu de lignes (voir « Ce que vaut la promesse d'un verdict ») ;
- sans colonne de date, les lignes d'essai sont tirées au sort : si vos données changent avec le temps, la mesure est optimiste. Réapprenez le modèle régulièrement ;
- une prédiction aide une personne à décider ; elle ne décide pas à sa place. Si le pipeline sert à décider pour des personnes (emploi, crédit, aides), remplissez sa fiche dans le [Registre des usages](confiance.md#registre-des-usages).
