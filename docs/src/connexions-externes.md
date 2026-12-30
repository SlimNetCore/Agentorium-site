# E-mails, stockages de fichiers, planification et catalogue

## Envoi d'e-mails

Carte **Envoi d'e-mails** (groupe Connexions), réservée aux administrateurs. Éteint au départ.

1. Indiquez le serveur SMTP, le chiffrement (TLS, port 465, ou STARTTLS, port 587), le compte et l'adresse de l'expéditeur.
2. **Notifications** : les adresses listées reçoivent les fins d'exécution, les validations en attente, les alertes de budget et de qualité, selon les mêmes choix que Slack ou Teams.
3. **Agents** (facultatif) : « Donner l'outil d'envoi aux agents » ajoute l'outil `email_send`, qui n'écrit **qu'aux adresses ou domaines que vous listez**. Liste vide : personne.

Sans chiffrement, seul un serveur de ce poste est accepté. Les garde-fous généraux s'appliquent au texte que les agents envoient.

## Stockages de fichiers en ligne

Carte **Stockages de fichiers** (groupe Connexions). Chaque connexion a un nom, un dossier de départ, et est en **lecture seule** tant que vous n'autorisez pas le dépôt. Les agents reçoivent `storage_list`, `storage_get` (copie vers le dossier de travail) et, si le dépôt est autorisé, `storage_put`. Ils ne voient rien au-dessus du dossier de départ.

| Service | Ce qu'il faut |
|---|---|
| **Amazon S3 ou compatible** | compartiment, région, identifiant et clé secrète d'accès ; pour un autre fournisseur, son adresse |
| **SharePoint / OneDrive** | locataire, identifiant et secret d'une application Entra ID ayant le droit de lire (ou d'écrire) le site, et le site écrit `exemple.sharepoint.com:/sites/equipe` |
| **Google Drive** | le fichier JSON d'un compte de service, et l'identifiant d'un dossier **partagé avec ce compte** |

Un fichier copié pèse 25 Mo au plus. Les documents Google sont convertis (texte, CSV ou PDF).

> Ces connecteurs ont été essayés contre des services simulés, pas avec de vrais comptes. Faites un essai avec **Tester** avant de compter dessus.

## Planification

Dans le Studio, **Actions → Déclencheur**, type **Planifié** : toutes les N minutes, ou à **une ou plusieurs heures** (bouton « Ajouter une heure »), certains **jours de la semaine**, et certains **jours du mois** (`1, 15`). Un jour que le mois n'a pas (le 31 en avril) joue le dernier jour du mois.

## Catalogue de la communauté

Dans la fenêtre **Bibliothèque** du Studio, rubrique **Catalogue de la communauté**. Rien n'est consulté tant qu'un administrateur n'a pas enregistré l'adresse d'un index.

Chaque paquet est vérifié (empreinte écrite dans l'index) avant de passer par les contrôles habituels d'un import : rien n'est écrasé, les outils maison arrivent désactivés. Relisez les consignes d'un pipeline venu d'ailleurs avant de le lancer.
