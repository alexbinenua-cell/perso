# AGENTS.md — perso

Règles pour les assistants IA (Codex, Claude, etc.) qui travaillent sur ce dépôt.

## Documentation

Commencer par le [README principal](README.md), puis seulement la doc du module concerné.

| Zone | Documentation |
| --- | --- |
| salle | [README.md#salle](README.md#salle) |
| portfolio | [portfolio/LISEZMOI.txt](portfolio/LISEZMOI.txt) |
| Sauvegarde | [README.md#sauvegarde-automatique-de-la-base](README.md#sauvegarde-automatique-de-la-base) |
| Déploiement | [docs/deploiement.md](docs/deploiement.md) |

## Périmètre de travail

- Travailler sur `main` sauf demande contraire.
- Ne pas lancer de serveur ni de déploiement sans demande explicite.

## Conventions à préserver

- salle : JS vanilla dans un seul `index.html`, PHP sans framework, données en JSON (pas de SQL).
- salle : garder le code perso par membre (en-tête `X-Pin`, hachage bcrypt), le blocage après 10 codes faux et l'écriture atomique.
- Les dossiers de travail sont `E:\wamp64\www\salle` et `E:\wamp64\www\portfolio` : ce dépôt en est une copie.
- Ne jamais committer de `.env` ni de secrets.
- Commits : voir [CONTRIBUTING.md](CONTRIBUTING.md).

## Changements qui traversent plusieurs modules

- `outils/sauvegarde-salle.ps1` dépend de la structure de `salle/data/` : la changer = adapter le script.
- `salle/index.html` et `salle/api.php` vont ensemble : un changement d'API touche les deux.

## Vérification

| Modification | Contrôle |
| --- | --- |
| PHP | `php -l fichier.php` |
| salle (API) | `php salle/tests/api_test.php` depuis `E:\wamp64\www` → 10 ok |
| PowerShell | lancer le script sur un dossier de test avant le vrai |
