# Choisir son installation

Agentorium se met en place de trois façons. Elles se combinent : un client peut avoir des postes seuls, un serveur d'équipe, et livrer des applications exportées.

## En bref

| | Poste seul | Serveur d'équipe | Application exportée |
|---|---|---|---|
| Pour qui | une personne | plusieurs personnes qui partagent agents et pipelines | des utilisateurs finaux qui n'ont pas à connaître Agentorium |
| Ce qu'on installe | l'application de bureau | le serveur, puis un navigateur ou l'application sur chaque poste | un dossier autonome, sans Agentorium |
| Où tournent les exécutions | sur le poste | sur le serveur | sur la machine de l'application |
| Où sont les données | sur le poste | sur le serveur | dans le dossier de l'application |
| Où sont les clés des modèles | trousseau du système, par compte | fichier chiffré du serveur | saisies au premier démarrage |
| Comptes et droits | aucun | oui, quatre rôles | une clé d'API si l'application est ouverte au réseau |

## Le poste seul

L'application de bureau suffit. Tout reste sur le poste : la base, les sauvegardes, les journaux, le moteur Docker. Aucun serveur n'est ouvert.

À retenir :

- les **planifications et les déclencheurs** ne tournent que si l'application est ouverte, ou gardée active en arrière-plan ;
- les clés sont liées au **compte Windows** de la personne ; un autre compte du même poste ne les voit pas ;
- c'est le point de départ conseillé pour une première mise en place ou une démonstration.

Suite : [Installer le poste](installation.md).

## Le serveur d'équipe

Un serveur central porte les agents, les pipelines, les exécutions et les clés. Chaque membre s'y connecte avec un navigateur ou avec l'application de bureau, sous son propre compte.

À retenir :

- quatre rôles : **Lecteur**, **Opérateur**, **Éditeur**, **Administrateur** ;
- les données locales d'un poste ne partent pas vers le serveur : on **publie** un pipeline vers l'espace quand on veut le partager ;
- l'abonnement **Claude Code** d'un membre passe par son application de bureau, qui doit alors rester ouverte ;
- avec SQLite, un seul serveur par base ; avec PostgreSQL, plusieurs serveurs peuvent se partager le travail et reprendre une exécution si l'un d'eux tombe.

Suite : [Installer le serveur d'équipe](installation-serveur.md), puis [L'espace d'équipe](equipe.md).

## L'application exportée

Un pipeline ou un chat de connaissance devient un **dossier autonome**, à remettre à un client ou à déposer sur un serveur. Agentorium n'a pas besoin d'y être installé.

| | Pipeline exporté | Chat exporté |
|---|---|---|
| Depuis | le Studio, export « Application autonome (serveur, API, clés) » | « Connaissance & Chat », bouton « Exporter en application » |
| Port par défaut | 8788 | 8787 |
| Ce que l'utilisateur voit | une page de lancement et une API | une page de chat, une version à intégrer et une bulle pour un site |

À retenir :

- sous Windows, on lance `cles.bat` une fois pour saisir les clés, puis `start.bat` ;
- dans un pipeline exporté, les agents travaillent **sans validation humaine** et restent confinés au dossier de travail de l'application ;
- ouvrir l'application au réseau exige une clé d'API ;
- le programme livré est celui du système où l'export a été fait : pour Linux ou macOS depuis un export Windows, il faut le reconstruire.

Suite : [Exporter un pipeline en application autonome](application-pipeline.md) et [Application exportée : chat, widget et iframe](application-exportee.md).

## Comment choisir

- **Une personne, ou une démonstration** : poste seul.
- **Plusieurs personnes sur les mêmes pipelines, avec des droits et un suivi commun** : serveur d'équipe.
- **Un traitement à faire tourner chez un client, ou un chat à mettre sur un site** : application exportée.
- **Données qui ne doivent pas quitter le réseau du client** : n'importe laquelle des trois, avec Ollama ou une passerelle de modèles interne ; voir [Sécurité et confidentialité](securite.md).
