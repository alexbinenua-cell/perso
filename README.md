# Portfolio BTS SIO option SISR — Alex Binenua

Deux sites que je conçois, héberge et maintiens seul, avec leurs outils d'exploitation (sauvegarde, déploiement, contrôles automatiques).

| Projet | Ce que c'est | En ligne |
|---|---|---|
| [`portfolio/`](portfolio/) | Mon portfolio BTS SIO : parcours, projets, tableau de synthèse (PHP) | https://portfolio-alexbinenua.rf.gd/ |
| [`salle/`](salle/) | Carnet d'entraînement partagé par trois utilisateurs, avec code personnel (JavaScript + API PHP/JSON) | https://theboy.fast-page.org/ |
| [`outils/`](outils/) | Sauvegarde automatique de la base de `salle` (PowerShell, tâche planifiée Windows) | – |

Hébergement : InfinityFree (Apache + PHP), mise en ligne par FTP sur TLS. Procédure : [docs/deploiement.md](docs/deploiement.md).

## Compétences SISR démontrées

| Compétence | Preuve dans ce dépôt |
|---|---|
| Mettre à disposition des utilisateurs un service informatique | deux sites en production, procédure de mise en ligne et de retour arrière : [docs/deploiement.md](docs/deploiement.md) |
| Garantir la disponibilité et l'intégrité des données | sauvegarde quotidienne côté serveur (60 jours) et écriture atomique dans [`salle/api.php`](salle/api.php) ; copie hebdomadaire par FTP sur TLS, vérifiée avant remplacement, dans [`outils/sauvegarde-salle.ps1`](outils/sauvegarde-salle.ps1) |
| Sécuriser les accès | codes personnels hachés (bcrypt), blocage de 15 min après 10 codes faux : [`salle/api.php`](salle/api.php) ; mot de passe FTP chiffré par Windows (DPAPI), jamais dans le code |
| Durcir un serveur web | en-têtes de sécurité et CSP avec empreinte SHA-256 : [`portfolio/.htaccess`](portfolio/.htaccess) ; accès web interdit aux données : [`salle/data/.htaccess`](salle/data/.htaccess) |
| Protéger les données à caractère personnel | photos des membres et données hors du dépôt public (droit à l'image, RGPD) : voir *Ce qui n'est pas dans ce repo* |
| Gérer le patrimoine et les changements | git, messages de commit vérifiés par un hook ([CONTRIBUTING.md](CONTRIBUTING.md)), CI : détection de secrets et contrôle de syntaxe ([.github/workflows/ci.yml](.github/workflows/ci.yml)) |

## salle

Une seule page (`index.html`) qui parle à `api.php`. Chaque membre se connecte avec son code perso.

| Fichier | Rôle |
|---|---|
| `index.html` | toute l'interface : séance, progression, records, classement, historique |
| `api.php` | lecture et écriture des séances, journal, sauvegardes quotidiennes, blocage après 10 codes faux |
| `img/*.svg` | illustrations par type d'exercice et avatar par défaut |
| `codes.example.json` | modèle de `data/codes.json` |

Base de données (fichiers JSON, sur le serveur) :

```
data/
  membres.json        la liste des membres et leurs maxis
  codes.json          les codes perso, hachés
  journal.json        chaque ajout, modification ou suppression (1000 derniers)
  seances/<id>.json   les séances de chaque personne
  sauvegardes/        une copie complète par jour, 60 jours gardés
```

Installation : copier le dossier `salle/` sur un serveur Apache + PHP 8, copier `codes.example.json` en `data/codes.json` et le remplir (ex. `{"alex":"1234"}`) ; les codes sont hachés au premier appel.

## Sauvegarde automatique de la base

`outils/sauvegarde-salle.ps1` copie `data/` du serveur vers le PC par FTP sur TLS.

- **Quand :** chaque dimanche, par une tâche planifiée Windows ; si le PC est éteint, dès qu'il est allumé.
- **Si la copie rate :** la copie locale n'est pas touchée, et l'erreur est notée dans le journal.
- **Première fois :** lancer le script avec `-Setup` : il demande l'identifiant (ou le lit dans `.env`) et le mot de passe, puis les chiffre pour le compte Windows.

## Ce qui n'est pas dans ce repo

| Quoi | Pourquoi | Comment le fournir |
|---|---|---|
| `salle/data/` | séances et codes hachés | copier `salle/codes.example.json` en `salle/data/codes.json` |
| `salle/pp/`, `salle/ex/` | photos de profil et d'exercices (droit à l'image, droits d'auteur) | à fournir soi-même : voir [salle/pp/README.md](salle/pp/README.md) et [salle/ex/README.md](salle/ex/README.md) |
| `salle/cover.jpg`, `salle/apple-touch-icon.png`, `salle/favicon-32.png`, `salle/img/*.jpg` | photos personnelles | facultatif : sans elles, la couverture est masquée et le navigateur garde son icône |
| `salle/tests/`, `.env`, `LOCAL.md` | tests et réglages de mon poste | `.env` : partir de [.env.example](.env.example) |

## Licence

Mon code : licence MIT, voir [LICENSE](LICENSE). Polices du portfolio : SIL Open Font License, voir [portfolio/assets/fonts/OFL.txt](portfolio/assets/fonts/OFL.txt).
