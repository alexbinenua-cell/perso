<?php require_once __DIR__ . '/data.php';
$page = $page ?? '';
$titre_page = $titre_page ?? 'Portfolio';
$description = $description ?? 'Portfolio BTS SIO SISR de ' . $profil['nom'] . ' : réalisations en stage et en formation, reliées aux six compétences du bloc 1.';
$schema = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https' ? 'https' : 'http';
$chemin_base = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'])), '/') . '/';
$base_url = $schema . '://' . ($_SERVER['HTTP_HOST'] ?? 'localhost') . $chemin_base;
$url_page = $schema . '://' . ($_SERVER['HTTP_HOST'] ?? 'localhost') . ($_SERVER['REQUEST_URI'] ?? '/');
function lien_nav($href, $texte, $actif) {
    return '<a href="' . $href . '"' . ($actif ? ' aria-current="' . (str_contains($href, '#') ? 'true' : 'page') . '"' : '') . '>' . $texte . '</a>';
}
?><!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php if ($page === 'erreur'): // la page 404 peut s'afficher à n'importe quelle profondeur d'URL ?><base href="<?= htmlspecialchars($chemin_base) ?>"><meta name="robots" content="noindex"><?php endif; ?>
<title><?= htmlspecialchars($titre_page) ?> – <?= htmlspecialchars($profil['nom']) ?></title>
<meta name="description" content="<?= htmlspecialchars($description) ?>">
<meta name="color-scheme" content="dark light">
<meta name="theme-color" content="#13171d" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="#f3f5f8" media="(prefers-color-scheme: light)">
<script>(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.dataset.theme=t;document.documentElement.classList.add('js')})();</script>
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/bricolage.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/instrument-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/style.css?v=<?= @filemtime(RACINE . '/assets/style.css') ?>">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="Portfolio de <?= htmlspecialchars($profil['nom']) ?>">
<meta property="og:title" content="<?= htmlspecialchars($titre_page) ?> – <?= htmlspecialchars($profil['nom']) ?>">
<meta property="og:description" content="<?= htmlspecialchars($description) ?>">
<meta property="og:url" content="<?= htmlspecialchars($url_page) ?>">
<meta property="og:image" content="<?= htmlspecialchars($base_url) ?>assets/apercu.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
</head>
<body>
<a class="evitement" href="<?= $page === 'erreur' ? htmlspecialchars($_SERVER['REQUEST_URI'] ?? '') : '' ?>#contenu">Aller au contenu</a>
<header class="site">
  <div class="wrap nav">
    <a class="logo" href="index.php"><span class="avatar" aria-hidden="true">AB</span><span class="logo-nom"><?= htmlspecialchars($profil['nom']) ?></span></a>
    <nav aria-label="Navigation principale">
      <?= lien_nav('index.php', 'Accueil', $page === 'accueil') ?>
      <?= lien_nav('index.php#realisations', 'Réalisations', $page === 'projet') ?>
      <?= lien_nav('synthese.php', 'Synthèse', $page === 'synthese') ?>
      <?= lien_nav('parcours.php', 'Parcours<span class="nav-long"> &amp; veille</span>', $page === 'parcours') ?>
    </nav>
    <button class="theme" type="button" aria-label="Passer au thème clair" hidden>
      <svg class="soleil" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></g></svg>
      <svg class="lune" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M20.2 14.6A8.5 8.5 0 0 1 9.4 3.8a8.5 8.5 0 1 0 10.8 10.8Z"/></svg>
    </button>
  </div>
</header>
<main id="contenu" tabindex="-1">
