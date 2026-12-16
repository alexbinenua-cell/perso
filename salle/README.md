# salle

Carnet d'entraînement partagé par une petite équipe : chaque membre se connecte avec son code personnel, saisit ses séances et voit la progression de tous. En ligne : https://theboy.fast-page.org/

## Carte rapide

| Fichier | Rôle |
|---|---|
| `index.html` | la page : séance, progression, records, classement, historique |
| `app.js` | tout le JavaScript de la page (sans framework), à part pour que la CSP refuse tout script écrit dans la page |
| `api.php` | API JSON : lecture et écriture des séances, journal, sauvegarde quotidienne, blocage après 10 codes faux |
| `img/*.svg` | illustrations par type d'exercice et avatar par défaut |
| `codes.example.json` | modèle de `data/codes.json` |
| `data/.htaccess` | interdit l'accès web au dossier des données |
| `pp/`, `ex/` | photos de profil et d'exercices, hors git : voir [pp/README.md](pp/README.md) et [ex/README.md](ex/README.md) |

Données (fichiers JSON sur le serveur, jamais dans git) :

```
data/
  membres.json        la liste des membres et leurs maxis
  codes.json          les codes perso, hachés (bcrypt)
  jetons.json         les jetons de connexion des appareils (empreintes, 90 jours)
  journal.json        chaque ajout, modification ou suppression (1000 derniers)
  seances/<id>.json   les séances de chaque personne
  sauvegardes/        une copie complète par jour, 60 jours gardés
```

Sécurité :

- le code n'est envoyé qu'à la connexion : l'appareil garde ensuite un jeton aléatoire (90 jours, bouton « Se déconnecter », annulé si le code change) ;
- en-têtes de sécurité et CSP stricte (`.htaccess`) ;
- codes hachés au premier appel, 10 codes faux depuis une même adresse IP = blocage 15 min, écriture des fichiers atomique ;
- sur un nouvel appareil, le code perso est demandé : il est retenu par cet appareil seulement ;
- **ajout de membres** réservé aux fondateurs (`FONDATEURS` dans `api.php`).

## Setup minimal

1. Copier le dossier `salle/` sur un serveur Apache + PHP 8.
2. Copier `codes.example.json` en `data/codes.json` et le remplir, ex. `{"membre1":"<code à 4 chiffres>"}`.
3. Ouvrir la page et se connecter avec ce code : il est haché automatiquement.
4. Facultatif : ajouter les photos dans `pp/` et `ex/`. Sans elles, le site affiche un avatar générique et des illustrations.

## Lire ensuite

- Mise en ligne et retour arrière : [docs/deploiement.md (dépôt perso)](https://github.com/alexbinenua-cell/perso/blob/main/docs/deploiement.md)
- Copie hebdomadaire des données sur un PC : [outils/README.md (dépôt perso)](https://github.com/alexbinenua-cell/perso/blob/main/outils/README.md)
