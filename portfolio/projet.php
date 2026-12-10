<?php
require_once __DIR__ . '/includes/data.php';
$id = $_GET['id'] ?? '';
if (!is_string($id) || !isset($projets[$id])) { require __DIR__ . '/404.php'; exit; }
$p = $projets[$id];
$page = 'projet'; $titre_page = $p['titre']; $description = $p['court'];
require __DIR__ . '/includes/header.php';

$rang = array_search($id, $ordre_projets);
$precedent = $ordre_projets[$rang - 1] ?? null;
$suivant = $ordre_projets[$rang + 1] ?? null;
?>

<article class="wrap projet">
  <nav class="fil" aria-label="Fil d’Ariane"><a href="index.php#realisations">Réalisations</a> <span aria-hidden="true">/</span> <?= $p['cadre'] === 'stage' ? 'Stage JETECH' : 'Formation' ?></nav>
  <h1><?= htmlspecialchars($p['titre']) ?></h1>
  <span class="gaine gaine-titre" aria-hidden="true"><?php foreach ($p['comp'] as $c): ?><i class="c-<?= $couleur_comp[$c] ?>"></i><?php endforeach; ?></span>

  <div class="proprietes">
    <div><span class="cle">Cadre</span><span><?= htmlspecialchars($p['lieu']) ?></span></div>
    <div><span class="cle">Période</span><span class="chiffres"><?= htmlspecialchars($p['periode']) ?></span></div>
    <div><span class="cle">Compétences</span><span class="tags"><?php foreach ($p['comp'] as $c): ?><a class="tag t-<?= $couleur_comp[$c] ?>" href="index.php?c=<?= $c ?>#realisations" title="<?= htmlspecialchars($competences[$c]) ?>"><span aria-hidden="true">C<?= $c ?> <?= $competences_court[$c] ?></span><span class="sr">C<?= $c ?> <?= htmlspecialchars($competences[$c]) ?></span></a><?php endforeach; ?></span></div>
    <div><span class="cle">Outils</span><span class="tags" translate="no"><?php foreach ($p['outils'] as $o): ?><span class="tag t-gray"><?= texte($o) ?></span><?php endforeach; ?></span></div>
  </div>

  <div class="callout"><p><strong>Contexte.</strong> <?= texte($p['contexte']) ?></p></div>

  <?php if (!empty($p['schema'])): ?>
  <figure class="capture-large"><button type="button" class="zoom" aria-label="Agrandir : <?= htmlspecialchars($p['schema'][1]) ?>"><?= balise_img(chemin_image($id, $p['schema'][0]), '', 'decoding="async"') ?></button><figcaption><?= texte($p['schema'][1]) ?></figcaption></figure>
  <?php endif; ?>

  <h2>Ce que j’ai fait</h2>
  <ol class="etapes">
  <?php foreach ($p['etapes'] as $e): ?><li><?= texte($e) ?></li><?php endforeach; ?>
  </ol>

  <?php if (!empty($p['gantt'])):
    $debut = strtotime($p['gantt'][0][1]); $fin = $debut;
    foreach ($p['gantt'] as $t) { $debut = min($debut, strtotime($t[1])); $fin = max($fin, strtotime($t[2])); }
    $jours = ($fin - $debut) / 86400 + 1;
  ?>
  <h2>Planning du projet (diagramme de Gantt)</h2>
  <div class="gantt">
    <ol class="gantt-lignes">
    <?php foreach ($p['gantt'] as $t):
      $d = strtotime($t[1]); $f = strtotime($t[2]);
      $g = ($d - $debut) / 86400 / $jours * 100;
      $l = (($f - $d) / 86400 + 1) / $jours * 100;
      $plage = $d === $f ? 'le ' . date('d/m', $d) : 'du ' . date('d/m', $d) . ' au ' . date('d/m', $f); ?>
      <li class="ligne">
        <span class="tache"><?= texte($t[0]) ?><span class="sr">, <?= $plage ?></span></span>
        <span class="piste" aria-hidden="true"><span class="barre" style="left:<?= round($g, 2) ?>%;width:<?= round($l, 2) ?>%" title="<?= ucfirst($plage) ?>"><?= date('d/m', $d) ?></span></span>
      </li>
    <?php endforeach; ?>
    </ol>
    <p class="legende">Du <?= date('d/m/Y', $debut) ?> au <?= date('d/m/Y', $fin) ?> (<?= $jours ?>&nbsp;jours). Tâches suivies sur le <a href="parcours.php#projet">tableau Kanban Notion</a>.</p>
  </div>
  <?php endif; ?>

  <details class="toggle" open>
    <summary><h2>Problèmes rencontrés et solutions</h2></summary>
    <ul>
    <?php foreach ($p['problemes'] as $e): ?><li><?= texte($e) ?></li><?php endforeach; ?>
    </ul>
  </details>

  <h2>Captures <small><?= count($p['images']) ?> captures, cliquez pour agrandir</small></h2>
  <div class="galerie">
  <?php foreach ($p['images'] as $img): ?>
    <figure><button type="button" class="zoom" aria-label="Agrandir : <?= htmlspecialchars($img[1]) ?>"><?= balise_img(chemin_image($id, $img[0]), '', 'loading="lazy" decoding="async"') ?></button><figcaption><?= texte($img[1]) ?></figcaption></figure>
  <?php endforeach; ?>
  </div>

  <div class="callout vert"><p><strong>Bilan.</strong> <?= texte($p['bilan']) ?></p></div>

  <nav class="suite" aria-label="Autres réalisations">
    <?php if ($precedent): ?><a class="suite-prec" href="projet.php?id=<?= $precedent ?>" rel="prev"><span class="suite-sens">Réalisation précédente</span><span class="suite-titre"><?= htmlspecialchars($projets[$precedent]['titre']) ?></span></a><?php else: ?><span></span><?php endif; ?>
    <?php if ($suivant): ?><a class="suite-suiv" href="projet.php?id=<?= $suivant ?>" rel="next"><span class="suite-sens">Réalisation suivante</span><span class="suite-titre"><?= htmlspecialchars($projets[$suivant]['titre']) ?></span></a><?php endif; ?>
  </nav>
  <p class="retour"><a href="index.php#realisations">Toutes les réalisations</a></p>
</article>

<?php require __DIR__ . '/includes/footer.php'; ?>
