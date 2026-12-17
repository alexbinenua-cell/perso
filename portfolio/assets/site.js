(function () {
  'use strict';
  var doc = document.documentElement;
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Thème clair / sombre ---------- */
  var boutonTheme = document.querySelector('.theme');
  function majTheme(t) {
    doc.dataset.theme = t;
    if (boutonTheme) boutonTheme.setAttribute('aria-label', t === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre');
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) {
      m.setAttribute('content', t === 'dark' ? '#13171d' : '#f3f5f8');
    });
  }
  if (boutonTheme) {
    boutonTheme.hidden = false;
    majTheme(doc.dataset.theme || 'dark');
    boutonTheme.addEventListener('click', function () {
      var t = doc.dataset.theme === 'dark' ? 'light' : 'dark';
      majTheme(t);
      try { localStorage.setItem('theme', t); } catch (e) {}
    });
  }

  /* ---------- Baie : les voyants s'allument l'un après l'autre ---------- */
  document.querySelectorAll('.ports .port').forEach(function (p, i) {
    if (reduit) { p.classList.add('allume'); return; }
    setTimeout(function () { p.classList.add('allume'); }, 350 + i * 130);
  });

  /* ---------- Filtre des réalisations par compétence ---------- */
  var zone = document.getElementById('realisations');
  var etat = document.querySelector('.filtre-etat');
  if (zone && etat) {
    var puces = document.querySelectorAll('.filtres [data-comp]');
    var infos = {};
    puces.forEach(function (a) { infos[a.dataset.comp] = a; });

    var appliquer = function (c) {
      zone.querySelectorAll('.carte').forEach(function (carte) {
        carte.hidden = c !== '' && carte.dataset.comp.split(' ').indexOf(c) === -1;
      });
      zone.querySelectorAll('.groupe-projets').forEach(function (g) {
        g.hidden = !g.querySelector('.carte:not([hidden])');
      });
      document.querySelectorAll('.ports [data-comp], .filtres [data-comp]').forEach(function (a) {
        var actif = a.dataset.comp === c;
        if (actif) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        if (a.closest('.ports')) a.href = (actif ? 'index.php' : 'index.php?c=' + a.dataset.comp) + '#realisations';
      });
      // Phrase d'état, lue par les lecteurs d'écran
      etat.textContent = '';
      var n = zone.querySelectorAll('.carte:not([hidden])').length, p = document.createElement('p');
      if (!c) p.textContent = n + ' réalisations.';
      else {
        var info = infos[c], fort = document.createElement('strong');
        fort.textContent = 'C' + c + ' ' + info.dataset.nom;
        p.append(fort, ' : ' + n + ' réalisation' + (n > 1 ? 's' : '') + '.');
        var annexes = JSON.parse(info.dataset.annexes || '[]');
        if (annexes.length) {
          p.append(annexes.length > 1 ? ' Autres preuves : ' : ' Autre preuve : ');
          annexes.forEach(function (a, i) {
            var lien = document.createElement('a'); lien.href = a[1]; lien.textContent = a[0];
            p.append(i ? ', ' : '', lien);
          });
          p.append('.');
        }
      }
      etat.append(p);
      history.replaceState(null, '', c ? '?c=' + c + location.hash : location.pathname + location.hash);
    };

    document.addEventListener('click', function (e) {
      var a = e.target.closest('.ports [data-comp], .filtres [data-comp]');
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      var c = a.getAttribute('aria-current') === 'true' ? '' : a.dataset.comp;
      appliquer(c);
      // Depuis la baie, on descend jusqu'aux réalisations (le focus aussi) ; les puces sont déjà au-dessus des cartes
      if (a.closest('.ports')) {
        infos[c].focus({ preventScroll: true });
        zone.scrollIntoView({ behavior: reduit ? 'auto' : 'smooth', block: 'start' });
      }
    });
  }

  /* ---------- Visionneuse des captures ---------- */
  var dlg = document.querySelector('.visionneuse');
  var zooms = Array.prototype.slice.call(document.querySelectorAll('.zoom'));
  if (dlg && zooms.length && typeof dlg.showModal === 'function') {
    var img = dlg.querySelector('img'), legende = dlg.querySelector('figcaption'), compteur = dlg.querySelector('.v-compteur'), ouvrir = dlg.querySelector('.v-ouvrir');
    var prec = dlg.querySelector('.v-prec'), suiv = dlg.querySelector('.v-suiv');
    var courant = 0;
    var montrer = function (i) {
      courant = (i + zooms.length) % zooms.length;
      var source = zooms[courant].querySelector('img'), fig = zooms[courant].closest('figure');
      img.src = source.src;
      ouvrir.href = zooms[courant].href;
      // Petites captures agrandies jusqu'à 2 fois, pour rester lisibles au vidéoprojecteur
      img.width = source.getAttribute('width') * 2; img.height = source.getAttribute('height') * 2;
      legende.textContent = fig && fig.querySelector('figcaption') ? fig.querySelector('figcaption').textContent : '';
      img.alt = legende.textContent;
      compteur.textContent = 'Capture ' + (courant + 1) + ' sur ' + zooms.length;
    };
    prec.hidden = suiv.hidden = zooms.length < 2;
    zooms.forEach(function (b, i) {
      b.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        montrer(i);
        doc.classList.add('verrou');
        dlg.showModal();
        dlg.querySelector('.v-fermer').focus();
      });
    });
    prec.addEventListener('click', function () { montrer(courant - 1); });
    suiv.addEventListener('click', function () { montrer(courant + 1); });
    dlg.querySelector('.v-fermer').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('close', function () { doc.classList.remove('verrou'); zooms[courant].focus(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.tagName === 'FIGURE') dlg.close(); });
    dlg.addEventListener('keydown', function (e) {
      if (zooms.length < 2) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); montrer(courant - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); montrer(courant + 1); }
    });
  }

  /* ---------- Impression : tout déplier ---------- */
  window.addEventListener('beforeprint', function () {
    document.querySelectorAll('details').forEach(function (d) { d.open = true; });
  });
})();
