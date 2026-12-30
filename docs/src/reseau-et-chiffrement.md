# HTTPS et chiffrement de la base

## HTTPS

Les serveurs d'Agentorium (serveur d'équipe et applications exportées) savent chiffrer leurs échanges eux-mêmes, sans autre logiciel devant eux. HTTPS est **éteint** tant que vous ne le demandez pas.

**Avec votre certificat** (celui de votre organisation, ou d'une autorité publique) :

```sh
agentorium-server --host 0.0.0.0 --tls-cert serveur.pem --tls-key serveur.cle
```

Les variables `AGENTORIUM_TLS_CERT` et `AGENTORIUM_TLS_KEY` font la même chose.

**Avec un certificat créé sur place** :

```sh
agentorium-server --host 0.0.0.0 --tls auto
```

Le certificat est créé au premier démarrage, dans le dossier `tls/` des données, puis gardé. `AGENTORIUM_TLS_NAMES` y ajoute des noms ou des adresses. Aucune autorité ne le reconnaît : le serveur affiche son empreinte au démarrage, et chaque poste doit lui faire confiance une fois, sinon le navigateur affiche un avertissement.

**Applications exportées.** Carte **HTTPS** (Connecteurs & Paramètres, groupe Espace) : « Les applications exportées démarrent en HTTPS ».

Un proxy devant le serveur (Caddy, nginx, entrée Kubernetes) reste possible : dans ce cas, laissez HTTPS éteint côté Agentorium et déclarez le proxy avec `AGENTORIUM_TRUSTED_PROXIES`.

## Chiffrement de la base

Carte **Chiffrement de la base** (groupe Espace), application de bureau. Une fois demandé, le chiffrement s'applique **au prochain démarrage** : la base et ses sauvegardes deviennent illisibles sans la clé.

- La clé est gardée dans le trousseau du système.
- **Affichez et notez la clé de secours** : une base perdue avec sa clé ne se récupère pas.
- **Renouveler la clé** : la base est rechiffrée ; les clés remplacées restent au coffre pour relire les anciennes sauvegardes.
- **Revenir à une base en clair** est possible depuis la même carte.

**Serveur.** Démarrez avec `AGENTORIUM_DB_KEY` : la base est chiffrée au démarrage. `agentorium-server dechiffrer-base --data <dossier>` la remet en clair, serveur arrêté. Avec PostgreSQL, le chiffrement du disque se règle dans PostgreSQL ou le système.

**Clé maîtresse du coffre** (`secrets.enc`). Pour la changer, serveur arrêté : l'ancienne dans `AGENTORIUM_MASTER_KEY`, la nouvelle dans `AGENTORIUM_MASTER_KEY_NEW`, puis `agentorium-server renouveler-cle-maitre --data <dossier>`.
