# AGENTS.md — perso

Règles pour les assistants IA (Codex, Claude, etc.) qui travaillent sur ce dépôt.

## Documentation

Commencer par le [README principal](README.md), puis seulement la doc du module concerné.

| Zone | Documentation |
| --- | --- |
| Application | [src/README.md](src/README.md) |
| Backend | [api/README.md](api/README.md) |
| Déploiement | [docs/deploiement.md](docs/deploiement.md) |

## Périmètre de travail

- Travailler sur `main` sauf demande contraire.
- Ne pas lancer de serveur ni de déploiement sans demande explicite.

## Conventions à préserver

- Langage / framework, style de nommage, structure des dossiers.
- Requêtes SQL paramétrées, contrôles d'accès conservés.
- Ne jamais committer de `.env` ni de secrets.
- Commits : voir [CONTRIBUTING.md](CONTRIBUTING.md).

## Changements qui traversent plusieurs modules

- Lister ici les dépendances entre dossiers (ex. une table SQL utilisée par `api/` et `scripts/`).

## Vérification

| Modification | Contrôle |
| --- | --- |
| PHP | `php -l fichier.php` |
| Python | `python -m py_compile fichier.py` |
| Shell | `shellcheck script.sh` |
| Docker | `docker compose config` |
