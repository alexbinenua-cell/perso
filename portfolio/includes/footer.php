</main>
<footer class="site">
  <div class="wrap">
    <p><?= htmlspecialchars($profil['nom']) ?>, étudiant en BTS SIO option SISR au <?= htmlspecialchars($profil['ecole']) ?>.</p>
    <p class="liens">
      <a href="mailto:<?= htmlspecialchars($profil['email']) ?>"><?= htmlspecialchars($profil['email']) ?></a>
      <?php if ($profil['linkedin']): ?><a href="<?= htmlspecialchars($profil['linkedin']) ?>" rel="me">LinkedIn</a><?php endif; ?>
      <?php if ($profil['github']): ?><a href="<?= htmlspecialchars($profil['github']) ?>" rel="me">GitHub</a><?php endif; ?>
      <a href="mentions.php">Mentions légales</a>
    </p>
  </div>
</footer>
<dialog class="visionneuse" aria-label="Capture agrandie">
  <div class="v-barre">
    <p class="v-compteur" aria-live="polite"></p>
    <a class="v-ouvrir" target="_blank">Ouvrir l’image</a>
    <button type="button" class="v-fermer" aria-label="Fermer">
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    </button>
  </div>
  <figure>
    <img alt="">
    <figcaption></figcaption>
  </figure>
  <button type="button" class="v-prec" aria-label="Capture précédente">
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
  </button>
  <button type="button" class="v-suiv" aria-label="Capture suivante">
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
  </button>
</dialog>
<script src="assets/site.js?v=<?= @filemtime(RACINE . '/assets/site.js') ?>" defer></script>
</body>
</html>
