<?php $page = 'parcours'; $titre_page = 'Parcours et veille';
$description = 'Formation, expériences, gestion de projet en stage, veille technologique et certifications.';
require __DIR__ . '/includes/header.php';
?>

<article class="wrap page-std">
  <h1>Parcours et développement professionnel</h1>

  <div class="deux-col">
    <section aria-labelledby="t-formation">
      <h2 id="t-formation">Formation</h2>
      <ul class="timeline">
        <li><strong>2025 – 2027</strong> BTS SIO option SISR, <?= htmlspecialchars($profil['ecole']) ?></li>
        <li><strong>2025</strong> Bac Pro Systèmes Numériques</li>
      </ul>
    </section>
    <section aria-labelledby="t-experiences">
      <h2 id="t-experiences">Expériences</h2>
      <ul class="timeline">
        <li><strong>Janv. – févr. 2027</strong> Stage Erasmus+ à venir, service informatique du Lycée International Français de Vilnius (Lituanie) : déploiement de postes, infrastructure, SIEM Wazuh.</li>
        <li><strong>26/05 – 03/07/2026</strong> Stage cybersécurité et intégration IA, JETECH (6&nbsp;semaines), tuteur M.&nbsp;Jarib Soude, professeur référent M.&nbsp;Euphraim Fangnon. Objectifs fixés par la convention : appliquer une démarche de durcissement sur un serveur qui héberge un LLM, réduire sa surface d’attaque selon un référentiel de sécurité et contribuer à la mise en place d’un cluster d’agents IA (<a href="index.php#realisations">voir les réalisations</a>).</li>
        <li><strong>2024 – 2025</strong> Stages maintenance bâtiment et multi-technique, Clinea.</li>
      </ul>
    </section>
  </div>

  <h2 id="projet">Gestion de projet en stage (Kanban sur Notion)</h2>
  <p>Pendant le stage, mon professeur référent, M.&nbsp;Fangnon, suivait mes missions sur un tableau Notion «&nbsp;Suivi&nbsp;». Chaque tâche avançait de colonne en colonne jusqu’à sa validation.</p>
  <ol class="flux">
    <li><strong>Backlog</strong><span>Missions à venir</span></li>
    <li><strong>Cette semaine</strong><span>Sprint backlog</span></li>
    <li><strong>Aujourd’hui</strong><span>Tâche en cours</span></li>
    <li><strong>En revue</strong><span>Rendue, commentée par M.&nbsp;Fangnon</span></li>
    <li><strong>Terminé</strong><span>Validée</span></li>
  </ol>
  <figure class="capture-large"><?= capture('img/kanban/kanban-complet.jpg', 'Tableau Kanban Notion du stage : colonnes Sprint backlog, En cours, En revue et Terminé') ?><figcaption>Le tableau Kanban du stage dans Notion</figcaption></figure>
  <div class="galerie deux">
    <figure><?= capture('img/kanban/notion-table.jpg', 'Vue Table des tâches du stage dans Notion') ?><figcaption>Vue Table : chaque tâche et son statut</figcaption></figure>
    <figure><?= capture('img/kanban/commentaires.jpg', 'Commentaires de M. Fangnon sur une tâche') ?><figcaption>Retours de M.&nbsp;Fangnon sur une tâche en revue</figcaption></figure>
  </div>
  <p class="note">Le projet WAF a aussi son <a href="projet.php?id=waf">diagramme de Gantt</a>.</p>

  <details class="toggle">
  <summary><h3>Les 19 tâches réalisées, dans l’ordre</h3></summary>
  <p class="intro">Date de dernière mise à jour de chaque carte dans Notion. Toutes sont au statut «&nbsp;Terminé&nbsp;».</p>
  <div class="table-scroll" role="region" aria-labelledby="titre-taches" tabindex="0">
  <table class="bd">
    <caption id="titre-taches" class="sr">Tâches du stage suivies sur le tableau Kanban</caption>
    <thead><tr><th scope="col">Date</th><th scope="col">Tâche</th><th scope="col">Réalisation liée</th></tr></thead>
    <tbody>
    <?php
    $taches = [
      ['27/05', 'Méthodologie de travail', ''],
      ['27/05', 'Étude comparative et choix du LLM local sur VPS (CPU)', 'vocal'],
      ['29/05', 'Étude de mise en place de l’agent vocal IA', 'vocal'],
      ['01/06', 'Étude comparative et choix d’un WAF', 'waf'],
      ['01/06', 'Étapes de mise en place du WAF choisi', 'waf'],
      ['02/06', 'Optimisation de l’agent vocal pour réduire le temps d’attente', 'vocal'],
      ['02/06', 'Solution pour éviter le coût des appels sortants sur l’agent vocal', 'vocal'],
      ['05/06', 'Étudier CrowdSec et évaluer la pertinence de le coupler avec BunkerWeb', 'waf'],
      ['05/06', 'Déploiement du WAF BunkerWeb avec ou sans CrowdSec', 'waf'],
      ['05/06', 'Série de tests pour évaluer la vitesse du LLM local sur le serveur', 'vocal'],
      ['05/06', 'Solutions pour augmenter la vitesse de réponse du LLM local', 'vocal'],
      ['08/06', 'Mise en place de Portainer', ''],
      ['09/06', 'Architecture réseau sécurisée pour du pentesting en ligne dans un centre de formation', ''],
      ['10/06', 'Étude d’une plateforme anti-phishing avec quarantaine', ''],
      ['11/06', 'Étapes de l’agent de création de posts pour les réseaux sociaux', ''],
      ['12/06', 'Envoi des scripts des différents projets sur le dépôt', 'github'],
      ['19/06', 'Études comparatives des solutions IA de génération vidéo', ''],
      ['24/06', 'Lien du dépôt GitHub', 'github'],
      ['26/06', 'Préparation des scripts pour la mise en production', 'github'],
    ];
    foreach ($taches as $t): ?>
      <tr><td class="date"><?= $t[0] ?>/2026</td><td><?= htmlspecialchars($t[1]) ?></td>
      <td><?php if ($t[2]): ?><a class="lien-page" href="projet.php?id=<?= $t[2] ?>"><?= htmlspecialchars($projets[$t[2]]['titre']) ?></a><?php endif; ?></td></tr>
    <?php endforeach; ?>
    </tbody>
  </table>
  </div>
  </details>

  <h2 id="veille">Veille technologique</h2>
  <p>Je fais une veille en cybersécurité avec des sources officielles et des flux RSS&nbsp;:</p>
  <ul>
    <li><a href="https://www.cert.ssi.gouv.fr/">CERT-FR</a> : alertes et avis de sécurité.</li>
    <li><a href="https://www.cisa.gov/news-events/cybersecurity-advisories">CISA</a> : vulnérabilités exploitées et bulletins.</li>
    <li><a href="https://www.cybermalveillance.gouv.fr/">Cybermalveillance.gouv.fr</a> : fiches réflexes pour les entreprises et les collectivités.</li>
    <li>Flux RSS regroupés dans Feedly pour suivre l’actualité chaque semaine.</li>
  </ul>
  <h3>Exemple : rançongiciel et extorsion en France (novembre 2026)</h3>
  <p>Veille menée à trois en formation : un membre suit les failles, un autre les retours du terrain. Mon rôle était la remédiation.</p>
  <ul>
    <li><strong>Source</strong> : la <a href="https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/rancongiciels-ransomwares">fiche réflexe rançongiciel</a> de Cybermalveillance.gouv.fr.</li>
    <li><strong>À retenir</strong> : les attaquants cherchent souvent à détruire les sauvegardes avant qu’on puisse restaurer.</li>
    <li><strong>Ce que je recommande</strong> : garder une copie des sauvegardes déconnectée du réseau, tester la restauration d’une machine importante et imposer la double authentification sur les accès à distance.</li>
  </ul>
  <p>Exemples d’usage en stage : comparaison de fournisseurs d’IA vidéo, étude de CrowdSec avant de l’intégrer, benchmark de modèles de langage locaux.</p>

  <h2>Certifications</h2>
  <ul>
    <li>Cours Cisco Networking Academy : Introduction à la cybersécurité (en cours)</li>
    <li>MOOC SecNumacadémie de l’ANSSI (en cours)</li>
  </ul>

  <h2>Compétences techniques</h2>
  <p class="tags" translate="no">
    <?php foreach (['Debian / Ubuntu', 'Windows Server, Active Directory', 'Proxmox', 'Docker', 'Cisco', 'Stormshield SNS', 'Wazuh', 'BunkerWeb, CrowdSec', 'Kali Linux, Wireshark', 'n8n, Ollama', 'PHP, MariaDB', 'Python, Bash'] as $t): ?>
      <span class="tag t-gray"><?= $t ?></span>
    <?php endforeach; ?>
  </p>
</article>

<?php require __DIR__ . '/includes/footer.php'; ?>
