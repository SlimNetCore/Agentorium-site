# Déployer une application

Un agent sait écrire, tester et construire une application. Avec les **environnements**, il peut aussi la mettre en service sur une machine : la recette, puis la production.

L'agent ne se connecte jamais à la machine. Il demande, et la plateforme fait : elle envoie l'application, la lance, vérifie qu'elle répond, et remet la version précédente si la nouvelle ne tient pas. La clé de la machine n'est jamais montrée à un agent.

![La page Environnements](images/environnements.png)

## Ce qu'il faut

- Une **machine Linux** joignable par SSH : un serveur chez vous, ou une machine virtuelle louée chez un hébergeur (Azure, AWS, Google Cloud, OVH…).
- **Docker** avec **Docker Compose** sur cette machine, et `tar` (présent presque partout).
- Un utilisateur qui peut lancer Docker et écrire dans le dossier de l'application. Cet utilisateur a de fait tous les droits sur la machine : consacrez-lui une machine, ou au moins un compte à part.
- Dans le dossier de l'application, un fichier `compose.yml` (ou `docker-compose.yml`), ou un simple `Dockerfile`.

## Régler un environnement

Menu **Environnements**, réservé à l'administrateur. Un environnement, c'est **une application à un endroit**.

1. **La machine** : un nom court (`recette`), l'adresse, l'utilisateur et le dossier, par exemple `/opt/boutique`.
2. **La clé** : cliquez sur **Créer une clé**, puis ajoutez la ligne affichée dans `~/.ssh/authorized_keys` sur la machine. Vous pouvez aussi coller une clé existante, sans phrase secrète.
3. **Reconnaître la machine** : **Tester la machine** montre son empreinte. Comparez-la avec celle affichée sur la machine elle-même, puis acceptez. Si elle change un jour, plus rien ne part.
4. **L'application** : l'adresse qui doit répondre, le délai pour démarrer, et les variables (`.env`) avec leurs mots de passe. Elles restent au trousseau et ne sont envoyées qu'à la machine.
5. **Les règles** : voir plus bas.

Puis, dans le **Studio**, ouvrez l'agent qui déploie et cochez les outils voulus :

| Outil | Ce qu'il fait |
|---|---|
| `deploy_status` | Dit quelle version est en service, et l'historique |
| `deploy_release` | Met en service le dossier de l'application, ou une version déjà passée ailleurs |
| `deploy_rollback` | Remet la version précédente |
| `deploy_logs` | Lit les derniers journaux de l'application |

Ces outils ne sont **jamais compris dans « Tous les outils disponibles »**, et l'Assistant ne peut pas les donner : une personne les coche. Un pipeline importé les perd aussi : il faut les cocher de nouveau.

## Les règles

- **Une personne accorde chaque mise en service** (allumé d'office). La demande arrive dans les validations en attente, avec ce qui part, où, et ce qui est remplacé. Elle arrive même si le pipeline est autonome, et « Autoriser pour la session » n'existe pas pour elle. En équipe, tout membre qui peut répondre aux validations (Opérateur et au-dessus) peut donner cet accord.
- **N'accepter qu'une version déjà passée par…** : la production n'accepte alors que ce qui a réussi en recette. C'est la même archive, octet pour octet.
- **Le contrôle de confidentialité** lit chaque fichier avant le départ. Un mot de passe ou une donnée protégée arrête le déploiement, et le fichier est nommé. Les fichiers `.env`, les clés privées, `.git` et `node_modules` ne partent jamais.
- **Le fichier compose est relu** : pas de mode privilégié, pas d'accès aux dossiers de la machine, pas de code pris sur Internet à la place du vôtre, pas de volume ni d'image d'une autre application.
- **Un seul déploiement à la fois** par environnement.

Un essai à blanc, une évaluation ou le banc d'essai d'un agent ne déploie rien : l'outil dit ce qu'il aurait fait.

## Si la nouvelle version ne tient pas

La plateforme attend que les conteneurs soient en marche, puis que l'adresse réponde. L'adresse est appelée depuis le poste ou le serveur où tourne Agentorium : elle doit être joignable de là. Passé le délai, elle remet la version précédente et rend les dernières lignes du journal à l'agent, qui peut corriger et redemander.

À tout moment, **Revenir à la précédente** relance l'ancienne version telle quelle, sans la reconstruire.

## À savoir

- **Une base de données ne revient pas en arrière.** Si la nouvelle version a modifié ses tables, l'ancienne retrouve la base modifiée.
- **Gardez les données dans des volumes nommés.** Un dossier `./data` appartient à une version et ne suit pas la suivante.
- **Fixez les versions de vos images de base** (`python:3.12.4`, pas `latest`) : la recette et la production construisent chacune la leur à partir de la même archive.
- **Après un changement de variables**, remettez la même version en service : elle repart avec les nouvelles. L'ancien déploiement reste intact, et revient si le nouveau échoue.
- **Les variables ne sont pas dans l'image** : pendant la construction, le fichier `.env` est vide. Ne montez pas tout le dossier de l'application dans un conteneur, il le contiendrait.
- **Une application exportée** n'a aucun de ces outils.
- **Pas de machine à vous ?** Un environnement peut aussi être [GitHub Actions, GitLab, Kubernetes, Google Cloud Run, Azure Container Apps ou AWS ECS](deploiement-services.md).

**Commencez par une recette.** Cette fonction est nouvelle : elle a été vérifiée avec un vrai Docker, pas encore à travers une vraie connexion SSH.
