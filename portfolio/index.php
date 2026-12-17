<?php
$page = 'accueil'; $titre_page = 'Portfolio BTS SIO';
require_once __DIR__ . '/includes/data.php';
// Filtre par compétence : index.php?c=1.4
$filtre = isset($_GET['c'], $competences[$_GET['c']]) ? $_GET['c'] : '';
require __DIR__ . '/includes/header.php';

// Nombre de preuves par compétence : fiches de réalisation + preuves annexes
$preuves = [];
foreach ($competences as $c => $nom) {
    $preuves[$c] = count(array_filter($projets, fn($p) => in_array($c, $p['comp']))) + count($preuves_annexes[$c] ?? []);
}
function preuve_s($n) { return $n . ' preuve' . ($n > 1 ? 's' : ''); }
?>

<section class="hero">
  <div class="wrap">
    <p class="surtitre">BTS SIO option SISR, session 2027</p>
    <h1><?= htmlspecialchars($profil['nom']) ?></h1>
    <p class="lead">J’administre des systèmes et des réseaux, avec un intérêt fort pour la sécurité et l’automatisation. Voici ce que j’ai réalisé en stage et en formation, relié aux six compétences du bloc&nbsp;1.</p>

    <div class="baie" role="group" aria-labelledby="baie-titre">
      <p class="baie-etiquette" id="baie-titre">Compétences du bloc&nbsp;1 : choisissez un port pour filtrer les réalisations</p>
      <div class="ports">
      <?php foreach ($competences as $c => $nom): $actif = $filtre === $c; ?>
        <a class="port c-<?= $couleur_comp[$c] ?>" href="<?= $actif ? 'index.php' : 'index.php?c=' . $c ?>#realisations" data-comp="<?= $c ?>"<?= $actif ? ' aria-current="true"' : '' ?>>
          <span class="prise" aria-hidden="true"><span class="voyant"></span></span>
          <span class="num">C<?= $c ?></span>
          <span class="nom"><?= $competences_court[$c] ?></span>
          <span class="nb"><?= preuve_s($preuves[$c]) ?></span>
        </a>
      <?php endforeach; ?>
      </div>
    </div>
    <p class="actions"><a class="btn" href="#realisations">Voir les réalisations</a> <a class="btn secondaire" href="synthese.php">Tableau de synthèse</a></p>
    <div class="proprietes">
      <div><span class="cle">Formation</span><span><?= htmlspecialchars($profil['ecole']) ?></span></div>
      <div><span class="cle">Stage</span><span>JETECH, cybersécurité et intégration IA (2026)</span></div>
      <div><span class="cle">Contact</span><span><a href="mailto:<?= htmlspecialchars($profil['email']) ?>"><?= htmlspecialchars($profil['email']) ?></a><?php if ($profil['linkedin']): ?>, <a href="<?= htmlspecialchars($profil['linkedin']) ?>" rel="me">LinkedIn</a><?php endif; ?></span></div>
    </div>
  </div>
</section>

<div class="wrap" id="realisations">
  <div class="filtres" role="group" aria-label="Filtrer les réalisations par compétence">
    <a class="puce" href="index.php#realisations" data-comp=""<?= $filtre ? '' : ' aria-current="true"' ?>>Toutes</a>
    <?php foreach ($competences as $c => $nom): ?><a class="puce c-<?= $couleur_comp[$c] ?>" href="index.php?c=<?= $c ?>#realisations" data-comp="<?= $c ?>" data-nom="<?= htmlspecialchars($nom) ?>" data-annexes="<?= htmlspecialchars(json_encode($preuves_annexes[$c] ?? [], JSON_UNESCAPED_UNICODE)) ?>" title="<?= htmlspecialchars($nom) ?>"<?= $filtre === $c ? ' aria-current="true"' : '' ?>>C<?= $c ?></a><?php endforeach; ?>
  </div>
  <div class="filtre-etat" aria-live="polite">
  <?php if ($filtre):
    $n = count(array_filter($projets, fn($p) => in_array($filtre, $p['comp']))); ?>
    <p><strong>C<?= $filtre ?> <?= htmlspecialchars($competences[$filtre]) ?></strong> : <?= $n ?> réalisation<?= $n > 1 ? 's' : '' ?>.<?php
      $annexes = $preuves_annexes[$filtre] ?? [];
      if ($annexes): ?> <?= count($annexes) > 1 ? 'Autres preuves' : 'Autre preuve' ?> : <?= implode(', ', array_map(fn($a) => '<a href="' . $a[1] . '">' . htmlspecialchars($a[0]) . '</a>', $annexes)) ?>.<?php endif; ?></p>
  <?php else: ?><p><?= count($projets) ?> réalisations.</p><?php endif; ?>
  </div>
<?php foreach (['stage' => ['Stage chez JETECH', 'Mai à juillet 2026, cybersécurité et intégration IA', 'Six semaines au service d’un client, Miwada&nbsp;: sécuriser son serveur et automatiser des tâches avec l’IA. Les missions étaient suivies sur un <a href="parcours.php#projet">tableau Kanban Notion</a>.'],
                'formation' => ['En formation', 'TP et projets de 2e année, septembre à novembre 2026', '']] as $cadre => [$titre, $sous, $intro]):
  $ids = array_keys(array_filter($projets, fn($p) => $p['cadre'] === $cadre));
  $visibles = array_filter($ids, fn($id) => !$filtre || in_array($filtre, $projets[$id]['comp'])); ?>
  <section class="groupe-projets" aria-labelledby="titre-<?= $cadre ?>"<?= $visibles ? '' : ' hidden' ?>>
    <h2 id="titre-<?= $cadre ?>"><?= $titre ?> <small><?= $sous ?></small></h2>
    <?php if ($intro): ?><p class="intro"><?= $intro ?></p><?php endif; ?>
    <ul class="cartes" role="list">
    <?php foreach ($ids as $id): $p = $projets[$id]; ?>
      <li class="carte" data-comp="<?= implode(' ', $p['comp']) ?>"<?= in_array($id, $visibles) ? '' : ' hidden' ?>>
        <span class="gaine" aria-hidden="true"><?php foreach ($p['comp'] as $c): ?><i class="c-<?= $couleur_comp[$c] ?>"></i><?php endforeach; ?></span>
        <?= balise_img(chemin_image($id, $p['images'][0][0]), '', 'loading="lazy" decoding="async"') ?>
        <div class="carte-texte">
          <h3><a href="projet.php?id=<?= $id ?>"><?= htmlspecialchars($p['titre']) ?></a></h3>
          <p><?= texte($p['court']) ?></p>
          <p class="tags"><?php foreach ($p['comp'] as $c): ?><span class="tag t-<?= $couleur_comp[$c] ?>" title="<?= htmlspecialchars($competences[$c]) ?>">C<?= $c ?></span><?php endforeach; ?></p>
        </div>
      </li>
    <?php endforeach; ?>
    </ul>
  </section>
<?php endforeach; ?>
</div>

<?php require __DIR__ . '/includes/footer.php'; ?>
