<?php $page = 'synthese'; $titre_page = 'Tableau de synthèse';
$description = 'Tableau de synthèse des réalisations et des six compétences du bloc 1 du BTS SIO SISR.';
require __DIR__ . '/includes/header.php';
$nb_col = count($competences) + 2;

// Une ligne du tableau : titre (lien éventuel), période, compétences couvertes
function ligne_synthese($titre, $lien, $periode, $couvertes, $competences, $couleurs) {
    $html = '<tr><th scope="row">' . ($lien ? '<a class="lien-page" href="' . $lien . '">' . htmlspecialchars($titre) . '</a>' : htmlspecialchars($titre)) . '</th>';
    $html .= '<td class="date">' . htmlspecialchars($periode) . '</td>';
    foreach ($competences as $c => $nom) {
        $html .= in_array($c, $couvertes)
            ? '<td class="centre"><span class="coche c-' . $couleurs[$c] . '" aria-hidden="true">✓</span><span class="sr">oui</span></td>'
            : '<td class="centre"><span class="sr">non</span></td>';
    }
    return $html . "</tr>\n";
}
?>

<article class="wrap page-std">
  <h1>Tableau de synthèse</h1>
  <div class="callout"><p>Ce tableau suit le modèle du tableau de synthèse de l’épreuve E5 : réalisations en formation, puis en milieu professionnel en 1re et en 2e année. Cliquez sur une réalisation pour voir ses preuves.</p></div>

  <dl class="proprietes liste-comp">
  <?php foreach ($competences as $c => $nom): ?>
    <div><dt class="cle"><a class="tag t-<?= $couleur_comp[$c] ?>" href="index.php?c=<?= $c ?>#realisations" title="Voir les réalisations qui prouvent C<?= $c ?>">C<?= $c ?></a></dt><dd><?= htmlspecialchars($nom) ?></dd></div>
  <?php endforeach; ?>
  </dl>

  <div class="table-scroll" role="region" aria-labelledby="titre-tableau" tabindex="0">
  <table class="bd synthese">
    <caption id="titre-tableau" class="sr">Réalisations et compétences du bloc 1 couvertes</caption>
    <thead>
      <tr><th scope="col">Réalisation</th><th scope="col">Période</th>
      <?php foreach ($competences as $c => $nom): ?><th scope="col" class="centre" title="<?= htmlspecialchars($nom) ?>"><span class="tag t-<?= $couleur_comp[$c] ?>" aria-hidden="true">C<?= $c ?></span><span class="sr">C<?= $c ?> <?= htmlspecialchars($nom) ?></span></th><?php endforeach; ?></tr>
    </thead>
    <tbody>
    <?php foreach (['formation' => 'Réalisations en cours de formation', 'stage' => 'Réalisations en milieu professionnel en cours de première année (stage JETECH, du 26/05/26 au 03/07/26)'] as $cadre => $label): ?>
      <tr class="groupe"><th scope="rowgroup" colspan="<?= $nb_col ?>"><span><?= $label ?></span></th></tr>
      <?php foreach ($projets as $id => $p): if ($p['cadre'] !== $cadre) continue;
        echo ligne_synthese($p['titre'], 'projet.php?id=' . $id, preg_replace('#(\d\d/\d\d/)20(\d\d)#', '$1$2', $p['periode']), $p['comp'], $competences, $couleur_comp);
      endforeach; ?>
    <?php endforeach; ?>
      <tr class="groupe"><th scope="rowgroup" colspan="<?= $nb_col ?>"><span>Réalisations en milieu professionnel en cours de seconde année</span></th></tr>
      <?= ligne_synthese('Stage Erasmus+ au service informatique du Lycée International Français de Vilnius (à venir)', '', 'janv. – févr. 2027', [], $competences, $couleur_comp) ?>
      <tr class="groupe"><th scope="rowgroup" colspan="<?= $nb_col ?>"><span>Développement professionnel et gestion de projet</span></th></tr>
      <?= ligne_synthese('Veille, certifications et projet professionnel', 'parcours.php#veille', '2025 – 2027', ['1.6'], $competences, $couleur_comp) ?>
      <?= ligne_synthese('Gestion de projet en stage (Kanban Notion)', 'parcours.php#projet', '27/05/26 au 03/07/26', ['1.4'], $competences, $couleur_comp) ?>
    </tbody>
  </table>
  </div>
</article>

<?php require __DIR__ . '/includes/footer.php'; ?>
