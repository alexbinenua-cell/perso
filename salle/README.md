# salle

Carnet d'entraînement partagé par une petite équipe : chaque membre se connecte avec son code personnel, saisit ses séances et voit la progression de tous. En ligne : https://theboy.fast-page.org/

## Carte rapide

| Fichier | Rôle |
|---|---|
| `index.html` | toute l'interface (JavaScript sans framework) : séance, progression, records, classement, historique |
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
  journal.json        chaque ajout, modification ou suppression (1000 derniers)
  appareils.json      empreintes des appareils autorisés et demandes en attente, par membre
  seances/<id>.json   les séances de chaque personne
  sauvegardes/        une copie complète par jour, 60 jours gardés
```

Sécurité :

- codes hachés au premier appel, 10 codes faux depuis une même adresse IP = blocage 15 min, écriture des fichiers atomique ;
- **appareils autorisés** : chaque navigateur crée un identifiant secret aléatoire (un navigateur ne donne pas l'adresse MAC) ; le serveur n'en garde que l'empreinte dans `data/appareils.json`. Le premier appareil d'un membre est enregistré ; un nouvel appareil est refusé, même avec le bon code, jusqu'à ce que le membre l'autorise depuis un appareil connu (bandeau « Autoriser / Refuser ») ;
- **ajout de membres** réservé aux fondateurs (`FONDATEURS` dans `api.php`).

Appareil perdu ou changé sans ancien appareil : supprimer l'entrée du membre dans `data/appareils.json` (File Manager) ; son prochain appareil sera enregistré.

## Setup minimal

1. Copier le dossier `salle/` sur un serveur Apache + PHP 8.
2. Copier `codes.example.json` en `data/codes.json` et le remplir, ex. `{"membre1":"<code à 4 chiffres>"}`.
3. Ouvrir la page et se connecter avec ce code : il est haché automatiquement.
4. Facultatif : ajouter les photos dans `pp/` et `ex/`. Sans elles, le site affiche un avatar générique et des illustrations.

## Lire ensuite

- Mise en ligne et retour arrière : [../docs/deploiement.md](../docs/deploiement.md)
- Copie hebdomadaire des données sur un PC : [../outils/README.md](../outils/README.md)
