# portfolio

Portfolio BTS SIO en PHP, sans base de données. En ligne : https://portfolio-alexbinenua.rf.gd/

## Carte rapide

| Fichier | Rôle |
|---|---|
| `index.php`, `projet.php`, `synthese.php`, `parcours.php`, `mentions.php`, `404.php` | les pages |
| `includes/data.php` | tout le texte des réalisations |
| `includes/header.php`, `includes/footer.php` | gabarits communs (`includes/` est bloqué en accès direct par `.htaccess`) |
| `assets/style.css` | styles : thèmes sombre et clair, impression |
| `assets/site.js` | thème, filtre par compétence, visionneuse des captures |
| `assets/fonts/` | polices sous licence OFL (voir `OFL.txt`) |
| `img/<projet>/` | captures réduites, sans clé ni mot de passe ; leurs dimensions sont lues automatiquement |
| `.htaccess` | HTTPS forcé, page 404, en-têtes de sécurité (CSP, HSTS…) |

Dans `includes/data.php`, un texte entouré d'accents graves (`` `commande` ``) s'affiche en police de code.

**CSP :** le script de choix du thème dans `includes/header.php` est autorisé par son empreinte SHA-256 dans la CSP du `.htaccess`. Toute modification de ce script impose de recalculer l'empreinte, sinon le navigateur le bloque en ligne.

## Setup minimal

1. Copier le dossier dans un serveur Apache + PHP (en local : WAMP, puis http://localhost/portfolio/).
2. Modifier les textes dans `includes/data.php`.

## Lire ensuite

- Mise en ligne : [docs/deploiement.md (dépôt perso)](https://github.com/alexbinenua-cell/perso/blob/main/docs/deploiement.md)
- Vérifier les en-têtes une fois en ligne : `curl -sI https://portfolio-alexbinenua.rf.gd/`
