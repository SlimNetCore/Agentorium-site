# HTTPS and database encryption {#https-et-chiffrement-de-la-base}

## HTTPS {#https}

Agentorium servers (team server and exported applications) can encrypt their own traffic, with no other software in front. HTTPS is **off** until you ask for it.

**With your certificate** (your organisation's, or from a public authority):

```sh
agentorium-server --host 0.0.0.0 --tls-cert server.pem --tls-key server.key
```

The `AGENTORIUM_TLS_CERT` and `AGENTORIUM_TLS_KEY` variables do the same.

**With a certificate created on the spot**:

```sh
agentorium-server --host 0.0.0.0 --tls auto
```

The certificate is created at the first start, in the `tls/` folder of the data, then kept. `AGENTORIUM_TLS_NAMES` adds names or addresses to it. No authority knows it: the server prints its fingerprint at start, and each computer has to trust it once, otherwise the browser shows a warning.

**Exported applications.** **HTTPS** card (Connectors & Settings, Space group): “Exported applications start in HTTPS”.

A proxy in front of the server (Caddy, nginx, Kubernetes ingress) is still possible: then leave HTTPS off in Agentorium and declare the proxy with `AGENTORIUM_TRUSTED_PROXIES`.

## Database encryption {#chiffrement-de-la-base}

**Database encryption** card (Space group), desktop application. Once requested, encryption applies **at the next start**: the database and its backups cannot be read without the key.

- The key is kept in the system keychain.
- **Show and write down the recovery key**: a database lost with its key cannot be recovered.
- **Renew the key**: the database is encrypted again; replaced keys stay in the keychain to read older backups.
- **Going back to a plain database** is possible from the same card.

**Server.** Start with `AGENTORIUM_DB_KEY`: the database is encrypted at start. `agentorium-server dechiffrer-base --data <folder>` turns it back to plain, server stopped. With PostgreSQL, disk encryption is set in PostgreSQL or the system.

**Vault master key** (`secrets.enc`). To change it, server stopped: the old one in `AGENTORIUM_MASTER_KEY`, the new one in `AGENTORIUM_MASTER_KEY_NEW`, then `agentorium-server renouveler-cle-maitre --data <folder>`.
