# 15. Livrer en application

**Objectif** : transformer un pipeline en un dossier autonome, que quelqu'un peut lancer sans Agentorium, depuis une page web ou par une API. **Durée** : 20 minutes. **Niveau** : avancé.

Le détail est dans [Exporter un pipeline en application autonome](../application-pipeline.md).

## Le cas

Votre pipeline « Rédaction » fonctionne. Un client veut l'utiliser chez lui, sans installer Agentorium ni voir le Studio.

## Avant d'exporter

Dans une application exportée, **personne n'est là pour valider**. Vérifiez donc :

- le pipeline tourne sans vous de bout en bout ; un lien **Validation** ou un outil en « Accord » y serait accordé tout seul ;
- ce qui doit être interdit l'est vraiment, par **Interdit** dans les garde-fous ;
- les **entrées déclarées** du pipeline sont à jour : elles deviennent les champs de la page.

## Étape 1 : exporter

1. Dans le Studio, ouvrez le pipeline, puis **Exporter** (groupe **Partager** du panneau Actions).
2. Outil cible : **Application autonome (serveur, API, clés)**.
3. Remplissez :
   - **Nom de l'application** : `Redaction` ;
   - **Port** : `8788` ;
   - **Dossier où créer l'application** : un dossier vide.
4. Lancez l'export.

<div class="ag-fig">

![La fenêtre d'export](../images/export.png)

*L'export en application : nom, port, ce qu'on emporte.*
</div>

## Étape 2 : regarder le dossier

| Fichier | Rôle |
|---|---|
| `agentorium-server.exe` | Le moteur, sans interface |
| `data/agentforge.db` | Le pipeline, ses agents, ses skills, ses bases |
| `cles.bat` | Saisie masquée des clés |
| `start.bat` | Lance le serveur et ouvre la page |
| `docker/docker-compose.yml` | Pour un serveur Linux |
| `LISEZMOI.md` | Le mode d'emploi pour celui qui reçoit le dossier |

**Aucune clé n'est emportée.** Celui qui reçoit le dossier saisit les siennes.

## Étape 3 : lancer

1. Double-cliquez `cles.bat` et saisissez la clé du fournisseur de modèles : elle ne s'affiche pas, et elle est enregistrée chiffrée pour ce compte Windows.
2. Double-cliquez `start.bat`. La page s'ouvre sur `http://localhost:8788/`.

## Étape 4 : utiliser la page

- **À gauche** : la demande, les fichiers à joindre, les exécutions passées.
- **Au centre** : le suivi, agent par agent.
- **À droite** : la console, en direct.
- **À la fin** : le rapport, qui se télécharge en Markdown ou en HTML.

Écrivez une demande et lancez. Le résultat arrive comme dans le Studio.

## Étape 5 : appeler par l'API

La même chose, depuis un autre programme :

```
curl -X POST http://localhost:8788/api/run -H "Content-Type: application/json" -d "{\"input\": \"Annonce d'une nouvelle offre\", \"wait\": true}"
```

La documentation interactive de l'API est sur `http://localhost:8788/docs`.

## Étape 6 : livrer

1. Arrêtez l'application (fermez la fenêtre de `start.bat`).
2. Supprimez le dossier `cles` créé par votre essai : le client saisira les siennes (de toute façon, vos clés chiffrées ne se lisent que sur votre compte Windows).
3. Compressez le dossier et transmettez-le, avec `LISEZMOI.md`.

## Ce que vous avez appris

- Un pipeline devient un dossier autonome, sans Studio.
- Les clés ne voyagent jamais : chacun saisit les siennes.
- Une page et une API font le même travail.

<div class="ag-box astuce">

#### À savoir

- L'application **écoute sur le poste** où elle tourne. Pour l'ouvrir à d'autres machines, lisez d'abord [Sécurité et confidentialité](../securite.md) : il faut une authentification et du HTTPS.
- Une exécution coupée ou en échec se **reprend** là où elle s'est arrêtée.
- Pour mettre à jour l'application, fermez-la puis refaites l'export **dans le même dossier** : ses données et ses clés sont conservées.
</div>

<div class="ag-box exo">

#### Exercice

<label><input type="checkbox" data-ag="t15-a"> Exportez un de vos pipelines et lancez-le depuis sa page.</label>
<label><input type="checkbox" data-ag="t15-b"> Lancez-le une seconde fois par l'API, avec <code>wait: true</code>.</label>
<label><input type="checkbox" data-ag="t15-c"> Ajoutez une <strong>entrée déclarée</strong> au pipeline, réexportez, et retrouvez le champ dans la page.</label>
<label><input type="checkbox" data-ag="t15-d"> Lisez <code>LISEZMOI.md</code> comme si vous étiez le client : tout y est-il ?</label>

<details><summary>La page ne s'ouvre pas</summary>

Le port est peut-être déjà pris par une autre application. Regardez la fenêtre de <code>start.bat</code> : elle dit pourquoi le serveur ne démarre pas. Changez le port dans <code>agentorium-app.json</code>, ou réexportez avec un autre port.
</details>
</div>

<div class="ag-done" data-tuto="t15"></div>

Suite : [16. Prouver ce qu'un agent a livré](16-prouver-une-livraison.md).
