# Contribuer

## Messages de commit

Format (Conventional Commits, rédigé en français) :

```text
type(module): action à l'infinitif, sans point final
```

| Type | Quand l'utiliser | Exemple |
| --- | --- | --- |
| `feat` | Nouvelle fonctionnalité | `feat(portfolio): ajouter la page projets` |
| `fix` | Correction de bug | `fix(api): ne plus perdre la session après 30 min` |
| `docs` | Documentation seule | `docs(readme): décrire l'installation Docker` |
| `chore` | Version, maintenance | `chore(app): publier la version 1.2.0` |
| `build` | Build, dépendances, CI | `build(docker): passer à Debian 13` |
| `refactor` | Réorganisation sans changement visible | `refactor(scan): extraire la détection d'hôtes` |
| `test` | Tests | `test(api): vérifier le login refusé` |
| `style` | Mise en forme du code | `style: indenter en 4 espaces` |
| `ci` | Workflows GitHub Actions | `ci: lancer le lint sur les PR` |
| `sec` | Durcissement sécurité | `sec(glpi): restreindre l'accès à /install` |

Règles :

- Le `module` = le dossier ou la brique touchée (`portfolio`, `salle`, `api`, `wazuh`…). Facultatif si le commit touche tout.
- Décrire **l'effet** pour l'utilisateur, pas la technique : « ne plus perdre les sources sur une connexion lente » plutôt que « fix timeout ».
- Un commit = un changement logique. Le détail technique va dans le corps du message.

## Branches

- Projet solo : travailler sur `main`.
- Projet de groupe : une branche par fonctionnalité (`feat/nom`, `fix/nom`), puis Pull Request vers `main`.

## Versions

Tag par version publiée : `v1.2.0` (et `chore(module): publier la version 1.2.0`).

## Secrets

Jamais de `.env`, mot de passe, clé SSH, token ou export de base dans git. Documenter chaque variable dans `.env.example`.
