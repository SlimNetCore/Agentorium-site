# 10. Une équipe complète sur une tâche complexe

**Niveau** : avancé. **Durée** : 30 minutes. Ce tutoriel réutilise tout ce que vous avez vu : [enchaînements](02-chaine.md), [connexions](03-connexions.md), [mémoire](04-memoire.md), [skills](05-skills.md), [revue](06-revue.md), [boucle](07-boucle.md) et [dialogue](08-dialogue.md).

**Objectif** : combiner tout ce qui précède pour traiter une tâche de bout en bout : **« À partir d'un ticket de fonctionnalité, produire le code testé, relu et documenté, prêt pour une merge request. »**

## Vue d'ensemble

```text
                       ┌────────────── Parallèle ──────────────┐
 Ticket ─► Product  ─►│ Architecte   Sécurité   Expérience UX │─► Planificateur
           Owner      └───────────────────────────────────────┘        │
                                                                       ▼ Pour chaque élément       
                                                                 ┌───────────┐
                                                                 │ Développeur│◄── Boucle « TESTS OK » ──► Testeur
                                                                 └─────┬─────┘
                                                                       ▼
                                                  Relecteur ◄── Revue (APPROVED, 3 tours) ── Développeur senior
                                                                       │
                                                                       ▼
                                                       Documentaliste ─► Validation humaine ─► Livraison 
```

## Les agents

| Agent | Rôle | Modèle conseillé |
|---|---|---|
| **Product Owner** | Clarifie le ticket, critères d'acceptation | grand modèle |
| **Architecte / Sécurité / UX** | Trois avis **en parallèle** sur la conception | modèles variés |
| **Planificateur** | Découpe en sous-tâches, **une par ligne** | grand modèle |
| **Développeur** | Implémente une sous-tâche | modèle de code |
| **Testeur** | Écrit/lance les tests, répond `TESTS OK` ou l'erreur | petit modèle + outil de commande |
| **Développeur senior** | Assemble les résultats des sous-tâches | grand modèle |
| **Relecteur** | Revue de code, répond `APPROVED` ou des corrections | autre fournisseur que le dev |
| **Documentaliste** | README, changelog | petit modèle |

## Les liens

| De → Vers | Type | Réglage |
|---|---|---|
| Product Owner → Architecte, Sécurité, UX | **Parallèle** | — |
| (les trois) → Planificateur | Délégation | — |
| Planificateur → Développeur | **Pour chaque élément** | une exécution par sous-tâche |
| Développeur ↔ Testeur | **Boucle jusqu'à condition** | max 5, arrêt `TESTS OK` |
| Développeur → Développeur senior | Délégation | réunit les résultats |
| Développeur senior → Relecteur | **Revue** | max 3 |
| Architecte ↔ Sécurité | **Dialogue** (optionnel) | max 4, arrêt `ACCORD` : concilient avant le planning |
| Relecteur → Documentaliste | Délégation | — |
| Documentaliste → Livraison | **Validation** | validation humaine avant publication |

## Ce qui rend l'équipe efficace

| Ingrédient | Application ici |
|---|---|
| **Connexions** ([3](03-connexions.md)) | Le Développeur a le *dossier du projet* (modifiable) ; l'Architecte le *dépôt en lecture seule* ; le Testeur seul peut lancer des commandes |
| **Mémoire** ([4](04-memoire.md)) | Mémoire partagée : « la branche principale est protégée, tout passe par une MR », « les tests d'intégration exigent Docker » |
| **Skills** ([5](05-skills.md)) | Développeur : `conventions_code` + `ecriture_tests` ; Relecteur : `revue_securite` + `checklist_relecture` ; Documentaliste : `style_maison` |
| **Validation** | Personne ne publie sans un feu vert humain |

<div class="ag-fig">

