// Éléments interactifs : agrandissement des captures, avancement des tutoriels, assistant « quel lien ? ».
(function () {
  var KEY = 'agentorium-docs-v1';
  // Le guide existe en français et en anglais : mêmes pages, mêmes noms de fichiers, sous /en/ pour l'anglais.
  var EN = document.documentElement.lang === 'en';
  function tr(fr, en) { return EN ? en : fr; }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

  function lightbox() {
    document.querySelectorAll('.content main img').forEach(function (img) {
      img.addEventListener('click', function () {
        var o = document.createElement('div'); o.className = 'ag-lightbox';
        var i = document.createElement('img'); i.src = img.src; i.alt = img.alt;
        o.appendChild(i); o.addEventListener('click', function () { o.remove(); });
        document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { o.remove(); document.removeEventListener('keydown', esc); } });
        document.body.appendChild(o);
      });
    });
  }

  // Cases à cocher d'exercice : <input type="checkbox" data-ag="t3-a">
  function checks() {
    var s = load();
    document.querySelectorAll('input[data-ag]').forEach(function (c) {
      var k = c.getAttribute('data-ag');
      c.checked = !!s[k]; c.parentElement.classList.toggle('fait', c.checked);
      c.addEventListener('change', function () {
        var st = load(); st[k] = c.checked; save(st);
        c.parentElement.classList.toggle('fait', c.checked);
      });
    });
  }

  // Bouton « j'ai terminé » : <div class="ag-done" data-tuto="t3"></div>
  function done() {
    var s = load();
    document.querySelectorAll('.ag-done').forEach(function (d) {
      var k = 'done-' + d.getAttribute('data-tuto');
      var b = document.createElement('button'); var t = document.createElement('span');
      function draw() { b.className = s[k] ? 'ok' : ''; b.textContent = s[k] ? tr('✓ Tutoriel terminé', '✓ Tutorial completed') : tr('Marquer ce tutoriel comme terminé', 'Mark this tutorial as completed'); t.textContent = s[k] ? tr('Bravo, passez au suivant.', 'Well done, move on to the next one.') : tr('Votre avancement est gardé dans ce navigateur.', 'Your progress is kept in this browser.'); }
      b.addEventListener('click', function () { s = load(); s[k] = !s[k]; save(s); draw(); });
      draw(); d.appendChild(b); d.appendChild(t);
    });
  }

  // Page « parcours » : <div class="ag-progress-box" data-total="10"></div> + liens .ag-parcours a[data-tuto]
  function parcours() {
    var s = load(); var links = document.querySelectorAll('.ag-parcours a[data-tuto]'); if (!links.length) return;
    var n = 0;
    links.forEach(function (a) { if (s['done-' + a.getAttribute('data-tuto')]) { a.classList.add('fini'); n++; } });
    var bar = document.querySelector('.ag-progress span'); if (bar) bar.style.width = Math.round(100 * n / links.length) + '%';
    var txt = document.querySelector('.ag-progress-text'); if (txt) txt.textContent = EN ? n + ' of ' + links.length + ' tutorial(s) completed' : n + ' tutoriel(s) terminé(s) sur ' + links.length;
  }

  // Assistant « quel type de lien ? » : <div class="ag-chooser" data-kind="relation"></div>
  var TREE_FR = {
    q: 'Que voulez-vous obtenir entre les deux agents ?',
    o: [
      { t: 'B travaille après A, une seule fois', r: ['Délégation', 'Le lien par défaut : B reçoit le résultat de A et continue.'] },
      { t: 'Plusieurs agents travaillent en même temps', r: ['Parallèle', 'A confie la même entrée à B, C, D… qui travaillent simultanément ; leurs résultats sont réunis.'] },
      { t: 'Traiter chaque élément d’une liste', r: ['Pour chaque élément', 'A produit une liste, B s’exécute une fois par élément, puis les résultats sont réunis.'] },
      { t: 'Un humain doit valider avant la suite', r: ['Validation', 'Une demande apparaît dans les Validations ; B ne démarre qu’après votre accord.'] },
      { t: 'Reprendre un travail tant que ce n’est pas bon', q: 'Comment sait-on que c’est bon ?', o: [
        { t: 'C’est une question de qualité (style, justesse…)', r: ['Revue', 'B relit A ; tant que B ne répond pas APPROVED, A corrige. Dépasser la limite de tours fait échouer l’étape.'] },
        { t: 'C’est un fait vérifiable (tests, JSON valide…)', r: ['Boucle jusqu’à condition', 'B vérifie ; A recommence tant que la réponse de B ne contient pas le mot d’arrêt (ex. TESTS OK).'] } ] },
      { t: 'Deux agents doivent discuter, négocier ou co-écrire', r: ['Dialogue', 'A et B s’écrivent à tour de rôle jusqu’au mot d’arrêt ou à la limite de tours ; le résultat est toute la conversation.'] },
      { t: 'Suivre une branche seulement dans certains cas', r: ['Délégation avec condition', 'Ajoutez sur le lien une condition contains:MOT ou not_contains:MOT : la branche n’est suivie que si la sortie de A la satisfait.'] }
    ]
  };
  var TREE_EN = {
    q: 'What do you want between the two agents?',
    o: [
      { t: 'B works after A, once', r: ['Delegation', 'The default link: B receives A’s result and carries on.'] },
      { t: 'Several agents work at the same time', r: ['Parallel', 'A gives the same input to B, C, D… which work simultaneously; their results are gathered.'] },
      { t: 'Process each item of a list', r: ['For each item', 'A produces a list, B runs once per item, then the results are gathered.'] },
      { t: 'A person must approve before the rest', r: ['Approval', 'A request appears in Approvals; B starts only after your agreement.'] },
      { t: 'Redo a piece of work until it is good', q: 'How do you know it is good?', o: [
        { t: 'It is a matter of quality (style, accuracy…)', r: ['Review', 'B reviews A; as long as B does not answer APPROVED, A corrects. Going past the turn limit makes the step fail.'] },
        { t: 'It is a checkable fact (tests, valid JSON…)', r: ['Loop until a condition', 'B checks; A starts again as long as B’s answer does not contain the stop word (e.g. TESTS OK).'] } ] },
      { t: 'Two agents must discuss, negotiate or co-write', r: ['Dialogue', 'A and B write to each other in turn until the stop word or the turn limit; the result is the whole conversation.'] },
      { t: 'Follow a branch only in some cases', r: ['Delegation with a condition', 'Add a condition contains:WORD or not_contains:WORD on the link: the branch is followed only if A’s output satisfies it.'] }
    ]
  };
  var TREE = EN ? TREE_EN : TREE_FR;
  function chooser() {
    document.querySelectorAll('.ag-chooser[data-kind="relation"]').forEach(function (box) {
      function ask(node) {
        box.innerHTML = '';
        var q = document.createElement('div'); q.className = 'q'; q.textContent = node.q; box.appendChild(q);
        var o = document.createElement('div'); o.className = 'opts'; box.appendChild(o);
        node.o.forEach(function (opt) {
          var b = document.createElement('button'); b.textContent = opt.t;
          b.addEventListener('click', function () { opt.r ? result(opt) : ask(opt); });
          o.appendChild(b);
        });
      }
      function result(opt) {
        box.innerHTML = EN ? '<div class="res">Use a link of type <b></b>.<br><span></span></div><p><button>Start again</button></p>' : '<div class="res">Utilisez un lien de type <b></b>.<br><span></span></div><p><button>Recommencer</button></p>';
        box.querySelector('b').textContent = opt.r[0]; box.querySelector('span').textContent = opt.r[1];
        box.querySelector('button').addEventListener('click', function () { ask(TREE); });
      }
      ask(TREE);
    });
  }

  // Lien vers la même page dans l'autre langue, dans la barre du haut.
  function language() {
    var bar = document.querySelector('.right-buttons'); if (!bar) return;
    var page = location.pathname.split('/').pop() || 'index.html';
    var inTuto = /\/tutoriels\/[^/]*$/.test(location.pathname);
    var up = inTuto ? '../' : '';
    var a = document.createElement('a');
    a.className = 'ag-lang'; a.textContent = EN ? 'Français' : 'English';
    a.lang = EN ? 'fr' : 'en'; a.hreflang = a.lang;
    a.title = EN ? 'Lire cette page en français' : 'Read this page in English';
    a.href = (EN ? up + '../' : up + 'en/') + (inTuto ? 'tutoriels/' : '') + page + location.hash;
    bar.insertBefore(a, bar.firstChild);
  }

  // Le guide en vidéo (en français) : un lecteur en haut de chaque page, au bon moment du film, et la page « guide-video » avec tous les
  // chapitres. Les vidéos sont sur le site public, pas dans ce dépôt ; la liste ci-dessous vient de videos/guide/dans-le-guide.mjs.
  var FILM = /*FILM*/{"chapitres":[["Découvrir Agentorium",721,"introduction"],["Prérequis et choix",513,"prerequis"],["Installer le poste",639,"installation"],["Première configuration",420,"premiere-configuration"],["Sécurité et confidentialité",1026,"securite"],["Confiance et conformité",887,"confiance"],["Exploiter et dépanner",757,"exploitation"],["Les concepts et le Studio",1255,"concepts"],["Lancer et relier les agents",797,"lancer"],["Instances, sous-agents, Assistant",1032,"instances"],["Modèles, skills et connaissance",1138,"providers"],["Le menu Métier",846,"metier"],["Connexions, voix, API, grandes bases",923,"connexions-externes"],["Prédire, outils maison, suivi, export",1224,"predire"],["Serveur, applications et équipe",1353,"serveur"],["Les 18 tutoriels",1374,"parcours"],["Exemples et aide-mémoire",421,"exemples"],["Déployer une application",719,"deploiement"]],"pages":{"introduction":[1,0],"nouveautes":[1,261],"prerequis":[2,0],"choisir-installation":[2,319],"installation":[3,0],"installation-serveur":[3,325],"premiere-configuration":[4,0],"securite":[5,0],"reseau-et-chiffrement":[5,896],"signature-et-mises-a-jour":[5,949],"confiance":[6,0],"conformite":[6,709],"exploitation":[7,0],"mise-en-service":[7,437],"depannage":[7,514],"concepts":[8,0],"studio":[8,197],"lancer":[9,0],"relations":[9,339],"harness":[9,581],"instances":[10,0],"sous-agents":[10,296],"assistant":[10,654],"providers":[11,0],"skills-knowledge":[11,315],"metier":[12,0],"connexions-externes":[13,0],"voix-images-economies":[13,153],"api":[13,448],"grandes-bases":[13,530],"predire":[14,0],"outils-maison":[14,400],"suivi":[14,726],"export-import":[14,1093],"serveur":[15,0],"application-exportee":[15,349],"application-pipeline":[15,592],"equipe":[15,1104],"parcours":[16,0],"tutoriels/01-premier-agent":[16,61],"tutoriels/02-chaine":[16,129],"tutoriels/03-connexions":[16,200],"tutoriels/04-memoire":[16,259],"tutoriels/05-skills":[16,318],"tutoriels/06-revue":[16,379],"tutoriels/07-boucle":[16,437],"tutoriels/08-dialogue":[16,494],"tutoriels/09-assistant":[16,545],"tutoriels/10-equipe-complexe":[16,605],"tutoriels/11-instances":[16,728],"tutoriels/12-sous-agents":[16,785],"tutoriels/13-donnees-confidentielles":[16,843],"tutoriels/14-corriger-un-bug":[16,944],"tutoriels/15-application-exportee":[16,1043],"tutoriels/16-prouver-une-livraison":[16,1101],"tutoriels/17-table-fictive-et-prediction":[16,1188],"tutoriels/18-registre-des-usages":[16,1285],"exemples":[17,0],"reference":[17,125],"build":[17,326],"deploiement":[18,0],"deploiement-services":[18,373]}}/*FIN*/;
  var VIDEOS = 'https://slimnetcore.github.io/Agentorium-site/video/guide/';
  function duree(s) { var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), r = ('0' + s % 60).slice(-2); return h ? h + ':' + ('0' + m).slice(-2) + ':' + r : m + ':' + r; }
  function lecteur(n, debut) {
    var c = FILM.chapitres[n - 1], base = VIDEOS + 'guide-' + ('0' + n).slice(-2);
    var v = document.createElement('video'); v.controls = true; v.preload = 'none'; v.poster = base + '.jpg'; v.setAttribute('playsinline', '');
    v.setAttribute('aria-label', tr('Vidéo, chapitre ', 'Video in French, chapter ') + n + ' : ' + c[0]);
    v.src = base + '.mp4' + (debut ? '#t=' + debut : '');
    // Les sous-titres ne se chargent que depuis le même site : ailleurs, le navigateur les refuse.
    if (VIDEOS.indexOf(location.origin + '/') === 0) { var t = document.createElement('track'); t.kind = 'captions'; t.srclang = 'fr'; t.label = 'Français'; t.src = base + '.vtt'; v.appendChild(t); }
    // Une seule vidéo à la fois.
    v.addEventListener('play', function () { document.querySelectorAll('.ag-video video').forEach(function (o) { if (o !== v) o.pause(); }); });
    return v;
  }
  function film() {
    var tout = document.querySelector('.ag-videos'), racine = typeof path_to_root === 'string' ? path_to_root : '';
    if (tout) {
      tout.innerHTML = '';
      FILM.chapitres.forEach(function (c, i) {
        var f = document.createElement('figure'); f.className = 'ag-video'; f.id = 'chapitre-' + (i + 1); f.appendChild(lecteur(i + 1, 0));
        var l = document.createElement('figcaption'), b = document.createElement('b'), a = document.createElement('a');
        b.textContent = (i + 1) + '. ' + c[0]; a.href = racine + c[2] + '.html'; a.textContent = tr('Lire les pages', 'Read the pages');
        l.appendChild(b); l.appendChild(document.createTextNode(' · ' + duree(c[1]) + ' · ')); l.appendChild(a); f.appendChild(l); tout.appendChild(f);
      });
      return;
    }
    var m = location.pathname.match(/((?:tutoriels\/)?[^\/]*?)(?:\.html)?$/), page = (m && m[1]) || 'index', p = FILM.pages[page === 'index' ? 'introduction' : page], h = document.querySelector('.content main h1');
    if (EN || !p || !h) return;
    var g = document.createElement('figure'), q = document.createElement('figcaption'), s = document.createElement('a'); g.className = 'ag-video'; g.appendChild(lecteur(p[0], p[1]));
    q.textContent = 'Cette page en vidéo : chapitre ' + p[0] + (p[1] ? ', à partir de ' + duree(p[1]) : '') + '. '; s.href = racine + 'guide-video.html'; s.textContent = 'Tous les chapitres'; q.appendChild(s); g.appendChild(q);
    h.insertAdjacentElement('afterend', g);
  }

  function init() { lightbox(); checks(); done(); parcours(); chooser(); language(); film(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
