# Construire les paquets et la documentation

## Paquets (Windows, Linux, macOS)

Le workflow `.github/workflows/release.yml` construit les installeurs avec [`tauri-action`](https://github.com/tauri-apps/tauri-action) sur trois systèmes :

| Système | Sorties |
|---|---|
| Windows | `.exe` (NSIS) et `.msi` |
| Linux | `.AppImage`, `.deb`, `.rpm` |
| macOS | `.dmg` (Apple Silicon et Intel) |

Déclenchement :

- **Publier une version** : poussez un tag `v*` (ex. `git tag v0.2.0 && git push origin v0.2.0`) → un *brouillon de release* contenant les paquets est créé.
- **À la demande** : onglet *Actions* → *Paquets* → *Run workflow* (les paquets sont alors disponibles comme artefacts du run).

Dans les deux cas, les contrôles de `ci.yml` (tests, interface, failles connues des bibliothèques) passent d'abord : un échec arrête la fabrication. Une faille connue qui n'a pas encore de correctif utilisable, et qui ne touche pas la plateforme, se note avec sa raison dans `.cargo/audit.toml`.

Les paquets ne sont pas signés par défaut ; les systèmes peuvent afficher un avertissement. Pour signer, ajoutez les secrets de signature de votre plateforme (voir la documentation de `tauri-action`).

## Documentation

Le workflow `.github/workflows/docs.yml` construit ce guide avec mdBook à chaque modification de `docs/` sur la branche principale, et le publie sur **GitHub Pages** (réglages du dépôt → *Pages* → source *GitHub Actions*). Le site construit est aussi joint comme artefact.

En local :

```powershell
cargo install mdbook --locked
mdbook serve docs --open
```

## Intégration continue

`.github/workflows/ci.yml` vérifie à chaque *push* et *pull request* : `cargo fmt`, `cargo clippy`, `cargo test`, ainsi que `tsc` et le build de l'interface.
