# Photos de profil (`salle/pp/`)

Ce dossier n'est pas dans git : chacun y met les photos de son équipe. Seul ce README est suivi.

## Ajouter une photo

- Une photo par membre, nommée `<prenom>.jpg` en minuscules.
- Le prénom doit être exactement l'identifiant du membre dans `data/codes.json` (ex. `alex` donne `pp/alex.jpg`).
- Il doit aussi figurer dans la table `const PP` de `index.html`.
- Format conseillé : carrée, JPG, moins de 200 Ko.
- Photo absente : le site affiche un avatar générique (`img/avatar.svg`).

## Ne jamais committer ces photos

Ce dépôt est public. Publier la photo de quelqu'un sans son accord porte atteinte à son **droit à l'image** (et au RGPD).
Les photos restent sur le disque et sur le serveur, jamais dans git : le `.gitignore` les bloque, ne pas le contourner (`git add -f`).
