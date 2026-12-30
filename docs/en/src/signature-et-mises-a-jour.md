# Installer signing and updates {#signature-des-installateurs-et-mises-à-jour}

## Automatic update (desktop application) {#mise-à-jour-automatique-application-de-bureau}

**Updates** card (Connectors & Settings, Application group). You can look for a newer version, and ask for it at each start (off by default). **Nothing is installed without your click**, and a package with a wrong signature is refused.

**The application ships with no update address**: as long as the card has none, nothing is looked for, and you update by installing the new version over the old one (your data is kept). You can enter the `https` address of a `latest.json` file that you host, along with the packages it points to, signed with the application's key (below).

## For whoever publishes {#pour-la-personne-qui-publie}

Each part is only active when its secrets exist in the GitHub repository. Without them, packages come out as before, **unsigned**, with no automatic update.

| Repository secret | For |
|---|---|
| `TAURI_SIGNING_PRIVATE_KEY` (and `…_PASSWORD` if the key has one) | signing updates. The matching public key is in `src-tauri/tauri.conf.json`. |
| `WINDOWS_CERTIFICATE` (`.pfx` file in base64) and `WINDOWS_CERTIFICATE_PASSWORD` | signing the Windows installer |
| `APPLE_CERTIFICATE`, `APPLE_CERTIFICATE_PASSWORD`, `APPLE_SIGNING_IDENTITY`, `APPLE_ID`, `APPLE_PASSWORD`, `APPLE_TEAM_ID` | signing and notarising the macOS package |

The `WINDOWS_TIMESTAMP_URL` variable picks the timestamp service.

- **The signing certificate has to be bought** from a certificate authority (Windows), or comes with an Apple developer account (macOS). Without it, Windows and macOS keep showing a warning.
- **Keep the update key somewhere safe.** If it is lost, installed applications will accept no further update.
