#!/bin/sh
# Guide anglais : les images et le thème sont ceux du guide français, recopiés avant la construction
# (ils ne sont pas enregistrés deux fois dans le dépôt). Usage : sh docs/en/preparer.sh && mdbook build docs/en
set -e
cd "$(dirname "$0")"
rm -rf src/images theme
cp -r ../src/images src/images
cp -r ../theme theme
