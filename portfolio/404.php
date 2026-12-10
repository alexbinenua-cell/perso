<?php
http_response_code(404);
$page = 'erreur'; $titre_page = 'Page introuvable';
require __DIR__ . '/includes/header.php';
?>

<article class="wrap page-std erreur">
  <p class="code-erreur" aria-hidden="true"><span class="prise"><span class="voyant"></span></span> 404</p>
  <h1>Cette page n’existe pas</h1>
  <p>L’adresse est peut-être mal saisie, ou la page a été déplacée. Les réalisations et le tableau des compétences sont toujours accessibles.</p>
  <p class="actions"><a class="btn" href="index.php#realisations">Voir les réalisations</a> <a class="btn secondaire" href="synthese.php">Tableau des compétences</a></p>
</article>

<?php require __DIR__ . '/includes/footer.php'; ?>
