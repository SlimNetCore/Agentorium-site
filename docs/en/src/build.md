# Build the packages and the documentation {#construire-les-paquets-et-la-documentation}

## Packages (Windows, Linux, macOS) {#paquets-windows-linux-macos}

The `.github/workflows/release.yml` workflow builds the installers with [`tauri-action`](https://github.com/tauri-apps/tauri-action) on three systems:

| System | Outputs |
|---|---|
| Windows | `.exe` (NSIS) and `.msi` |
| Linux | `.AppImage`, `.deb`, `.rpm` |
| macOS | `.dmg` (Apple Silicon and Intel) |

How it is triggered:

- **Publish a version**: push a `v*` tag (e.g. `git tag v0.2.0 && git push origin v0.2.0`) → a *draft release* containing the packages is created.
- **On demand**: *Actions* tab → *Paquets* → *Run workflow* (the packages are then available as artifacts of the run).

In both cases, the `ci.yml` checks (tests, interface, known vulnerabilities in libraries) run first: a failure stops the build. A known vulnerability that has no usable fix yet, and does not affect the platform, is recorded with its reason in `.cargo/audit.toml`.

The packages are not signed by default; systems may show a warning. To sign them, add the signing secrets for your platform (see the `tauri-action` documentation).

## Documentation {#documentation}

The `.github/workflows/docs.yml` workflow builds this guide with mdBook at every change to `docs/` on the main branch, and publishes it on **GitHub Pages** (repository settings → *Pages* → source *GitHub Actions*). The built site is also attached as an artifact.

Locally:

```powershell
cargo install mdbook --locked
mdbook serve docs --open
```

## Continuous integration {#intégration-continue}

`.github/workflows/ci.yml` checks at every *push* and *pull request*: `cargo fmt`, `cargo clippy`, `cargo test`, as well as `tsc` and the interface build.
