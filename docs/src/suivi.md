# Suivi, budget et évaluation

## Pendant l'exécution

- **Canevas animé** : statut de chaque agent et **chronomètre** par nœud.
- **Flux en direct** : le texte généré s'affiche au fil de l'eau.
- **Suivi des agents** : liste des agents actifs et de leurs dernières actions.
- **Approbations humaines** : une relation *Validation* ou une demande de l'agent apparaît dans **Validations** (menu de gauche) et dans le détail de l'exécution ; vous pouvez valider, refuser, ou **modifier le texte** avant de continuer.

## Dashboard

Le **Dashboard** montre les « Tâches récentes » (les 30 dernières), les coûts et l'activité. L'historique complet est dans **Suivi des agents** : 300 exécutions, recherche, filtres par état et par pipeline, détail étape par étape, **reprise** d'une exécution échouée, arrêt. La carte « Coût et activité par pipeline » donne, par pipeline, le nombre d'exécutions, le coût moyen et la tendance.

## Budget et quotas

Le **budget** est **par exécution** : un plafond de coût et de jetons, dans Connecteurs & Paramètres → Agents → **Quotas et autonomie** ; un pipeline peut avoir le sien, dans sa fenêtre **Mode**. La **jauge** ne s'affiche que si un plafond existe : elle prévient à 80 % et passe au rouge à 100 %, où l'exécution s'arrête au prochain contrôle. Sur un espace d'équipe, s'y ajoutent des budgets **mensuels** par membre et par groupe, dans **Politique de l'espace**. Les quotas empêchent un pipeline qui boucle de dépenser sans limite. Pensez-y pour les relations de **boucle** et le **harnais** : réglez toujours un nombre de tours maximal.

## Évaluation

- **Évaluer** (pipeline) : jeux de cas avec critères ; note chaque exécution, compare des versions.
  La campagne tourne sur le serveur (ou dans l'application de bureau) : vous pouvez fermer la fenêtre, puis la rouvrir pour suivre l'avancement ou lire le résultat. Une seule campagne à la fois par pipeline ; ses exécutions comptent dans le budget de la personne qui l'a lancée. Dans l'application de bureau, quitter l'application l'arrête.
- **Banc d'essai** (agent) : plusieurs **jeux d'entrées**, plusieurs modèles côte à côte, pour choisir le meilleur rapport qualité/prix.
- **Historique des versions** : revenez à une version antérieure d'un pipeline.

## Observabilité (OpenTelemetry)

Connecteurs & Paramètres → Espace → **Télémétrie** (carte « Observabilité (OpenTelemetry) ») : Agentorium peut envoyer chaque exécution terminée à votre outil de supervision (Jaeger, Grafana Tempo, Honeycomb, Datadog, Langfuse…) au format **OTLP sur HTTP**.

- **Une trace par exécution** ; un span par passage d'agent (ou de nœud) et un span par appel d'outil, avec durées et erreurs.
- **Attributs** : nom et version du pipeline, modèle et fournisseur (`gen_ai.request.model`, `gen_ai.provider.name`), jetons (`gen_ai.usage.input_tokens`, `gen_ai.usage.output_tokens`) et coût (`agentorium.cost_usd`).
- **Contenu** : par défaut, aucune consigne ni résultat ne quitte la machine. L'option « Joindre le contenu » les ajoute aux spans (tronqués à 4 000 caractères).
- **Authentification** : les en-têtes exigés par le collecteur sont gardés dans le trousseau du système.
- Le bouton « Envoyer une trace d'essai » vérifie l'adresse et les en-têtes ; le résultat du dernier envoi est affiché.

En mode serveur, sans réglage enregistré, les variables standard `OTEL_EXPORTER_OTLP_ENDPOINT`, `OTEL_EXPORTER_OTLP_HEADERS` et `OTEL_SERVICE_NAME` sont utilisées.

## Vue en cascade

Dans le détail d'une exécution, l'onglet **Cascade** la présente comme une trace distribuée :

- **Une ligne par passage d'agent**, dans l'ordre de démarrage. Chaque barre est découpée entre le **modèle**, les **outils** et l'**attente d'une personne**.
- **Qui a attendu qui** : un trait pointillé relie un passage à celui dont il attendait la fin ; deux barres qui se chevauchent ont tourné en parallèle.
- **Où part le temps** et **où part l'argent** : deux barres de synthèse, par nature de travail et par agent (en jetons si aucun tarif n'est configuré).
- Dépliez une ligne pour voir chaque appel d'outil et sa durée ; cliquez le nom pour ouvrir le détail du passage.

## Couleurs d'état

Une couleur a la même signification sur le canevas, dans la console d'un agent, dans le suivi et sur le tableau de bord :

