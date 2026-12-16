# Déploiement

## Cible

Hébergement gratuit InfinityFree (Apache + PHP), compte `<FTP_USER>`.
Pas de Docker ni d'accès SSH : on envoie les fichiers à la main.

| Site | Dossier sur le serveur | URL |
| --- | --- | --- |
| `salle/` | `/theboy.fast-page.org/htdocs/` | https://theboy.fast-page.org/ |
| `portfolio/` | `/portfolio-alexbinenua.rf.gd/htdocs/` | https://portfolio-alexbinenua.rf.gd/ |

## Étapes

1. Modifier et tester en local (WAMP), dans le dossier de travail du site.
2. Vérifier :
   - PHP : `php -l fichier.php`
   - salle : `php salle/tests/api_test.php` depuis le dossier qui contient `salle/` (doit afficher 10 ok ; les tests ne sont pas dans git)
3. Recopier les fichiers modifiés dans ce dépôt, puis commit + push.
4. Envoyer **seulement les fichiers modifiés** par le File Manager InfinityFree
   (tableau de bord → *File Manager*) ou par FTP (`ftpupload.net`, TLS).

**Ne jamais envoyer** : `data/`, `tests/`, `graphify-out/`, `.git`, ni un `.env`.

Portfolio : le script de thème de `includes/header.php` est autorisé par son empreinte
SHA-256 dans la CSP du `.htaccess`. Le modifier = recalculer l'empreinte
(voir [portfolio/README.md](../portfolio/README.md)).

## Vérifier

- Ouvrir le site avec `?v=<nombre>` à la fin de l'URL pour contourner le cache.
- salle : se connecter avec un code, ajouter puis supprimer une série de test.
- `curl -I https://theboy.fast-page.org/` doit répondre `200`.

## Revenir en arrière

```bash
git log --oneline -- salle/index.html     # trouver la bonne version
git show <commit>:salle/index.html > index.html
```

Puis renvoyer ce fichier sur le serveur. Pour les données de salle :
`api.php` garde une sauvegarde par jour (60 jours) dans `data/sauvegardes/`, et une
copie hebdomadaire est faite sur le PC (`outils/sauvegarde-salle.ps1`).
