<?php $page = 'mentions'; $titre_page = 'Mentions légales'; $description = 'Éditeur, hébergement, données personnelles et origine des contenus du portfolio.'; require __DIR__ . '/includes/header.php'; ?>

<article class="wrap page-std">
  <h1>Mentions légales</h1>

  <h2>Éditeur du site</h2>
  <p><?= htmlspecialchars($profil['nom']) ?>, étudiant en BTS SIO option SISR au <?= htmlspecialchars($profil['ecole']) ?>.<br>
  Contact : <a href="mailto:<?= htmlspecialchars($profil['email']) ?>"><?= htmlspecialchars($profil['email']) ?></a><br>
  Ce site est un portfolio personnel, réalisé dans le cadre de l’épreuve E5 du BTS SIO. Il n’a pas de but commercial.</p>

  <h2>Hébergement</h2>
  <p>Le site est hébergé gratuitement par InfinityFree (<a href="https://www.infinityfree.com">infinityfree.com</a>), sur l’infrastructure de son partenaire iFastNet.</p>

  <h2>Données personnelles et cookies</h2>
  <p>Le site ne contient aucun formulaire, ne collecte aucune donnée personnelle et ne dépose aucun cookie de suivi ou de mesure d’audience. Les seules données personnelles affichées sont mes nom, école et adresse de contact.</p>
  <p>Si vous changez de thème (clair ou sombre), ce choix est enregistré uniquement dans votre navigateur (stockage local). Il n’est jamais envoyé au serveur.</p>

  <h2>Contenus et captures d’écran</h2>
  <p>Les textes sont rédigés par l’éditeur. Les captures d’écran proviennent de mes travaux en stage et en formation. Les mots de passe, clés d’API, jetons et adresses IP publiques ont été retirés ou masqués. Les informations sur l’entreprise d’accueil et son client restent générales, conformément au devoir de réserve de la convention de stage.</p>
  <p>Le schéma d’architecture du laboratoire Stormshield est un document pédagogique fourni par M.&nbsp;Scontrino. Les noms de logiciels et de marques cités appartiennent à leurs propriétaires.</p>
</article>

<?php require __DIR__ . '/includes/footer.php'; ?>
