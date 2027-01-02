# Nouveautés

Cette page résume ce qui est arrivé depuis la version 0.1.8, par thème. Chaque ligne renvoie au chapitre qui l'explique. La liste complète, changement par changement, se lit dans l'application : fenêtre **À propos**, bloc **Nouveautés**.

Une règle vaut pour toute la page : ce qui contrôle, compte ou calcule est fait **par le programme**, jamais par un modèle d'IA.

## Métier

| Fonction | En une phrase | Lire |
|---|---|---|
| **Règles métier** | des jeux de règles publiés que le moteur applique, que les agents lisent et que les pipelines exécutent sans modèle | [Menu Métier](metier.md) |

## Déploiement

| Fonction | En une phrase | Lire |
|---|---|---|
| **Environnements** | un agent demande, la plateforme met l'application en service sur une machine Linux, vérifie, et remet la version précédente en cas d'échec ; la clé ne lui est jamais montrée | [Déployer une application](deploiement.md) |
| **Déploiement par un service** | la même chose par GitHub Actions, GitLab, Kubernetes, Google Cloud Run, Azure Container Apps ou AWS ECS ; la production reçoit le commit ou l'image passés par la recette | [Déployer par un service](deploiement-services.md) |

## Écritures contrôlées

Tout est éteint au départ, et ne vaut que pour les étapes « HTTP » et « Outil » marquées « écrit ».