![Le Studio avec un pipeline d'équipe](../images/studio.png)

*Le pipeline « Jira → MR » de la démonstration : Product Owner, Développeur, Reviewer et QA reliés par délégation, revue et parallèle.*
</div>

## Mise en route

**Option 1 — avec l'Assistant** : collez la description ci-dessus (tableaux compris) et demandez : *« Construis ce pipeline, avec les liens et réglages indiqués. »*

**Option 2 — à la main** : créez les agents (modèles du tableau), tracez les liens, réglez chaque type dans l'inspecteur.

## Avant de lancer

1. Activez l'**espace de travail** (dossier du projet) et l'outil de commande pour **Testeur** uniquement.
2. Fixez un **budget** dans la fenêtre **Mode** du pipeline : une exécution complète appelle beaucoup de modèles (parallèle × liste × boucles).
3. Cliquez **Conseils** : estimation des jetons et pistes d'économie (modèles plus petits pour Documentaliste et Testeur, serveurs MCP inutiles).
4. Lancez d'abord sur un **ticket simple** pour valider la chaîne.

## La validation humaine, pas à pas

Quand l'exécution atteint le lien **Validation**, elle se **met en pause** et une demande apparaît dans **Validations** (pastille dans le menu) et sur le canevas.

<div class="ag-fig">

![Validations en attente](../images/validations.png)

*Quatre sortes de demandes : accord avant une action sensible, validation de la sortie d'un agent, question posée par un agent, skill appris à valider.*
</div>

- **Approuver** laisse la suite démarrer ; vous pouvez d'abord modifier le résumé.
- **Rejeter et faire corriger** renvoie l'agent au travail avec vos remarques, puis redemande.
- Pour limiter les risques, réglez aussi les **Garde-fous** du pipeline : outils interdits, accords obligatoires, masquage des secrets, journal d'audit.

<div class="ag-fig">

![Les garde-fous d'un pipeline](../images/studio-garde-fous.png)

*Les garde-fous s'appliquent à toute l'équipe, quels que soient les prompts.*
</div>

## Pendant et après

- Suivez le canevas : les chronomètres montrent où le temps passe (souvent la boucle Développeur ↔ Testeur).
- À la **Validation**, relisez le résumé, modifiez-le si besoin, validez.
- Dans **Suivi des agents**, l'onglet **Cascade** montre où partent le temps et l'argent ; **Comparer** met deux exécutions côte à côte ; utilisez **Évaluer** avec 5–10 tickets types pour mesurer l'effet d'un changement de modèle.
- Satisfait ? **Exportez le paquet** pour le partager ou le sauvegarder.

## Variantes

- **Version autonome** : mettez le pipeline en **harnais** et laissez l'orchestrateur décider des appels ; gardez les boucles comme « outils » de qualité.
- **Déclencheur Jira** : branchez un déclencheur JQL pour que chaque ticket « À faire » lance le pipeline.
- **Économique** : modèles locaux (Ollama) pour Testeur/Documentaliste, grands modèles seulement pour Product Owner, Architecte et Relecteur.

<div class="ag-box exo">

#### Exercice

<label><input type="checkbox" data-ag="t10-a"> Construisez la version **réduite** : Product Owner → Développeur ↔ Testeur (boucle) → Relecteur (revue) → Validation.</label>
<label><input type="checkbox" data-ag="t10-b"> Ajoutez une mémoire partagée de trois règles de votre projet, puis un skill pour le Relecteur.</label>
<label><input type="checkbox" data-ag="t10-c"> Lancez sur un ticket simple, approuvez à la validation, puis comparez coût et durée dans le <strong>Dashboard</strong>.</label>
<label><input type="checkbox" data-ag="t10-d"> Cliquez <strong>Conseils</strong> et appliquez une économie proposée (modèle plus petit pour le Testeur).</label>

<details><summary>Mon équipe boucle trop longtemps</summary>

Réduisez la limite de tours des liens de boucle (3 à 5), fixez un **budget** sur le pipeline et vérifiez que le prompt du Testeur demande bien de répondre exactement `TESTS OK` quand tout passe.
</details>
</div>

<div class="ag-done" data-tuto="t10"></div>

Bravo, vous maîtrisez l'essentiel. Suite : [11. Un pipeline, plusieurs instances](11-instances.md). Pour aller plus loin : [Exemples prêts à l'emploi](../exemples.md), [Le mode harnais autonome](../harness.md), [L'espace d'équipe](../equipe.md).
