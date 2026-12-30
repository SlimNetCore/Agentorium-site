# Liste de contrôle de mise en service

À dérouler avant de remettre la plateforme à ses utilisateurs. Chaque ligne renvoie à la page qui explique comment faire.

## Avant l'installation

- [ ] Le poste type est validé : système, espace disque, WebView2. → [Prérequis](prerequis.md)
- [ ] Les adresses des fournisseurs de modèles sont joignables depuis le réseau du client.
- [ ] Le proxy et les certificats d'entreprise ont été essayés sur un poste réel.
- [ ] La forme d'installation est choisie. → [Choisir son installation](choisir-installation.md)
- [ ] L'équipe sécurité est prévenue que les paquets ne sont pas signés.

## Installation

- [ ] L'application s'installe et se lance sur un poste. → [Installer le poste](installation.md)
- [ ] Pour une équipe : le serveur répond en HTTPS, le premier compte administrateur est créé. → [Installer le serveur d'équipe](installation-serveur.md)
- [ ] Pour une équipe : le jeton d'installation, la clé maîtresse et la clé d'API sont rangés en lieu sûr.

## Configuration

- [ ] Au moins un fournisseur : clé enregistrée, « Tester la connexion » réussi. → [Première configuration](premiere-configuration.md)
- [ ] Le dossier de travail est choisi.
- [ ] Docker est installé, si les outils maison ou les tests en bac à sable sont utilisés.
- [ ] Un coût maximal par exécution est fixé.
- [ ] Les connexions utiles (Jira, GitLab, GitHub, Confluence, MCP) sont réglées.
- [ ] Le canal de notification est réglé et l'essai est arrivé.

## Sécurité

- [ ] Les garde-fous généraux sont décidés : données personnelles, mode strict, motifs propres. → [Sécurité et confidentialité](securite.md)
- [ ] La liste des programmes autorisés est revue.
- [ ] « Commandes dans un conteneur » est décidé.
- [ ] L'accès web est décidé.
- [ ] La politique de l'espace est réglée : modèles autorisés, outils interdits.
- [ ] Pour une équipe : rôles attribués, pipelines réservés si besoin, SSO réglé si besoin.
- [ ] La mention IA est décidée. → [Conformité](conformite.md)

## Exploitation

- [ ] Une sauvegarde manuelle est faite, et le dossier `sauvegardes` est copié hors du poste. → [Exploitation](exploitation.md)
- [ ] Avec PostgreSQL : `pg_dump` est planifié.
- [ ] Une restauration a été essayée une fois.
- [ ] Le nettoyage automatique et la conservation de l'historique sont réglés.
- [ ] Quelqu'un sait qui met à jour, et comment.

## Recette

- [ ] Le **bilan de santé** ne montre rien « en panne ».
- [ ] Le bouton **Anomalies** est vide.
- [ ] Un pipeline simple a tourné jusqu'au bout, et son suivi se lit.
- [ ] Un pipeline représentatif du besoin du client a tourné sur ses données.
- [ ] Une validation humaine a été demandée et accordée.
- [ ] L'onglet **Sorties** montre ce qui est parti et ce qui a été masqué.
- [ ] Les utilisateurs savent où trouver l'aide. → [Dépannage](depannage.md)
