# Déploiement

## Cible

Serveur, OS, ports exposés.

## Étapes

```bash
git pull
cp .env.example .env   # première fois seulement
docker compose up -d --build
```

## Vérifier

- URL à ouvrir, commande de santé (`docker compose ps`, `curl -I ...`).

## Revenir en arrière

```bash
git checkout vX.Y.Z
docker compose up -d --build
```
