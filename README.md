# perso

Mes sites perso, hébergés gratuitement sur InfinityFree (compte `<FTP_USER>`).

| Dossier du dépôt | Site | En ligne | Dossier sur le serveur |
|---|---|---|---|
| `portfolio/` | Portfolio BTS SIO (PHP) | https://portfolio-alexbinenua.rf.gd/ | `/portfolio-alexbinenua.rf.gd/htdocs/` (voir `portfolio/LISEZMOI.txt`) |
| `salle/` | Carnet de muscu « Entraînement des démons » | https://theboy.fast-page.org/ | `/theboy.fast-page.org/htdocs/` |
| `outils/` | Scripts pour mon PC (pas mis en ligne) | – | – |

## Où sont les choses

| Quoi | Chemin |
|---|---|
| Ce dépôt (GitHub) | https://github.com/alexbinenua-cell/perso |
| Copie locale du dépôt | `E:\wamp64\www\perso\` |
| Sites testés en local (WAMP) | `E:\wamp64\www\salle\` → http://localhost/salle/ · `E:\wamp64\www\portfolio\` → http://localhost/portfolio/ |
| Base de données de salle en local | `E:\wamp64\www\salle\data\` (copie de celle en ligne, voir *Sauvegarde*) |
| Copie précédente de la base | `E:\wamp64\www\salle\data.precedent\` |
| Journal des sauvegardes | `%APPDATA%\salle-sauvegarde\journal.log` |
| Mot de passe FTP chiffré | `%APPDATA%\salle-sauvegarde\ftp.xml` (chiffré par Windows, lisible seulement par mon compte) |
| Gestion de l'hébergement | https://dash.infinityfree.com/accounts/<FTP_USER> → *File Manager* ou *FTP Details* |
| FTP | hôte `ftpupload.net`, utilisateur `<FTP_USER>`, TLS |

Les dossiers de travail sont ceux de `E:\wamp64\www\salle` et `E:\wamp64\www\portfolio`. Ce dépôt en est une copie : après une modification, recopier le fichier ici, puis commit et push.

| Pour… | Voir |
|---|---|
| Mettre un site en ligne | [docs/deploiement.md](docs/deploiement.md) |
| Écrire un message de commit (`type(module): action`, vérifié par un hook) | [CONTRIBUTING.md](CONTRIBUTING.md) |
| Règles pour les assistants IA | [AGENTS.md](AGENTS.md) |

## salle

Une seule page (`index.html`) qui parle à `api.php`. Chaque membre se connecte avec son code perso.

| Fichier | Rôle |
|---|---|
| `index.html` | toute l'interface : séance, progression, records, classement, historique |
| `api.php` | lecture et écriture des séances, journal, sauvegardes quotidiennes, blocage après 10 codes faux |
| `tests/api_test.php` | test de l'API sur des données temporaires : `php tests/api_test.php` (ligne de commande uniquement) |
| `ex/`, `img/`, `pp/` | photos d'exercices, icônes, photos de profil |


Base de données, sur le serveur et en local :

```
data/
  membres.json        la liste des membres et leurs maxis
  codes.json          les codes perso, hachés
  journal.json        chaque ajout, modification ou suppression (1000 derniers)
  seances/<id>.json   les séances de chaque personne
  sauvegardes/        une copie complète par jour, 60 jours gardés
```

### Mettre en ligne

Envoyer seulement `index.html` et/ou `api.php` dans `/theboy.fast-page.org/htdocs/`, par le File Manager InfinityFree ou par FTP. **Ne jamais envoyer** `data/`, `tests/`, `graphify-out/`, ni `.git`. Après l'envoi, recharger la page : sinon le navigateur peut garder l'ancienne version en cache.

## Ce qui n'est pas dans ce repo

| Quoi | Pourquoi | Comment le fournir |
|---|---|---|
| `salle/data/` | séances et codes hachés | copier `salle/codes.example.json` en `salle/data/codes.json` |
| `salle/pp/`, `salle/ex/` | photos de profil et d'exercices (droit à l'image, droits d'auteur) | à fournir soi-même : voir [salle/pp/README.md](salle/pp/README.md) et [salle/ex/README.md](salle/ex/README.md) |
| `salle/tests/`, `salle/graphify-out/`, `.env` | tests et fichiers locaux | – |

## Sauvegarde automatique de la base

`outils/sauvegarde-salle.ps1` copie `data/` du serveur vers `E:\wamp64\www\salle\data\` par FTP, en TLS.

- **Quand :** chaque dimanche, par la tâche planifiée Windows « Sauvegarde salle ». Si le PC est éteint à 00h05, elle se lance dès qu'il est allumé.
- **Si la copie rate :** le `data/` local n'est pas touché, et l'erreur est notée dans le journal.
- **Première fois, ou après un changement de mot de passe :**
  ```
  powershell -ExecutionPolicy Bypass -File E:\wamp64\www\perso\outils\sauvegarde-salle.ps1 -Setup
  ```
  Le mot de passe est lu dans `C:\Users\alexb\.infinityfree-ftp.txt` (une seule ligne) s'il existe, sinon une fenêtre le demande. Il est ensuite chiffré dans `ftp.xml`, et le `.txt` peut être supprimé.
- **Lancer une copie tout de suite :** la même commande, sans `-Setup`.
- **Voir ou modifier la tâche :** Planificateur de tâches → « Sauvegarde salle ».
