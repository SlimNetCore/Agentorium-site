# Signature des installateurs et mises à jour

## Mise à jour automatique (application de bureau)

Carte **Mises à jour** (Connecteurs & Paramètres, groupe Application). Vous pouvez chercher une version plus récente, et demander que ce soit fait à chaque démarrage (éteint au départ). **Rien n'est installé sans votre clic**, et un paquet dont la signature n'est pas la bonne est refusé.

**L'application n'a pas d'adresse de mise à jour d'origine** : tant que la carte n'en a pas, rien n'est cherché, et vous mettez à jour en installant la nouvelle version par-dessus l'ancienne (vos données sont conservées). Vous pouvez y saisir l'adresse `https` d'un fichier `latest.json` que vous hébergez, avec les paquets qu'il désigne, signés avec la clé de l'application (voir plus bas).

## Pour la personne qui publie

Chaque partie ne s'active que si ses secrets existent dans le dépôt GitHub. Sans eux, les paquets sortent comme avant, **non signés**, sans mise à jour automatique.

| Secret du dépôt | Pour |
|---|---|
| `TAURI_SIGNING_PRIVATE_KEY` (et `…_PASSWORD` si la clé en a un) | signer les mises à jour. La clé publique correspondante est dans `src-tauri/tauri.conf.json`. |
| `WINDOWS_CERTIFICATE` (fichier `.pfx` en base64) et `WINDOWS_CERTIFICATE_PASSWORD` | signer l'installateur Windows |
| `APPLE_CERTIFICATE`, `APPLE_CERTIFICATE_PASSWORD`, `APPLE_SIGNING_IDENTITY`, `APPLE_ID`, `APPLE_PASSWORD`, `APPLE_TEAM_ID` | signer et faire valider le paquet macOS |

La variable `WINDOWS_TIMESTAMP_URL` choisit le service d'horodatage.

- **Le certificat de signature s'achète** auprès d'une autorité de certification (Windows), ou avec un compte développeur Apple (macOS). Sans lui, Windows et macOS continuent d'afficher un avertissement.
- **Gardez la clé de mise à jour en lieu sûr.** Perdue, les applications installées n'accepteront plus aucune mise à jour.
