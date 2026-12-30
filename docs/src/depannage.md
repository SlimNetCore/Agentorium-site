# Dépannage

Commencez toujours par deux gestes : le **bilan de santé** (Connecteurs & Paramètres → Espace → Bilan de santé) et le bouton **Anomalies**. Ils trouvent la plupart des causes et proposent la réparation.

## Installation et démarrage

| Symptôme | Cause probable | Solution |
|---|---|---|
| Windows affiche un avertissement au lancement de l'installateur | Le paquet n'est pas signé | Choisir d'exécuter quand même, après accord de l'équipe sécurité |
| L'installation échoue sur un poste sans Internet | WebView2 est absent et ne peut pas être téléchargé | Installer WebView2 avant Agentorium |
| Application vide au démarrage | Base vide, ou autre emplacement | Suivre le bandeau en haut de la fenêtre : « Restaurer cette sauvegarde » ; sinon regarder le dossier `sauvegardes` |
| Le serveur refuse de démarrer : « AGENTORIUM_API_KEY est obligatoire… » | Il écoute sur une adresse ouverte au réseau, sans clé | Définir `AGENTORIUM_API_KEY` |
| « impossible d'écouter sur … » | Le port est déjà pris | Changer `--port`, ou arrêter l'autre programme |
| « création du premier compte fermée… » | Le serveur a démarré sans jeton d'installation | Définir `AGENTORIUM_SETUP_TOKEN` et redémarrer |
| « secret indéchiffrable : la clé maîtresse… » | `AGENTORIUM_MASTER_KEY` n'est pas celle qui a chiffré les secrets | Remettre la bonne clé ; à défaut, ressaisir les secrets |
| « base PostgreSQL inutilisable… » | Adresse fausse, base injoignable ou extension manquante | Vérifier `AGENTORIUM_DATABASE_URL` et `CREATE EXTENSION vector` |
| « cette application tourne déjà… » (application exportée) | Une autre fenêtre de la même application est ouverte | La fermer, puis relancer |
| Les webhooks du poste ne répondent pas | Le port 4517 est pris ; seul le journal le dit | Libérer le port, relancer l'application |

## Modèles

| Symptôme | Cause probable | Solution |
|---|---|---|
| Anomalie « Modèle inutilisable » : « Aucune clé d'API enregistrée pour … » | Pas de clé pour ce fournisseur | Fournisseurs et clés : saisir la clé, ou passer l'agent sur Ollama |
| Bilan : « Ne répond pas … HTTP 401 » | Clé refusée | Vérifier la clé, et l'URL du proxy s'il y en a une |
| « le modèle … n'est pas autorisé par la politique de l'espace » | Le modèle n'est pas dans « Modèles autorisés » | L'ajouter à la politique, ou changer le modèle de l'agent |
| Claude Code : « CLI `claude` introuvable » | L'outil n'est pas installé ou pas dans le chemin | Installer Claude Code, puis `claude` et `/login` |
| Claude Code : « Failed to authenticate » | L'outil n'est pas connecté | Lancer `claude` dans un terminal et se connecter |
| Claude Code : modèle inconnu | Nom court non reconnu | Utiliser le nom complet du modèle |
| Un modèle manque dans la liste | La liste du fournisseur ne l'annonce pas | Le crayon « Saisir un nom de modèle à la main » |
| Des appels échouent puis repartent | Fournisseur saturé | Rien à faire : la plateforme réessaie seule, avec une attente croissante |

## Docker et commandes

| Symptôme | Cause probable | Solution |
|---|---|---|
| « le moteur Docker de la plateforme n'est pas installé » | Docker n'a jamais été installé | Bilan de santé → « Installer Docker » |
| « cette exécution demande des outils maison, et Docker ne répond pas » | Idem, ou le moteur est arrêté | Idem, puis relancer |
| « WSL ne répond plus sur cette machine » | WSL est bloqué | Redémarrer Windows, ou `wsl --shutdown` dans un terminal |
| « le moteur Docker n'a pas démarré en 30 secondes » | Le moteur peine à démarrer | Réessayer ; sinon lire `/var/log/dockerd.log` dans la distribution `agentorium` |
| « `docker` est désactivé pour les agents » | L'option est éteinte | Programmes et Docker → « Docker pour les agents » |
| `docker …` refusé alors que l'option est active | Seules certaines sous-commandes sont permises, dans le dossier de travail | Lire le refus exact dans l'exécution |
| Un programme est refusé alors qu'il est installé | Il n'est pas dans la liste autorisée | Programmes et Docker → « Programmes ajoutés » |
| Un agent dit n'avoir « aucun outil » | Son dossier de travail n'existe pas sur ce poste, souvent après un import | Anomalies : « Dossier de travail inaccessible » donne le chemin ; le corriger |
| « « … » est introuvable sur cet ordinateur » (serveur MCP) | La commande du serveur MCP n'est pas installée | L'installer, puis relancer l'application |

