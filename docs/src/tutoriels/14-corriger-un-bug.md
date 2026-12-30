# 14. Corriger un bug de bout en bout

**Objectif** : partir d'un signalement de bug et arriver à un correctif testé, relu et validé par vous, dans le dépôt du projet. **Durée** : 30 minutes. **Niveau** : avancé.

Ce tutoriel met bout à bout ce que vous connaissez : [connexions](03-connexions.md), [boucle](07-boucle.md), [revue](06-revue.md), validation humaine ([tutoriel 10](10-equipe-complexe.md)) et [instances](11-instances.md).

> Travaillez sur une **copie** du dépôt, ou sur une branche de travail. Les agents vont y écrire.

## Vue d'ensemble

```text
Signalement ─► Analyste ─► Correcteur ◄── Boucle « TESTS OK » ──► Vérificateur
                                │
                                ▼
                            Relecteur (Revue, APPROVED)
                                │
                                ▼
                        Validation humaine ─► Rapporteur
```

## Étape 1 : préparer le terrain

1. **Connecteurs & Paramètres** → **Connexions** → **Connexions des agents** : ajoutez un *Dossier local* `Projet` qui pointe vers la copie du dépôt.
2. **Agents** → **Programmes et Docker** : vérifiez que le programme de tests du projet (`pytest`, `npm`, `cargo`, `mvn`…) est dans la liste des programmes autorisés. Les agents ne lancent qu'un programme de cette liste, une commande à la fois.

## Étape 2 : les agents

| Agent | Consigne | Outils |
|---|---|---|
| **Analyste** | Lit le signalement et le code, trouve la cause, écrit un test qui reproduit le bug. Ne corrige rien. | Lecture de fichiers, recherche |
| **Correcteur** | Corrige la cause indiquée, sans rien changer d'autre. S'il reçoit une sortie de tests, corrige en conséquence. | Lecture et écriture de fichiers |
| **Vérificateur** | Lance les tests. Si tout passe, répond exactement `TESTS OK`. Sinon renvoie les 40 dernières lignes d'erreur. | `shell_run` |
| **Relecteur** | Relit le correctif : cause traitée, pas d'effet de bord, test présent. Commence par `APPROVED` si c'est bon, sinon liste les corrections. | Lecture de fichiers |
| **Rapporteur** | Écrit `CORRECTIF.md` : cause, correctif, fichiers modifiés, tests lancés. | Écriture de fichiers |

Cochez la connexion `Projet` sur chaque agent. Donnez au Relecteur un **autre modèle** que celui du Correcteur : un second regard vaut mieux quand il est différent.

## Étape 3 : les liens

| De → Vers | Type | Réglage |
|---|---|---|
| Analyste → Correcteur | Délégation | |
| Correcteur → Vérificateur | **Boucle jusqu'à condition** | 5 tours, arrêt `TESTS OK` |
| Correcteur → Relecteur | **Revue** | 3 tours |
| Relecteur → Rapporteur | **Validation** | vous décidez |

<div class="ag-fig">

![Un pipeline sur le canevas](../images/studio.png)

*Le pipeline de démonstration, proche de celui-ci : sur le canevas, chaque type de lien a sa couleur et son étiquette.*
</div>

## Étape 4 : les garde-fous

Bouton **Garde-fous** du Studio :

- `git_push` sur **Interdit** : rien ne part vers le dépôt distant sans vous ;
- l'écriture de fichiers sur **Libre** pour ce pipeline (sinon chaque écriture vous serait demandée) ;
- le **Journal d'audit** actif.

Bouton **Mode** : fixez un **budget** pour l'exécution.

## Étape 5 : lancer

1. **Lancer**. Titre : le numéro du signalement.
2. Entrée : le texte du signalement, tel qu'il a été écrit. Joignez la trace d'erreur ou une capture si vous en avez une.
3. **Exécuter**.

Sur le canevas, l'agent qui travaille s'allume. Pendant la boucle, le Correcteur et le Vérificateur s'allument tour à tour, et une ligne annonce chaque tour.

## Étape 6 : valider

Quand le Relecteur a approuvé, l'exécution **s'arrête et vous attend** : une pastille apparaît sur **Validations**.

1. Ouvrez **Validations**. Vous lisez le résumé du correctif.
2. Ouvrez le dossier du projet et regardez les modifications (`git diff`).
3. **Approuver** : le Rapporteur écrit son compte rendu. **Rejeter et faire corriger** : le Relecteur reprend avec vos remarques.

<div class="ag-fig">

![Les validations en attente](../images/validations.png)

*Rien ne continue tant que vous n'avez pas répondu.*
</div>

## Étape 7 : relire l'exécution

Dans **Suivi des agents** :

- **Cascade** : où est parti le temps (souvent la boucle de tests) ;
- **Échanges** : ce que chaque agent a reçu et rendu ;
- **Fichiers** : ce qui a été écrit ;
- **Sorties** : ce qui est parti vers les modèles.

## Si l'exécution échoue

- Dans les **Échanges**, le bouton **Reprendre ici** de l'étape en échec reprend sans refaire les étapes réussies (« Relancer à partir d'ici » sur une étape réussie).
- La boucle a atteint 5 tours sans `TESTS OK` : le pipeline continue avec le dernier code. Le Relecteur doit le refuser ; vérifiez que sa consigne le dit.
- Vous pouvez aussi demander à l'**Assistant** : « L'exécution du signalement 412 a échoué, dis-moi pourquoi. »

## Aller plus loin

- **Une instance par dépôt** : le même pipeline sert à plusieurs projets, chacun avec son dossier et sa mémoire ([tutoriel 11](11-instances.md)).
- **Un déclencheur** : chaque nouveau ticket « bug » lance le pipeline.
- **Des sous-agents** pour le Vérificateur, si les tests se découpent en parties indépendantes ([tutoriel 12](12-sous-agents.md)).
- **La mémoire commune** : « les tests d'intégration exigent Docker », « ne jamais modifier le dossier `vendor/` ».

<div class="ag-box exo">

#### Exercice

<label><input type="checkbox" data-ag="t14-a"> Construisez le pipeline sur un petit projet à vous, avec un bug que vous avez introduit exprès.</label>
<label><input type="checkbox" data-ag="t14-b"> Rejetez une première fois à la validation, avec une remarque, et regardez la reprise.</label>
<label><input type="checkbox" data-ag="t14-c"> Retrouvez dans la Cascade l'étape la plus longue et la plus chère.</label>
<label><input type="checkbox" data-ag="t14-d"> Ajoutez une note à la mémoire commune après l'exécution, puis relancez sur un second bug.</label>

<details><summary>Le Vérificateur dit que le programme est refusé</summary>

Le programme de tests n'est pas dans la liste des programmes autorisés, ou la commande enchaîne plusieurs programmes (`&&`, `|`). Ajoutez le programme dans « Programmes et Docker », et demandez au Vérificateur de lancer une commande à la fois.
</details>
</div>

<div class="ag-done" data-tuto="t14"></div>

Suite : [15. Livrer en application](15-application-exportee.md).