| Couleur | Signification | Exemples |
|---|---|---|
| **Bleu** | en cours | nœud qui travaille, exécution « En cours », texte en train de s'écrire |
| **Vert** | réussi | nœud terminé, exécution « Réussie », test réussi |
| **Rouge** | erreur | nœud en échec, étape en erreur, exécution « Échec » |
| **Ambre** | vous êtes attendu, ou attention | validation, question, point d'arrêt, pause, avertissement, durée dépassée |
| **Gris** | en attente ou annulé | exécution pas encore démarrée, exécution annulée |

L'état d'une exécution porte toujours une icône et un libellé en plus de la couleur. Les teintes s'adaptent au thème clair et au thème sombre.

## Largeur de la liste des exécutions

La liste de gauche se redimensionne : faites glisser le trait qui la sépare du détail (ou placez-y le focus et utilisez les flèches gauche et droite). Un double-clic rétablit la largeur d'origine. Sur un panneau étroit, le titre passe sur deux lignes et l'état passe sous le nom du pipeline, sans défilement horizontal.

## Tableau de bord : coûts et résultats

La section **Coûts et résultats** du tableau de bord sert à décider où agir. Choisissez la période (7, 30 ou 90 jours) ; chaque chiffre est comparé à la période précédente de même durée.

- **Coût par jour**, réparti **par pipeline** ou **par agent** : les six plus gros postes ont leur couleur, le reste est regroupé dans « Autres ». Sans tarif configuré, les montants sont affichés en jetons.
- **À regarder en premier** : jusqu'à quatre constats tirés des chiffres. Un poste qui pèse 40 % ou plus du total, un pipeline qui réussit moins de 8 fois sur 10 (sur au moins 3 exécutions terminées), une hausse de coût de 50 % ou plus, le pipeline le plus cher par exécution réussie. Un bouton ouvre le pipeline concerné.
- **Taux de réussite par pipeline** : réussies et en échec, tendance en points, coût par exécution réussie.
- **Agents les plus chers** sur la période, tous pipelines confondus, avec leur part du total.
- **Économies** :
  - *Cache de prompt* : jetons d'entrée que le cache a évité de facturer (90 % des lectures du cache, moins le surcoût des écritures : 25 %, ou 100 % quand elles durent une heure) et leur valeur au tarif du modèle. Les jetons d'entrée et les coûts affichés en tiennent déjà compte, **Claude Code (abonnement)** compris ; avec un abonnement, le coût reste un équivalent au tarif public, pas une facture. Mesuré pour les modèles Anthropic, à partir des exécutions lancées après la mise à jour qui l'a introduit.
  - *Compaction* : jetons retirés de l'historique quand il a été résumé. C'est un minimum, chaque appel suivant de l'agent en profite aussi.

## Validations : une seule boîte

L'entrée **Validations** du menu rassemble tout ce qui attend votre réponse, toutes exécutions confondues. Une pastille indique le nombre de demandes ; la boîte s'ouvre aussi depuis la palette de commandes (Ctrl+K, « Validations en attente »).

| Demande | Réponse en un clic | Dans « Détail et autres réponses » |
| --- | --- | --- |
| Question d'un agent | saisir la réponse, Entrée | laisser l'agent décider |
| Accord pour une action (outil à confirmer) | Autoriser, Refuser | autoriser pour la session, donner la raison du refus |
| Validation d'une étape du pipeline | Approuver | corriger la sortie avant de la transmettre, refuser avec un retour |
| Point d'arrêt du débogueur | Pas suivant, Continuer | corriger la consigne, arrêter |
| Skill appris | Approuver, Rejeter | lire le contenu du skill |

Chaque ligne indique l'agent, l'exécution, le pipeline et depuis quand la demande attend ; les plus anciennes sont en tête. La flèche ouvre l'exécution dans le suivi.

Quand une demande arrive, le message à l'écran et la notification système (si la fenêtre n'est pas au premier plan) disent qui demande quoi et pour quelle exécution. Le bouton **Répondre** du message ouvre la boîte. Les notifications système se désactivent dans les paramètres.

## Le détail d'une exécution

Dans **Suivi des agents**, une exécution s'ouvre sur ces onglets :

| Onglet | Contenu |
|---|---|
| **Suivi des agents** | chaque passage de chaque agent, avec son entrée, sa sortie, ses étapes |
| **Frise** | le déroulé dans le temps |
| **Cascade** | « Où part le temps », « Où part l'argent », une ligne par passage |
| **Journal**, **Erreurs**, **Échanges** | les messages, ce qui a échoué, les échanges entre agents |
| **Sorties** | ce qui est parti vers les modèles et ce qui a été masqué |
| **Changements**, **Fichiers** | ce que l'exécution a modifié et produit |
| **Résultat** | la réponse finale |

**Dans la Cascade.** Dépliez une ligne pour voir le **détail des outils** : nombre d'appels, temps cumulé et moyen, coût, échecs. Les [sous-agents](sous-agents.md) sont décalés sous leur agent (« Dev · sous-agent 2 »). L'en-tête dit « Coût mesuré » ou « Coût (≈ estimé) » : le signe ≈ marque un passage dont les appels au modèle ne sont pas détaillés, ou un modèle sans tarif réglé.