## Exécutions

| Symptôme | Cause probable | Solution |
|---|---|---|
| « le disque est presque plein … » | Moins de 3 Go libres | Espace disque : nettoyer le moteur Docker et les fichiers, puis relancer |
| « Exécution interrompue par la fermeture de l'application » | L'application a été fermée pendant l'exécution | **Reprendre** |
| « budget de jetons dépassé » ou « budget de coût dépassé » | Le plafond par exécution est atteint | Relever le plafond, puis **Reprendre** |
| « budget du mois … épuisé » | Budget du membre ou du groupe | Un administrateur le relève dans Politique de l'espace |
| « cette exécution est déjà en cours » | Double lancement | Attendre, ou l'arrêter d'abord |
| « les fichiers joints de cette exécution n'existent plus » | Ils ont été nettoyés | Relancer depuis le Studio en les joignant de nouveau |
| « durée maximale du mode harnais dépassée » | La limite de durée du pipeline est atteinte | L'augmenter dans « Mode d'exécution », ou découper la tâche |
| Une boucle ne s'arrête jamais | Le partenaire n'écrit pas le mot-clé attendu | Demander le mot-clé exact dans sa consigne ; baisser la limite de tours |
| Une revue échoue en fin de limite | Comportement voulu de la revue | Passer à une **boucle** pour garder le dernier résultat |
| « Cycle détecté » en traçant un lien | Les liens de flux ne peuvent pas boucler | Utiliser une relation Boucle, Revue ou Dialogue |
| Coût trop élevé | Parallèle, répétitions et boucles se multiplient | Réduire les tours, petits modèles pour les rôles simples, budget, bouton **Conseils** |
| Un skill échoue : « SKILL.md illisible : en-tête absent » (« missing frontmatter » dans une version plus ancienne) | Le skill n'a pas d'en-tête | Appliquer de nouveau le conseil de raccourcissement, ou rouvrir et enregistrer le skill |

## Assistant et Studio

| Symptôme | Cause probable | Solution |
|---|---|---|
| L'Assistant ne construit rien | Modèle peu fiable avec les outils | Essayer un modèle plus capable ; reformuler avec les rôles et les liens |
| « l'Assistant est indisponible pour vous… » | Un pipeline vous est caché | Voir avec un administrateur ; c'est lié aux pipelines réservés |
| Le Studio n'affiche pas le pipeline construit | Option désactivée | Activer « Ouvrir le pipeline construit », ou cliquer le bouton dans la réponse |

## Sauvegarde et restauration

| Symptôme | Cause probable | Solution |
|---|---|---|
| La restauration ne s'applique pas | L'application tourne encore en arrière-plan | Quitter par l'icône de la zone de notification, relancer |
| « cette sauvegarde n'est pas dans le dossier des sauvegardes » | Fichier placé ailleurs | Le remettre dans `sauvegardes` |
| « un serveur travaille sur cette base… » | Un serveur n'est pas arrêté | Arrêter tous les serveurs, recommencer |
| Après restauration sur une autre machine, les agents n'ont plus leurs clés | Les clés ne sont pas dans la sauvegarde | Les ressaisir, ainsi que les variables des serveurs MCP |

## Exporter le journal des erreurs

Bouton **Anomalies** → **Exporter en CSV** ou **Exporter en JSON**. Le fichier contient ce qui a échoué sur les 30 derniers jours : erreurs des agents, obstacles signalés et appels d'outils en échec, avec la date, le pipeline, l'agent, l'outil, l'exécution et le message. Sur un espace d'équipe, l'export est réservé aux administrateurs.

Le journal de l'application elle-même est `journaux\agentorium.log`, dans le dossier de données.

## Obtenir de l'aide

Écrivez-nous depuis la page [Contact](../contact.html) en joignant la version de l'application, le système, l'export des erreurs et l'extrait du journal concerné, **sans clé d'API**.
