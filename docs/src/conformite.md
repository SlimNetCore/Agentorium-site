# Conformité : transparence et sobriété

Cette page décrit ce que la plateforme apporte pour deux sujets souvent demandés par les clients : la transparence envers les personnes (règlement européen sur l'IA) et le suivi de la consommation (IA frugale). Elle dit aussi ce que la plateforme **ne fait pas** : elle fournit des moyens, pas une attestation de conformité.

## Prévenir qu'on échange avec une IA

**Connecteurs & Paramètres** → **Agents** → **Mention IA**.

L'interrupteur « Afficher la mention et marquer les réponses comme générées par une IA » est **éteint au départ** : c'est à vous de l'activer.

Une fois actif, ce texte s'affiche :

> Vous échangez avec une intelligence artificielle : ses réponses sont générées automatiquement et peuvent contenir des erreurs. Vérifiez-les.

Il apparaît dans l'Assistant, dans le chat d'un agent, sur les agents du Studio et dans le chat de connaissance.

**Dans une application exportée**, le choix est figé au moment de l'export : activez la mention **avant** d'exporter. Les réponses de l'API portent alors les champs `ai_generated` et `ai_notice`, que l'application qui les affiche doit reprendre.

## Garder la main et garder la trace

Ces fonctions, décrites dans [Sécurité et confidentialité](securite.md), servent aussi un dossier de conformité :

| Besoin | Fonction |
|---|---|
| Une personne valide avant une action | liens Validation, outils soumis à accord |
| Savoir ce qu'un agent a fait | journal d'audit, gardé un an, exportable |
| Prouver qu'une trace n'a pas été modifiée | [dossier de preuve scellé](confiance.md#dossier-de-preuve) |
| Savoir d'où vient un chiffre d'une réponse | [chiffres prouvés](confiance.md#chiffres-prouvés) |
| Savoir ce qui est parti vers un modèle | « Sorties » : envois et masquages |
| Limiter les modèles utilisés | « Modèles autorisés » de la politique de l'espace |
| Garder des données sur place | modèles locaux, bases marquées sensibles |
| Droits des personnes (RGPD) | export des données d'un membre, effacement |

## Suivre la consommation

Le **Dashboard** affiche deux cartes. Elles **informent** ; elles ne changent rien aux exécutions.

**Efficacité des exécutions.** Les jetons consommés, ceux perdus dans des échecs, les relectures inutiles de fichiers, et un niveau par exécution, avec des conseils. Ce niveau est un repère propre à la plateforme, pas une norme.

**Modèles, coûts et empreinte par agent.** Pour chaque agent et chaque modèle : le coût, l'énergie et le CO2 estimés. Le champ « Intensité carbone de l'électricité (g CO2e / kWh) » adapte le calcul à votre pays ou à votre hébergeur.

> Ce sont des **ordres de grandeur**, calculés d'après une méthode publique d'estimation et limités à la phase d'usage. Ne les présentez pas comme des mesures.

## Réduire la consommation

Les leviers sont dans la conception des pipelines et dans les limites :

- un **petit modèle** pour les rôles simples, un grand pour ceux qui en ont besoin ;
- un **modèle local** (Ollama) quand il suffit ;
- un **budget par exécution**, en jetons ou en coût ([Première configuration](premiere-configuration.md)) ;
- des **limites de tours** sur les boucles, les dialogues et les délégations ;
- le bouton **Conseils** du Studio et l'**Optimiseur** du Dashboard, qui signalent ce qui coûte ([Suivi, budget et évaluation](suivi.md)).

## Tenir le registre de vos usages

**Connecteurs & Paramètres** → **Confiance** → **Registre des usages**.

Pour chaque pipeline, une personne décrit l'usage et répond à un questionnaire qui reprend les dispositions du règlement européen sur l'IA. La plateforme en tire un **niveau de risque indicatif** par des règles écrites dans le programme, liste ce que le règlement demande pour ce niveau, et remplit un dossier à télécharger ou à imprimer. Le détail est dans [Confiance](confiance.md#registre-des-usages).

## Ce que la plateforme ne fait pas

- Le niveau de risque du registre est **indicatif** : il découle de vos réponses, que la plateforme ne vérifie pas. Le dossier produit aide à préparer une analyse ; ce n'est **ni un avis juridique ni une attestation de conformité**.
- Elle ne décide pas à votre place si un usage est permis : cette analyse revient à l'organisation qui déploie.
- Il n'existe pas de « mode frugal » qui modifierait le comportement des agents : la sobriété passe par les réglages ci-dessus.
