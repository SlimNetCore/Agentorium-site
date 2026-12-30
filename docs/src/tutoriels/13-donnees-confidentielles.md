# 13. Des données confidentielles

**Objectif** : traiter des documents qui contiennent des données personnelles sans les envoyer telles quelles à un modèle, et vérifier ce qui est réellement parti. **Durée** : 20 minutes. **Niveau** : intermédiaire.

Les **garde-fous** masquent ou bloquent les données sensibles avant qu'elles quittent la machine. Le détail, et surtout **ce qu'ils ne couvrent pas**, est dans [Sécurité et confidentialité](../securite.md).

> Utilisez pour ce tutoriel un document **fictif** : des noms, des e-mails et des numéros inventés.

## Le cas

Un agent **Synthèse RH** résume des comptes rendus d'entretien. Ils contiennent des noms, des e-mails, des numéros de téléphone. Le modèle n'a pas besoin de les connaître pour résumer.

## Étape 1 : le réglage général

1. **Connecteurs & Paramètres** → **Agents** → **Garde-fous généraux**.
2. « Masquer les secrets » est déjà actif.
3. Activez **Masquer les données personnelles**.
4. Dans **Motifs propres**, ajoutez une ligne pour vos identifiants maison, par exemple un matricule : `MAT-\d{6}`.

<div class="ag-fig">

![Les garde-fous généraux](../images/garde-fous-generaux.png)

*Le réglage général vaut pour toute la plateforme et s'applique tout de suite.*
</div>

## Étape 2 : un essai en masquage

1. Créez l'agent **Synthèse RH** : *« Tu résumes un compte rendu d'entretien en cinq points, sans citer de coordonnées. »*
2. **Lancer**, **Joindre des fichiers** : votre compte rendu fictif. Entrée : `Résume ce compte rendu.`
3. **Exécuter**.

Pendant l'exécution, un message signale : « Données sensibles masquées avant l'envoi au modèle ».

## Étape 3 : vérifier ce qui est parti

1. **Suivi des agents**, ouvrez l'exécution, onglet **Sorties**.
2. **Récapitulatif des masquages** : une ligne par donnée masquée, avec son genre (e-mail, téléphone, motif personnalisé), l'agent et le modèle. La valeur elle-même n'est jamais gardée.
3. **Envois** (administrateurs) : le texte tel qu'il est parti, avec des mentions comme « [masqué : e-mail] ».

<div class="ag-fig">

![L'onglet Sorties d'une exécution](../images/sorties.png)

*« Sorties » : ce qui est parti vers les modèles, et ce qui a été masqué.*
</div>

Si une donnée est passée, sélectionnez-la dans « Envois » et cliquez **Masquer désormais** : elle rejoint les motifs généraux.

## Étape 4 : le mode strict pour ce pipeline

Pour ce pipeline, vous préférez **bloquer** plutôt que masquer.

1. Dans le Studio, bouton **Garde-fous**.
2. Activez **Mode strict : bloquer au lieu de masquer**. Les interrupteurs déjà imposés par le réglage général sont verrouillés.
3. Dans la section **Outils**, mettez l'outil d'écriture de fichiers sur **Accord**, et la lecture de pages web sur **Interdit**.
4. Relancez : l'envoi est refusé, et le message dit quelle donnée a été détectée.

## Étape 5 : aller plus loin, garder les données sur place

Pour des données qui ne doivent **jamais** sortir :

- mettez l'agent sur un modèle **local** (Ollama) ;
- si les documents sont dans une base de connaissance, cochez **Base sensible** dans sa fiche : seuls les agents sur un modèle local peuvent alors l'interroger.

## Ce que vous avez appris

- Le masquage se règle à trois niveaux : général, pipeline, instance.
- **Masquer** laisse l'exécution continuer ; **strict** la bloque.
- L'onglet **Sorties** est la preuve de ce qui est parti.

<div class="ag-box astuce">

#### Les limites à connaître

- Le texte d'un fichier joint est masqué quand il part vers le modèle ; le **fichier sur le disque** est copié tel quel.
- Les **images**, l'audio et la vidéo ne peuvent pas être analysés : ils sont refusés en mode strict.
- La détection repose sur des formes connues : une donnée écrite de façon inhabituelle peut passer. Ajoutez vos motifs, et relisez « Sorties » au début.
- En **mode autonome**, un outil en « Accord » est accordé tout seul : pour interdire vraiment, utilisez « Interdit ».
</div>

<div class="ag-box exo">

#### Exercice

<label><input type="checkbox" data-ag="t13-a"> Ajoutez un motif propre et vérifiez dans <strong>Sorties</strong> qu'il est bien masqué.</label>
<label><input type="checkbox" data-ag="t13-b"> Passez le pipeline en mode strict et lisez le message de refus.</label>
<label><input type="checkbox" data-ag="t13-c"> Mettez un outil sur <strong>Accord</strong>, lancez, et répondez à la demande dans <strong>Validations</strong>.</label>
<label><input type="checkbox" data-ag="t13-d"> Ouvrez le <strong>Journal d'audit</strong> des garde-fous et exportez-le en CSV.</label>

<details><summary>Le mode strict ne bloque rien</summary>

Le mode strict ne fait rien tout seul : il faut qu'au moins un masquage (secrets, données personnelles) ou un motif soit actif au même niveau.
</details>
</div>

<div class="ag-done" data-tuto="t13"></div>

Suite : [14. Corriger un bug de bout en bout](14-corriger-un-bug.md).