**Boutons.** Arrêter, **Reprendre**, **Relancer à l'identique**, **Réparer avec l'Assistant** (exécution en échec), **Relancer à partir d'ici** sur un passage, **Comparer** deux exécutions, **Imprimer le rapport**, **Exporter en Markdown**, **Rejouer sur le canevas**. Voir [Lancer un pipeline](lancer.md#arrêter-reprendre-relancer).

**Sorties**, au-dessus de la liste des exécutions, ouvre le journal des envois de toute la plateforme : « Envois » et « Récapitulatif des masquages ». Voir [Sécurité et confidentialité](securite.md#voir-ce-qui-a-été-masqué).

## Dire si une exécution a été utile

Sur une exécution terminée, deux pouces : **utile** ou **pas utile**, avec un mot pour dire ce qui n'allait pas. Un
seul avis par exécution, le dernier donné ; recliquer le retire. Le Dashboard a un bloc **Avis sur les exécutions** :
le total, le décompte par pipeline (le moins bien noté d'abord) et les dernières exécutions jugées pas utiles, avec
leur mot. C'est le signal qui manque aux chiffres : une exécution peut réussir et rendre une réponse à côté.

## Être prévenu quand un pipeline se dégrade

*Paramètres → Slack, Teams, webhook → Prévenir quand un pipeline échoue trop souvent.* Vous choisissez un seuil (par
exemple 30 %) et sur combien des dernières exécutions terminées le calculer (par exemple 10). Un message part vers
votre canal quand un pipeline passe le seuil, une seule fois tant qu'il n'est pas redescendu. Les exécutions arrêtées
à la main ne comptent pas.

## Les cartes du Dashboard

Le bouton **Personnaliser** masque ou réordonne les blocs ; le choix est gardé sur le poste.

| Carte | Ce qu'elle montre |
|---|---|
| **Coûts et activité** | coût ou jetons par jour, taux de réussite par pipeline, agents les plus chers, économies |
| **Statistiques par agent** | passages, jetons, coût par agent |
| **Optimiseur de pipeline** | des corrections proposées ; « Appliquer la correction », « Optimiser maintenant », « Analyser avec l'IA » (consomme des jetons). Il ne change jamais seul les droits ni les modèles. Il repère aussi les réponses refusées par un contrôle (chiffres ou références sans source, faits sans citation, format non respecté) et ajoute la règle qui convient ; l'exécution suivante dit si elle a servi, sinon elle est retirée. Des [doubles réponses](confiance.md#double-réponse) qui se contredisent sont signalées, à regarder à la main |
| **Efficacité des exécutions** | jetons, jetons « perdus en échecs et arrêts », relectures de fichiers, niveau par rapport à la médiane |
| **Modèles, coûts et empreinte par agent** | coût, énergie et CO2 estimés ; « Intensité carbone de l'électricité », 380 g/kWh au départ |
| **Décisions autonomes des agents** | ce que les agents ont décidé seuls en mode autonome |

Les chiffres d'énergie et de CO2 sont des ordres de grandeur : voir [Conformité](conformite.md).

## Évaluer un pipeline

Dans le Studio, bouton **Évaluer** : un jeu de cas, un modèle juge, un **seuil de conformité** sur 10. Pour chaque cas, des « Termes attendus dans la sortie » et des « Critères pour le juge ». **Lancer l'évaluation** note chaque cas ; **Comparer à** met la campagne en regard d'une précédente.

- Une **régression** est un cas qui perd au moins un point, ou qui échoue alors qu'il réussissait.
- Les campagnes tournent côté serveur : fermer la fenêtre ne les arrête pas.
- Un lien **Validation** dans le pipeline bloque l'évaluation, puisqu'il attend une personne.
- Une [instance](instances.md) a son propre jeu d'essais.

**Critères tout prêts.** Au-dessus des cas, une rangée de boutons propose des critères que le juge sait noter : « Répond à la demande », « Complet », « N'invente rien », « Dit ce qu'il ne sait pas », « Format respecté », « Facile à lire », « Concis », « Ton adapté ». Un clic ajoute le critère à tous les cas, un second le retire ; la phrase reste modifiable dans chaque cas, à côté de vos propres critères (un par ligne).

![La fenêtre Évaluation : critères tout prêts et sources pour le juge](images/evaluation-juge.png)

**Montrer au juge ce que les outils ont trouvé.** Au départ, le juge ne lit que la consigne et la réponse : il ne peut pas dire si un fait a été inventé. Cette option, éteinte au départ, lui donne aussi les résultats des outils de l'exécution (chacun raccourci, sans ce que les agents se disent entre eux). Le critère « N'invente rien » prend alors tout son sens. Ces résultats partent chez le fournisseur du modèle juge, avec les mêmes garde-fous de confidentialité que le reste.

Le jeu d'essais sert aussi à [améliorer la consigne d'un agent](voix-images-economies.md#amélioration-des-consignes) : la campagne essaie des réécritures et propose la mieux notée.
