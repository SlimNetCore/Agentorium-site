# Le menu Métier : des règles qui décident

Une base de connaissance donne des **données** à un agent. Le menu **Métier** lui donne les **règles du métier** : qui accepte une note de frais, à partir de quel montant il faut un accord, quelle remise s'applique. La décision vient d'un moteur de règles ([GoRules ZEN](https://gorules.io/)) qui tourne sur la machine : aucun modèle d'IA ne la prend.

## Écrire un jeu de règles

Dans **Métier**, choisissez **Nouveau jeu de règles** et donnez-lui un nom (« Notes de frais », « Remises »). Un jeu a sept onglets.

| Onglet | À quoi il sert |
|---|---|
| **Informations** | ce que le jeu reçoit (nombre, texte, oui/non, date, liste de valeurs) et les décisions possibles |
| **Règles** | la table ou le graphe de règles, avec en dessous les règles **en clair** |
| **Essais** | des cas avec la décision attendue |
| **Rejouer** | les règles appliquées à vos cas passés, avant de publier |
| **Versions** | chaque enregistrement et chaque publication, avec leur auteur |
| **Agents** | qui applique le jeu |
| **Décisions** | le journal des décisions rendues |

Dans les colonnes d'entrée de la table, employez les noms déclarés dans **Informations**. Une décision s'écrit entre guillemets. Les lignes se lisent dans l'ordre : **la première qui correspond gagne**.

Le programme redit chaque ligne en clair, sous la table : c'est ce que la personne du métier relit. Une expression qu'il ne sait pas redire est montrée telle quelle et signalée. L'éditeur de table vient du moteur : ses boutons sont en anglais.

## Dire les règles en français, ou les importer

Trois chemins, et aucun ne publie à votre place.

**Avec l'Assistant**, au clavier, à la voix ou avec un fichier joint : « crée les règles des notes de frais : au-delà de 500 €, accord du responsable ; sans justificatif, refus ». Il déclare les informations, écrit les lignes, lance des essais et vous montre le tout en clair. « Passe le seuil à 600 » ne change que la ligne concernée. Ses changements sont des brouillons, annulables comme ses autres actions ; il ne publie pas et n'efface pas le journal des décisions.

**Depuis un texte ou un document** (bouton sous l'onglet Règles) : collez un texte, choisissez un fichier, ou un document d'une base de connaissance (une page Confluence, un ticket Jira, une note). Le modèle que vous choisissez propose des règles, chacune avec sa **citation**. Le programme vérifie que la citation se lit mot pour mot dans le texte et qu'elle porte les nombres, dates et valeurs de la règle : sinon la proposition est marquée **non prouvée**. Rien n'entre dans la table sans votre geste : **Accepter**, corriger d'abord, ou **Rejeter**. Les passages flous (« montant élevé ») reviennent sous forme de questions. Une base marquée sensible ne se lit qu'avec un modèle local. Tant que des propositions attendent, le jeu ne se publie pas.

**À la main**, dans la table, comme ci-dessus.

## Mesurer avant de publier : rejouer l'historique

L'onglet **Rejouer** applique les règles affichées à un fichier CSV ou à une base de type « table » (lue en lecture seule). Les colonnes qui portent le nom d'une information sont reconnues ; corrigez au besoin, et indiquez la colonne de la **décision réelle**. Le résultat compte les accords, les désaccords, les cas à examiner, les contradictions (deux lignes correspondent et répondent différemment) et ce que le brouillon changerait par rapport à la version publiée, avec des exemples. Rien n'est écrit, ni dans la table ni au journal. Les 5 000 premiers cas sont rejoués.

## Aucune décision par défaut

Le moteur répond **« à examiner »**, avec la raison, quand une information manque ou est mal formée, quand aucune ligne ne s'applique, quand une ligne est en erreur ou quand la décision n'est pas dans la liste. Il ne choisit jamais à votre place.

## Essayer et publier

- L'onglet **Essais** permet de soumettre un cas et de garder les cas importants avec leur décision attendue.
- **Publier** demande au moins un essai, tous réussis, et revient à un **administrateur**. Les agents et les pipelines n'emploient que la version publiée : modifier le brouillon ne change rien pour eux.
- **Versions** compare une ancienne version au brouillon et permet d'y revenir.
- Un jeu se télécharge et s'importe au format JDM. Les nœuds qui exécutent du code (« Function » et personnalisés) sont refusés.

## Emporter les règles sur un autre poste

1. Sur le poste d'origine, menu **Métier** : **Exporter les règles** crée le fichier `regles-metier.json`, avec tous les jeux non archivés.
2. Sur l'autre poste, menu **Métier** : **Importer**, puis choisissez ce fichier.

Les jeux arrivent **en brouillon**. Un administrateur peut cocher « Publier tout de suite ceux qui étaient publiés » : leurs essais doivent réussir, comme pour toute publication. Rien n'est écrasé : un jeu identique est reconnu, et un jeu différent portant le même nom arrive à côté, avec « (2) ».

Les agents et les pipelines qui appliquaient un jeu sont **reliés par leur nom**. Importez donc les pipelines d'abord ; un nom introuvable ou porté par deux personnes est signalé, à relier à la main.

Ne voyagent pas : le journal des décisions, l'historique des versions (sauf la version publiée) et les propositions en attente, qui citent des documents.

## Donner les règles à un agent

Dans l'onglet **Agents** (ou dans les connexions de l'agent, au Studio), affectez le jeu à un agent ou à toute l'équipe d'un pipeline. L'agent reçoit les règles publiées en clair et trois outils : il **lit** les règles pour les expliquer et **passe par le moteur** pour décider.

En discussion, un bloc **Décision des règles**, écrit par le programme, apparaît sous la réponse : la version, la décision, les lignes appliquées et les valeurs lues. **Seul ce bloc fait foi** : une phrase du modèle peut mal lire une règle. S'il n'y a pas de bloc, le moteur n'a rien décidé.

> Toute personne qui discute avec l'agent peut obtenir toutes les règles, seuils compris. Un jeu qui doit rester confidentiel ne s'affecte pas à un agent : employez l'étape de pipeline.

Un modèle local (Ollama) applique les règles s'il annonce savoir appeler des outils ; sinon il les explique sans décider.

## Décider dans un pipeline : l'étape « Règles »

L'étape **Règles** ne fait appel à aucun modèle. Choisissez le jeu publié et dites d'où vient chaque information (par défaut, le champ de même nom rendu par l'étape précédente). Sa sortie est un objet `{"decision", "motif", "ligne", "version", "a_examiner"}`, que les étapes suivantes peuvent tester : une condition, une validation humaine quand le cas est à examiner.

C'est la voie à prendre quand la décision doit être **garantie** : un agent en discussion peut ne pas appeler l'outil ou lire une valeur de travers dans un texte libre.

### Faits prouvés {#faits-prouvés}

Quand un agent lit un message pour en tirer des informations (catégorie, montant, date…) avant les règles, activez **« Faits prouvés »** dans ses réglages. Chaque fait doit venir avec une citation exacte du message :

```json
{"montant": {"valeur": 1200, "citation": "une facture de 1 200 euros"}}
```

La plateforme ajoute elle-même la consigne. Puis **un programme, pas un modèle**, vérifie que la citation se lit dans ce que l'agent a reçu et qu'elle porte les nombres et les dates de la valeur. La sortie de l'étape met les faits à plat, avec leurs preuves :

```json
{"montant": 1200, "preuves": {"montant": "une facture de 1 200 euros"}, "non_prouves": []}
```

- Un fait **non prouvé** est absent et nommé dans `non_prouves`. `null` ou « inconnu » : absent, sans être une faute.
- Une étape « Règles » qui attend ce fait (`{{sortie.montant}}`) le tient pour une information absente et rend « à examiner ».
- Les autres étapes restent strictes : un gabarit qui cite un fait absent échoue, et rien n'est envoyé.
- Avec une **sortie structurée**, le schéma décrit les faits à plat (un objet et ses champs) ; un champ obligatoire que le message ne dit pas reste simplement absent. Un autre genre de schéma est refusé avec « Faits prouvés ».

La preuve porte sur la citation, les nombres et les dates : elle ne garantit pas que l'agent a bien **compris** la phrase (une catégorie choisie à tort avec une citation réelle passe). Gardez un accord humain sur ce qui engage.

## Journal, langues et droits

Chaque décision réelle est inscrite au journal (les essais ne le sont pas). L'onglet **Décisions** la montre, l'exporte en CSV ; un administrateur peut effacer les anciennes, jamais automatiquement.

Les motifs d'une décision suivent la langue de l'écran (celle choisie en réglant l'étape, pour un pipeline). Dans une application exportée, ils sont en français.

| Qui | Peut |
|---|---|
| Lecteur, opérateur | voir les jeux et les essayer |
| Éditeur | écrire le brouillon et les essais, affecter, lire le journal |
| Administrateur | publier, revenir à une version, archiver, purger le journal |

## Emporter les règles

- Une [application exportée](application-exportee.md) et un [pipeline exporté en application](application-pipeline.md) emportent les jeux qu'ils emploient, à leur version publiée, et les appliquent de la même façon.
- Un [paquet de pipeline](export-import.md) les emporte aussi. Importé dans une plateforme, un jeu arrive en **brouillon** : un administrateur le relit et le publie. Si un jeu identique y est déjà publié, il est réutilisé ; si le nom est pris par un autre, le nouveau est créé à côté.
