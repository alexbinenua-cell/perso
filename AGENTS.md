# AGENTS.md — perso

Règles pour les assistants IA (Codex, Claude, etc.) qui travaillent sur ce dépôt.

## Documentation

Commencer par le [README principal](README.md), puis seulement la doc du module concerné.

| Zone | Documentation |
| --- | --- |
| salle | [salle/README.md](salle/README.md) |
| portfolio | [portfolio/README.md](portfolio/README.md) |
| Sauvegarde | [outils/README.md](outils/README.md) |
| Déploiement | [docs/deploiement.md](docs/deploiement.md) |

## README : vitrine du dépôt

Les README s'adressent à quelqu'un qui découvre le projet : à quoi sert le module, comment l'installer, le lancer et le configurer.

- Court et stable : une section par sujet, des tableaux plutôt que des paragraphes.
- Jamais : historique des correctifs, chemins de ce poste, mots de passe, IP internes.
- Le détail technique va dans le code, ses commentaires et le message de commit.

## Périmètre de travail

- Travailler sur `main` sauf demande contraire.
- Ne pas lancer de serveur ni de déploiement sans demande explicite.

## Conventions à préserver

- salle : page `index.html` + script `app.js` (JS vanilla, jamais de script écrit dans la page : la CSP l'interdit), PHP sans framework, données en JSON (pas de SQL).
- salle : garder le code perso par membre (envoyé une fois dans `X-Pin`, échangé contre un jeton `X-Token` de 90 jours ; hachage bcrypt), le blocage après 10 codes faux et l'écriture atomique.
- Les dossiers de travail sont `E:\wamp64\www\salle` et `E:\wamp64\www\portfolio` : ce dépôt en est une copie.
- Ne jamais committer de `.env` ni de secrets.
- Commits : voir [CONTRIBUTING.md](CONTRIBUTING.md).

## Changements qui traversent plusieurs modules

- `outils/sauvegarde-salle.ps1` dépend de la structure de `salle/data/` : la changer = adapter le script.
- `salle/index.html`, `salle/app.js` et `salle/api.php` vont ensemble : un changement d'API touche les deux.

## Vérification

| Modification | Contrôle |
| --- | --- |
| PHP | `php -l fichier.php` |
| salle (API) | `php salle/tests/api_test.php` depuis `E:\wamp64\www` → 0 échec |
| PowerShell | lancer le script sur un dossier de test avant le vrai |
