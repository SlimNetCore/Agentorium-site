# Confiance : prouver ce que les agents ont fait

Un agent peut se tromper sans le dire : inventer un chiffre, annoncer un fichier qu'il n'a pas écrit, agir sans qu'on sache plus tard qui l'a permis. Cette page décrit sept fonctions qui répondent à ce problème. Elles ont un point commun : **c'est le programme qui contrôle, jamais un modèle d'IA.**

Les réglages sont dans **Connecteurs & Paramètres**, groupe **Confiance**.

| Fonction | Ce qu'elle apporte | Qui la règle |
|---|---|---|
| Chiffres prouvés | chaque chiffre d'une réponse est cherché dans les résultats d'outils | administrateur |
| Références prouvées | chaque lien, fichier, identifiant ou date d'une réponse est cherché de la même façon | administrateur |
| Rappel des réponses | quand un document change, les réponses qui s'appuyaient dessus sont signalées | administrateur |
| Contrat de livraison | ce qu'un agent doit avoir rendu est contrôlé avant de continuer | qui modifie le pipeline |
| Dossier de preuve | un registre scellé de chaque exécution | administrateur |
| Autonomie qui se gagne | une demande d'accord toujours acceptée peut être levée, puis remise | administrateur |
| Registre des usages | un questionnaire et un dossier par pipeline (règlement européen sur l'IA) | qui modifie le pipeline |

## Chiffres prouvés

À la fin d'une exécution, la plateforme relit la réponse et relève ses chiffres : montants, pourcentages, quantités. Elle cherche chacun dans ce que **le modèle n'a pas écrit** :

- les résultats des outils de l'exécution (fichier lu, requête, calcul, page web) ;
- la demande de départ ;
- les consignes des agents.

Un chiffre trouvé est « prouvé », avec sa source. Un chiffre trouvé nulle part est « non prouvé ».

**Ce qu'un agent écrit ne se prouve pas lui-même.** Un chiffre que l'agent a écrit le premier reste « non prouvé » quand il lui revient tel quel : il relit le fichier qu'il vient d'écrire, il cherche dans son dossier, il passe le chiffre à un outil qui le répète, il l'enregistre dans une base puis le relit. En revanche, s'il refait le calcul avec un outil ou retrouve le chiffre dans la source d'origine, le chiffre devient prouvé, même après coup.

**Où le voir.** Dans **Suivi des agents**, ouvrez une exécution terminée : le bouton **Chiffres** dit combien de chiffres sont prouvés ; un clic liste chacun, avec l'outil d'où il vient. Quand il reste des chiffres non prouvés, le bouton passe en orange et l'étape « Chiffres non prouvés » apparaît dans le fil de l'exécution.

**Les réglages** (carte « Chiffres prouvés ») :

- **Contrôler les chiffres des réponses** : allumé au départ.
- **Petits décomptes ignorés jusqu'à** (10 au départ) : « 3 étapes » ou « 10 agents » ne sont pas des affirmations chiffrées. Un pourcentage ou un montant est toujours contrôlé.
- **Contrôler aussi les années seules** : éteint au départ. Une date complète n'est pas contrôlée ici : elle relève des [Références prouvées](#références-prouvées).
- **Renvois au travail** et **S'il reste des chiffres non prouvés** : voir ci-dessous.

**Renvoyer l'agent au travail.** Dans le **Studio**, comportement d'un agent, cochez **Chiffres prouvés**. Si sa réponse contient un chiffre non prouvé, la plateforme la lui rend avec la liste : il doit retrouver le chiffre avec un outil, ou le retirer. Le nombre de renvois (un au départ) et la suite — garder la réponse en signalant les chiffres, ou faire échouer l'agent — se règlent dans la carte.

**Limites à connaître :**

- le contrôle dit qu'un chiffre **figure** dans une source, pas qu'il est attribué au bon sujet ;
- un chiffre écrit en lettres (« douze ») n'est pas lu ;
- dans le doute, le contrôle préfère signaler : un chiffre juste, mais que l'agent avait d'abord écrit dans un programme puis affiché en le lançant, est « non prouvé » ;
- un chiffre calculé de tête par le modèle (une somme, une moyenne) est « non prouvé », même juste : demandez à l'agent de calculer avec un outil ;
- les réponses du chat et les fichiers écrits par les agents ne sont pas relus.

## Références prouvées

Un modèle invente plus souvent un lien, un nom de fichier, un numéro de dossier ou une date qu'autre chose : ces mots ont l'air exacts, et rien ne les distingue d'un vrai. À la fin d'une exécution, la plateforme relève donc dans la réponse :

- les **liens** (`https://exemple.org/methode`) ;
- les **adresses e-mail** ;
- les **noms de fichiers** (`rapport.pdf`, `donnees/ventes.csv`) ;
- les **identifiants** (`CMD-2026-17`, `#4521`) ;
- les **dates complètes** (`12/03/2026`, « 12 mars 2026 », `2026-03-12`).

Elle cherche chacun au même endroit que les chiffres : les résultats d'outils de l'exécution, la demande de départ, les consignes des agents. La règle est la même : **ce qu'un agent écrit ne se prouve pas lui-même.**

Trois cas sont tenus pour prouvés sans figurer dans un résultat :

- un fichier, un lien ou un identifiant que l'agent a **donné à un outil qui a réussi** : le fichier qu'il vient d'écrire, la page qu'il a ouverte. Un outil en échec, une recherche ou une commande ne prouvent rien ;
- le **jour de l'exécution** : un agent peut dater son rapport d'aujourd'hui ;
- un lien écrit autrement (`http` ou `https`, avec ou sans `www`, avec ou sans barre finale) est le même lien, et une date écrite autrement est la même date.

**Où le voir.** Dans **Suivi des agents**, ouvrez une exécution terminée : le bouton **Références** dit combien sont prouvées ; un clic liste chacune, avec l'outil d'où elle vient. Le bouton n'apparaît que si la réponse contient au moins une référence.

**Les réglages** (carte « Références prouvées ») : le contrôle est allumé au départ, et chaque genre (liens, adresses, fichiers, identifiants, dates) s'éteint séparément.

**Renvoyer l'agent au travail.** Dans le **Studio**, comportement d'un agent, cochez **Références prouvées** : une référence introuvable lui est rendue, il doit l'obtenir d'un outil ou la retirer. Le nombre de renvois et la suite à donner sont ceux de la carte « Chiffres prouvés ».

**Limites à connaître :**

- le contrôle dit qu'une référence **figure** dans une source, pas qu'elle désigne la bonne chose : un vrai lien cité pour un autre sujet passe ;
- il ne dit pas qu'un lien fonctionne encore ;
- les noms de personnes, d'organisations et de lieux ne sont pas contrôlés ;
- une date sans année (« le 12 mars ») ou un mois seul n'est pas lu ;
- les réponses du chat ne sont pas relues ; pour le chat, voir [Ne répondre qu'avec une source](skills-knowledge.md#sans-source).

## Double réponse

Un modèle qui se trompe le fait avec le même aplomb que lorsqu'il a raison : rien, dans une réponse seule, ne dit lequel des deux cas se présente. La double réponse pose donc la même question **deux fois**, et c'est la plateforme qui compare.

Dans le **Studio**, comportement d'un agent, allumez **Double réponse** :

![Le réglage Double réponse d'un agent](images/double-reponse.png)

1. l'agent répond comme d'habitude ;
2. la même demande part une seconde fois : vers **un autre modèle** que vous choisissez, ou vers **le même modèle réglé autrement** (une autre température) ;
3. la plateforme compare les **valeurs fermées** des deux réponses : un oui ou un non, un nombre, un choix dans une liste. La comparaison est une égalité, faite par le programme : aucun modèle ne juge.

Si les deux réponses s'accordent, rien ne change. Si elles diffèrent sur une valeur, celle-ci est **retirée de la sortie** et son champ est nommé dans `doutes` :

```json
{ "urgent": null, "resume": "Écran bloqué depuis lundi.", "doutes": ["urgent"] }
```

`doutes` est toujours présent, vide quand tout concorde. Une étape « Règles » ou une condition peut donc envoyer à une personne les seuls cas douteux et laisser passer les autres : c'est ce qui permet de traiter un grand nombre de messages sans tout relire. Avec **Arrêter l'étape en cas de doute**, l'étape échoue à la place.

**Ce qu'il faut.** L'agent doit avoir un **format de sortie** ou **Faits prouvés** : sans cela il n'y a aucune valeur fermée à comparer, et le suivi le dit. Un texte libre n'est jamais comparé, car deux tournures justes diffèrent.

**Où le voir.** Dans **Suivi des agents**, l'agent montre la seconde réponse demandée, puis « les deux réponses s'accordent » ou « Doute », avec les deux valeurs. L'**Optimiseur de pipeline** signale un agent dont les réponses se contredisent plusieurs fois dans une même exécution.

**Ce que cela coûte.** Deux appels au lieu d'un pour cet agent, et des cas de plus à regarder : ceux où les deux réponses diffèrent.

**Ce qu'on peut en attendre.** Un ordre de grandeur, mesuré sur 600 messages inventés à trier par oui ou non avec un petit modèle local : seul, il se trompait sans le dire 58 fois. Avec une seconde réponse, 27 de ces erreurs ont été arrêtées par le désaccord, soit près de la moitié, et 31 sont passées quand même. En échange, 11 % de messages en plus sont allés à une personne avec un second modèle, 14 % avec le même modèle réglé autrement. Ces chiffres dépendent du modèle et de la tâche : mesurez sur vos propres cas, avec un [jeu d'essais](suivi.md#évaluer-un-pipeline).

**Limites à connaître :**

- deux réponses qui s'accordent peuvent être fausses toutes les deux : la double réponse réduit les erreurs que personne ne voit, elle ne les supprime pas. Un autre modèle se trompe plus rarement au même endroit que le même modèle ;
- elle vaut pour un agent qui **lit et répond sans outil** (tri, lecture d'un message, extraction). Si l'agent s'est servi d'un outil pour répondre, la seconde réponse n'est pas demandée et le suivi le dit : elle n'aurait pas ce que l'outil a rendu, et relancer l'outil referait son action ;
- si la seconde réponse manque (panne, budget atteint, format non respecté), aucune valeur n'est confirmée : toutes partent dans `doutes` ;
- les sous-agents et le chef d'orchestre ne sont pas concernés ;
- elle fonctionne de la même façon dans une application exportée.

## Rappel des réponses

Une réponse tirée d'un document reste dans une conversation, un courriel, une décision. Si le document change ensuite, rien ne le dit. Agentorium retrouve les réponses qui s'appuyaient sur l'ancien passage et prévient la personne qui les a reçues, comme un fabricant rappelle un produit.

**Où le voir.** **Connaissance & Chat** → bouton **Réponses à revoir**, avec leur nombre. Pour chacune : la question, la réponse donnée, le document, l'ancien passage et le nouveau, mots changés en évidence. La conversation le dit aussi, sous la réponse. Une seule notification arrive, même si beaucoup de réponses sont touchées.

| Ce qui s'affiche | Quand |
|---|---|
| **Contredite** | un chiffre, un montant ou une date écrits dans la réponse ont disparu du passage |
| **À relire** | le passage a changé autrement |
| **Document supprimé** | le document n'est plus dans la base |

Un passage seulement déplacé ou remis en page ne déclenche rien, et un document renommé est suivi.

**Que faire.** **Reposer la question** la replace dans la zone de saisie, sans l'envoyer. **Toujours valable** garde la réponse : elle suit désormais le nouveau passage. **Ouvrir le document** montre l'original. **Ne plus suivre** supprime la copie gardée pour le rappel ; supprimer la conversation fait de même. Si le document revient à son ancien texte, le rappel se ferme seul.

**Ce qui est suivi :** les réponses du chat de connaissance, celles du chat d'une application exportée, et la réponse finale des agents d'un pipeline qui ont cherché dans une base. Si la réponse cite ses sources (`[1]`), seuls ces passages comptent ; sinon, ceux qui partagent avec elle un nombre ou au moins quatre mots importants, douze au plus.

**Qui voit quoi.** Chacun voit ses propres réponses. Un administrateur voit, dans la carte **Rappel des réponses**, la liste de tout le monde : document, agent et personne, jamais la question ni la réponse. Le texte d'une base sensible, ou rangée dans PostgreSQL, n'est pas recopié : l'écran dit que le passage a changé, sans le montrer.

**Les réglages** (carte « Rappel des réponses ») : allumé au départ, 365 jours de garde. Éteint, plus rien n'est retenu ni signalé.

**Limites à connaître :**

- le programme compare des mots et des chiffres, il ne comprend pas le sens : une phrase reformulée à l'identique est signalée « À relire » ;
- un paragraphe **ajouté** à côté du passage ne le change pas : il n'est pas signalé, même s'il pose une exception ;
- seules les réponses données **depuis** l'arrivée de cette fonction sont suivies ;
- le rappel arrive quand la base est réindexée, pas à l'instant où le document change ;
- les réponses de l'Assistant, du widget public et des applications de pipeline exportées ne sont pas suivies ; celles d'un pipeline lancé par un déclencheur n'ont pas de destinataire et n'apparaissent que dans la liste de l'administrateur ;
- au-delà de 20 000 réponses, les plus anciennes ne sont plus suivies.

## Contrat de livraison

Un agent peut répondre « c'est fait » sans avoir rien livré. Le contrat de livraison dit ce qu'il **doit avoir rendu** ; la plateforme le vérifie elle-même avant de passer à l'agent suivant.

**Studio** → un agent → **Comportement** → **Contrat de livraison**. Chaque ligne est une pièce attendue :

| Pièce | Ce qui se contrôle |
|---|---|
| Un fichier | son chemin dans le dossier de travail (`rapports/*.pdf` ; `*` remplace une suite de caractères, `**` traverse les sous-dossiers), une taille minimale, un nombre minimal de lignes (texte, CSV) ou de pages (PDF), un texte qui doit s'y trouver |
| La réponse | une longueur minimale, un texte qui doit s'y trouver |

Seuls comptent les fichiers **écrits pendant l'exécution**, dans le dossier de travail : un vieux fichier resté là ne remplit pas le contrat.

S'il manque quelque chose, l'agent est renvoyé au travail avec la liste de ce qui manque, deux fois au plus. Si le contrat n'est toujours pas rempli, l'agent échoue, et la raison est écrite dans le suivi. Chaque renvoi se paie : si le budget de l'exécution est déjà atteint, aucun n'est lancé.

Le contrat, le contrôle des chiffres et le format de sortie portent sur ce que rend **l'agent**. Ses sous-agents n'y sont pas soumis : ils lui remettent un résultat de travail, et c'est lui qui répond de ce qui est livré.

## Dossier de preuve

À la fin de chaque exécution, la plateforme écrit une ligne dans un **registre scellé** :

- qui a lancé l'exécution, quand, et comment elle s'est terminée ;
- quels modèles et quels outils ont servi ;
- ce qui est sorti de la machine (envois vers un modèle, masquages) ;
- quels accords ont été demandés, et qui les a donnés ou refusés.

Le registre ne garde **aucun contenu** : seulement des faits et des empreintes.

**Pourquoi « scellé ».** Chaque ligne porte l'empreinte de la précédente (SHA-256) et la signature de la plateforme (Ed25519). Une ligne modifiée, retirée ou refaite casse la suite, et cela se voit. La clé qui signe est gardée dans le coffre de secrets ; la **clé publique**, affichée dans la carte, suffit à vérifier un dossier, même sans la plateforme.

**Où le voir.**

- **Suivi des agents** → une exécution terminée → bouton **Preuve** : le dossier de cette exécution, à télécharger.
- **Paramètres** → **Dossier de preuve** (administrateur) : les derniers scellés, la clé publique, et le bouton **Vérifier tout le registre**, qui relit toute la suite.

**Couper le registre.** Seul un administrateur le peut, et l'Assistant ne le peut pas. La décision de couper ou de rétablir est elle-même scellée, avec le nom de son auteur : une période sans scellés se voit donc dans le registre.

**Quand un scellé manque ou se perd :**

- **Le coffre de secrets ne répond pas**, ou l'application se ferme juste après une exécution : rien n'est écrit sans signature. Le scellé est fait plus tard, un peu après le démarrage suivant ou dans l'heure.
- **La fin du registre a disparu de la base** : la suite du registre le dit, pour toujours, et la vérification le signale en rouge.
- **Une sauvegarde est restaurée** depuis l'application, ou par la commande `restaurer` d'un serveur : les scellés écrits depuis cette sauvegarde disparaissent aussi, mais le registre dit pourquoi et par qui, dès le démarrage suivant. La vérification affiche « Registre à lire », en orange, et non une alerte. Un fichier de base remplacé à la main se voit, lui, comme une perte : notez-en la date et la raison.
- **Une ligne est signée par une clé que ce coffre ne connaît pas** (base venue d'une autre installation, coffre recréé) : « Registre à lire » aussi.

**Limites à connaître :**

- le registre prouve que les lignes n'ont pas changé **depuis leur écriture** ; il ne prouve pas ce qui s'est passé sur une machine dont un administrateur a la maîtrise complète ;
- chaque base a son registre. Si la base est remplacée par une neuve, ou si sa table des scellés et le réglage qui s'en souvient sont effacés ensemble, un nouveau registre commence : la date « depuis le … », affichée par la vérification, est alors le seul indice. Téléchargez de temps en temps un dossier de preuve et gardez-le ailleurs ;
- quand plusieurs serveurs partagent une base et que chacun a son coffre, une restauration n'est expliquée que sur celui qui l'a faite : les autres la signalent comme une perte ;
- une exécution reprise a plusieurs scellés : seul le dernier est comparé au contenu d'aujourd'hui ;
- si la clé de signature est remplacée (nouvelle installation, coffre restauré), les anciennes lignes apparaissent « signées par une autre clé » ;
- les journaux d'audit et des sorties se purgent selon leur durée de conservation : le scellé reste, mais la comparaison ligne à ligne n'est plus possible.

## Autonomie qui se gagne

Un outil soumis à accord interrompt l'exécution à chaque usage ([La validation humaine](securite.md#la-validation-humaine)). Quand la réponse est toujours « oui », la demande finit par être approuvée sans être lue.

La plateforme compte, pour chaque outil soumis à accord dans chaque pipeline, **les accords donnés de suite par une personne**. Arrivé au seuil (40 au départ, réglable de 5 à 1000), elle **propose** de lever la demande. Elle ne décide rien : un administrateur accepte ou non.

**Paramètres** → **Autonomie qui se gagne** (administrateur) :

- **Proposer de lever un accord toujours donné** : allumé au départ. Éteint, la plateforme ne propose plus rien ; elle ne lève jamais un accord d'elle-même ;
- **Accords de suite avant une proposition** : le seuil ;
- **Remettre l'accord après un avis négatif** : dès qu'une exécution où l'outil est passé sans demande est jugée « pas utile » (pouce du suivi), la demande d'accord revient ;
- **Outils dont l'accord ne se lève jamais** (par exemple `shell_run`, `email_send`) ;
- la liste des outils suivis, avec leur compte, et les boutons **Lever l'accord** et **Remettre l'accord**.

Un refus remet le compte à zéro. Un accord donné par une règle automatique ne compte pas : seuls comptent ceux d'une personne.

## Registre des usages

Le règlement européen sur l'IA demande de savoir **à quoi sert** chaque système et à quel niveau de risque il se range. La plateforme tient ce registre : **un usage = un pipeline**.

**Paramètres** → **Registre des usages**. Pour chaque pipeline :

1. **Décrivez l'usage** : à quoi il sert, qui est concerné par ses résultats, qui en répond, s'il est remis à d'autres organisations (application exportée, API).
2. **Répondez au questionnaire**, par oui ou par non. Chaque question reprend une disposition du règlement, citée à côté : les pratiques interdites (article 5), les domaines à haut risque (annexe III, article 6), les obligations de transparence (article 50).
3. La plateforme affiche un **niveau indicatif** : pratique interdite, haut risque, risque limité, risque minimal. Il découle des réponses par des règles écrites dans le programme ; aucun modèle n'intervient.
4. Elle liste **ce que le règlement demande** pour ce niveau, et où vous en êtes : ce qu'elle a relevé elle-même dans vos réglages (mention IA, demandes d'accord, modèles utilisés, registre scellé) et ce qui reste à votre charge.
5. Les boutons **Télécharger le dossier** et **Imprimer le dossier** donnent un document à joindre à votre dossier de conformité.

Quand le pipeline change après les réponses, la fiche passe **à revoir**.

**Ce qu'il faut retenir :**

- le questionnaire est rempli **par une personne** ; l'Assistant ne peut ni le remplir ni le modifier ;
- le niveau est **indicatif** : la plateforme ne vérifie pas vos réponses, et le dossier **n'est pas un avis juridique** ;
- le dossier ne donne pas les dates d'entrée en application du règlement : vérifiez-les auprès d'une source officielle.