| Fonction | En une phrase | Lire |
|---|---|---|
| **Écriture unique** | la même clé ne s'écrit qu'une fois, même après une reprise ; une issue inconnue garde la clé jusqu'à vérification | [Étapes qui écrivent](studio.md#étapes-qui-écrivent) |
| **Essai à blanc et accord** | voir ce qui serait envoyé sans rien envoyer, ou demander un accord avant d'écrire | [Étapes qui écrivent](studio.md#étapes-qui-écrivent) |
| **Secrets et connexion** | des jetons jamais réaffichés ni exportés, envoyés aux seuls hôtes autorisés | [Secrets](studio.md#secrets-et-connexions) |
| **Faits prouvés** | chaque information lue dans un message vient avec sa citation, vérifiée par un programme | [Faits prouvés](metier.md#faits-prouvés) |
| **Validations dans l'application exportée** | une case ajoute un bloc « À valider » à la page et à l'API | [Export en application](application-pipeline.md#garder-les-validations-humaines) |

## Saisie, voix et modèles locaux

| Fonction | En une phrase | Lire |
|---|---|---|
| **Dictée** | un bouton micro écrit les paroles dans la zone de saisie, rien ne part | [Dictée](voix-images-economies.md#dictée) |
| **Mots de passe masqués à l'écran** | un mot de passe tapé dans l'Assistant ou le chat des connaissances est remplacé avant d'être affiché, envoyé ou enregistré | [Sécurité](securite.md#secrets-tapés) |
| **Assistant sur un petit modèle local** | avec Ollama, la demande envoyée est plus courte et tient mieux dans un petit contexte | [L'Assistant](assistant.md#petit-modèle-local) |

## Entreprise

| Fonction | En une phrase | Lire |
|---|---|---|
| **HTTPS intégré** | le serveur et les applications exportées chiffrent leurs échanges, avec votre certificat ou un certificat créé sur place | [HTTPS](reseau-et-chiffrement.md) |
| **Base chiffrée** | chiffrement de la base et des sauvegardes, renouvellement des clés | [Chiffrement](reseau-et-chiffrement.md#chiffrement-de-la-base) |
| **SAML et LDAP** | connexion avec les comptes de l'entreprise, en plus d'OpenID Connect | [Sécurité](securite.md#saml-20) |
| **Mise à jour et signature** | recherche de nouvelle version et paquets signés, dès qu'un certificat est fourni | [Signature](signature-et-mises-a-jour.md) |
| **API et ligne de commande** | description OpenAPI et `agentorium-cli` | [API](api.md) |
| **Organisations, Kubernetes, sauvegardes** | un serveur isolé par organisation, fichiers Kubernetes, sauvegarde automatique de PostgreSQL | [Mode serveur](serveur.md) |

## Connecter et automatiser

| Fonction | En une phrase | Lire |
|---|---|---|
| **E-mails** | notifications par e-mail, et outil d'envoi pour les agents vers des destinataires choisis | [E-mails](connexions-externes.md) |
| **S3, SharePoint, Google Drive** | les agents lisent (et déposent, si autorisé) des fichiers en ligne | [Stockages](connexions-externes.md#stockages-de-fichiers-en-ligne) |
| **Planification fine** | plusieurs heures par jour, jours de la semaine et du mois | [Planification](connexions-externes.md#planification) |
| **Catalogue de la communauté** | des pipelines partagés, vérifiés avant installation | [Catalogue](connexions-externes.md#catalogue-de-la-communauté) |

## Voix, images et coûts

| Fonction | En une phrase | Lire |
|---|---|---|
| **Voix, images, consignes** | micro dans les chats, lecture d'images, consignes améliorées sur votre jeu d'évaluation | [Voix et images](voix-images-economies.md) |
| **Cache, envois différés, budgets** | payer moins, et plafonner un pipeline au mois | [Économies](voix-images-economies.md#payer-moins) |

## Confiance : prouver ce que les agents ont fait

Les réglages sont dans **Connecteurs & Paramètres**, groupe **Confiance**.

| Fonction | En une phrase | Lire |
|---|---|---|
| **Chiffres prouvés** | chaque chiffre d'une réponse est cherché dans les résultats d'outils, la demande et les consignes ; un chiffre sans source est signalé, ou rendu à l'agent | [Confiance](confiance.md#chiffres-prouvés) |
| **Références prouvées** | chaque lien, adresse, nom de fichier, identifiant et date d'une réponse est cherché de la même façon ; une référence sans source est signalée, ou rendue à l'agent | [Confiance](confiance.md#références-prouvées) |
| **Double réponse** | la même demande reçoit une seconde réponse ; la plateforme compare les oui/non, les nombres et les choix, et retire la valeur sur laquelle elles diffèrent : seuls les cas douteux vont à une personne | [Confiance](confiance.md#double-réponse) |
| **L'optimiseur lit les contrôles** | une réponse refusée (chiffre, référence, fait, format) devient une règle ajoutée aux consignes de l'agent, mesurée à l'exécution suivante | [Suivi](suivi.md#les-cartes-du-dashboard) |
| **Juge : critères tout prêts et sources** | huit critères en un clic, et une option pour montrer au juge ce que les outils ont trouvé : il peut alors dire si un fait a été inventé | [Évaluer un pipeline](suivi.md#évaluer-un-pipeline) |
| **Ne répondre qu'avec une source** | option d'une base : une question sans rapport avec elle reçoit « ce n'est pas dans les documents consultés », sans appel au modèle | [Bases de connaissance](skills-knowledge.md#sans-source) |
| **Rappel des réponses** | quand un document change, les réponses qui s'appuyaient sur l'ancien passage sont signalées, avec le texte d'avant et celui d'aujourd'hui | [Confiance](confiance.md#rappel-des-réponses) |
| **Contrat de livraison** | vous dites ce qu'un agent doit avoir rendu (fichier, taille, pages, texte) ; la plateforme regarde elle-même et renvoie l'agent au travail | [Confiance](confiance.md#contrat-de-livraison) |
| **Dossier de preuve** | un registre scellé de chaque exécution : qui, quels modèles, quels outils, ce qui est sorti, quels accords ; aucun contenu n'y est gardé | [Confiance](confiance.md#dossier-de-preuve) |
| **Autonomie qui se gagne** | la plateforme compte les accords donnés de suite par une personne et propose de lever la demande ; un administrateur décide | [Confiance](confiance.md#autonomie-qui-se-gagne) |
| **Registre des usages** | par pipeline, un questionnaire, un niveau de risque indicatif et un dossier à télécharger, pour le règlement européen sur l'IA | [Confiance](confiance.md#registre-des-usages) |

À essayer : [tutoriel 16](tutoriels/16-prouver-une-livraison.md) et [tutoriel 18](tutoriels/18-registre-des-usages.md).

## Tables : essayer sans données réelles, prédire avec une preuve

Dans **Connaissance & Chat**, colonne de gauche.

| Fonction | En une phrase | Lire |
|---|---|---|
| **Jeu d'essai fictif** | une table qui garde les colonnes, les proportions et les liens simples d'une vraie table, sans aucune de ses lignes | [Tables](predire.md#jeu-dessai-fictif) |
| **Prédire et expliquer** | un modèle statistique appris sur une table, mesuré sur des lignes mises de côté, qui répond « oui », « non » ou « à examiner », avec ses raisons | [Tables](predire.md#prédire-et-expliquer) |

À essayer : [tutoriel 17](tutoriels/17-table-fictive-et-prediction.md).

## Suivre la qualité

| Fonction | En une phrase | Lire |
|---|---|---|
| **Avis sur une exécution** | un pouce « utile » ou « pas utile », avec un mot ; le tableau de bord montre les pipelines les moins bien notés | [Suivi](suivi.md#dire-si-une-exécution-a-été-utile) |
| **Alerte de qualité** | un message Slack, Teams ou webhook quand trop des dernières exécutions d'un pipeline ont échoué ; coupée au départ | [Suivi](suivi.md#être-prévenu-quand-un-pipeline-se-dégrade) |

## Ouvrir la plateforme vers l'extérieur

| Fonction | En une phrase | Lire |
|---|---|---|
| **Agents extérieurs (A2A)** | vos agents appellent un agent d'une autre plateforme, seulement s'il est inscrit par un administrateur ; un pipeline peut aussi répondre à ce protocole | [Sécurité](securite.md#agents-extérieurs-a2a) |
| **Applications du poste** | sous Windows, un agent lit une fenêtre, clique et saisit, seulement dans les applications permises ; coupé au départ | [Sécurité](securite.md#applications-du-poste) |
| **Six connecteurs de plus** | Slack, Google Workspace, Linear, Sentry, HubSpot et Stripe dans le catalogue des serveurs MCP | [Connecteurs](skills-knowledge.md#catalogue-de-connecteurs) |
| **Cinq modèles de pipelines de plus** | veille, support client avec validation, analyse d'un document, compte rendu de réunion, analyse d'un fichier de données | [Le Studio](studio.md) |

## Protéger les données

Tout se règle dans **Garde-fous généraux**, par un administrateur. Chaque option est éteinte au départ, sauf le masquage des secrets.

| Fonction | En une phrase | Lire |
|---|---|---|
| **Genres à la carte** | chaque genre de donnée se coche ou se décoche ; au survol, son explication et des exemples | [Sécurité](securite.md#les-réglages-fins) |
| **Dictionnaire de l'entreprise** | vos propres termes (clients, projets, codes), masqués partout | [Sécurité](securite.md#les-réglages-fins) |
| **Détecteur local** | un modèle installé sur le poste repère les noms sans titre, les adresses, la santé et les rémunérations | [Sécurité](securite.md#le-détecteur-local) |
| **Documents confidentiels** | un document marqué n'est plus cité : ses passages sont masqués avant l'envoi, même reformulés | [Sécurité](securite.md#les-documents-confidentiels) |
| **Étiquettes de dossiers** | un dossier « interdit aux agents » ou « modèles locaux seulement » | [Sécurité](securite.md#accès-aux-dossiers) |
| **Banc de mesure** | vos exemples, rejoués après chaque mise à jour, pour voir si la détection tient | [Sécurité](securite.md#le-banc-de-mesure) |
| **Serveurs MCP surveillés** | un serveur qui change ses outils après coup n'en donne plus aucun tant qu'un administrateur n'a pas accepté | [Sécurité](securite.md#serveurs-mcp) |

## Travailler à plusieurs

| Fonction | En une phrase | Lire |
|---|---|---|
| **Commentaires sur un pipeline** | des remarques sur le pipeline ou sur un agent, à marquer « traité » | [Équipe](equipe.md#commentaires-sur-un-pipeline) |
| **Double authentification** | un code à six chiffres en plus du mot de passe, pour un compte d'équipe | [Sécurité](securite.md#comptes-et-droits) |

## Interface

- **Langues** : l'interface s'affiche en français, en anglais ou en arabe (écran de droite à gauche). Réglage : **Paramètres** → **Affichage** → **Langue de l'interface**. Un texte sans traduction reste en français.
- **Applications exportées** : tableaux, listes, liens et code s'y affichent comme dans la plateforme.

## Solidité

Une relecture complète de la plateforme a corrigé 98 défauts : sécurité des commandes des agents, lecture des documents abîmés ou piégés, droits sur le serveur d'équipe, messages d'erreur, vitesse des écrans. Les limites connues sont écrites dans les chapitres concernés, en particulier [Sécurité et confidentialité](securite.md#ce-quil-faut-savoir-avant-de-sengager).
