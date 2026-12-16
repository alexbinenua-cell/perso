# Photos d'exercices (`salle/ex/`)

Ce dossier n'est pas dans git : chacun y met ses propres images. Seul ce README est suivi.

## Nommage

`index.html` cherche l'image d'un exercice ici :

```
ex/<Nom>.jpg
```

`<Nom>` est la valeur associée à l'exercice dans la table `const IMG` de `index.html`.
Par exemple, `"Face pull": "Face_Pull"` donne `ex/Face_Pull.jpg`.

- Respecter les majuscules, les `_` et les `-` exactement : le serveur (Linux) fait la différence.
- Extension `.jpg` uniquement.
- Pour un nouvel exercice : ajouter sa ligne dans `IMG`, puis l'image ici.
- Image absente : le site affiche l'illustration du type d'exercice (`img/<type>.svg`), pas une image cassée.

La liste à jour des noms attendus est la table `const IMG` de `index.html`.

## Droits

Utiliser **ses propres photos** ou des images **libres de droits**, et noter la source ci-dessous.
Les images d'origine viennent de free-exercise-db (https://github.com/yuhonas/free-exercise-db, domaine public).

| Fichier | Source | Licence |
|---|---|---|
| | | |
