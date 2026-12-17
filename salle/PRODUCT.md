# Product

<!-- impeccable:product-schema 1 -->
<!-- Déduit du code, du README et de la demande d'Alex ; les points marqués (déduit) restent à confirmer. -->

## Platform

web

## Users

- **Principal : un membre de l'équipe pendant sa séance à Basic-Fit**, téléphone en main, entre deux séries (déduit : charges de la dernière fois préremplies, brouillon gardé sur l'appareil). Il note reps et charge, vite, parfois essoufflé ou d'une seule main.
- **Secondaire : le même membre après la séance**, sur téléphone ou ordinateur, pour voir sa progression, ses records et le classement.
- Trois membres aujourd'hui : Alex, Deyan et Sael. Un fondateur peut en ajouter.

## Product Purpose

Carnet de musculation partagé. Réussite : noter une séance complète sans quitter le rythme de l'entraînement, ne jamais perdre une série, et voir si on progresse.

## Positioning

Le carnet connaît le matériel de Basic-Fit (piles en livres, plaques ajoutées, disques par côté, haltères) et les habitudes de chacun : la feuille arrive préremplie avec la dernière séance.

## Operating Context

- Salle de sport : réseau parfois faible, écran regardé de loin, gestes rapides.
- Objectif commun : 4 séances par semaine, du lundi au dimanche ; au-delà, c'est un bonus.

## Capabilities and Constraints

- Une page `index.html`, un script `app.js` (JS vanilla), une API `api.php`. Pas de framework ni de SQL.
- CSP stricte : aucun script écrit dans la page.
- La page est identique pour tous les membres.
- Connexion par code personnel, échangé contre un jeton de 90 jours.
- Chacun peut noter ou supprimer une séance sur la page d'un autre ; tout est journalisé et restaurable.
- Vocabulaire : séance, série, reps, charge, record, 1RM, bonus.

## Brand Commitments

- Nom : « Entraînement des démons ». Tutoiement, ton de potes, direct.
- Identité à garder : salle sombre, couleurs des disques (bleu 20, rouge 25, jaune 15, vert 10), Barlow et Barlow Condensed, relief 3D.

## Evidence on Hand

- Photos des membres (`pp/`) et des exercices (`ex/`), hors git. Sans elles : avatar et illustrations SVG de `img/`.

## Product Principles

1. Noter une série passe avant tout le reste.
2. Ne jamais perdre une donnée saisie, et dire clairement si elle est enregistrée.
3. Montrer la dernière fois au moment de choisir la charge.
4. La compétition reste saine : on encourage, on n'humilie pas.

## Accessibility & Inclusion

Cibles tactiles d'au moins 44 px et textes lisibles à bout de bras (déduit de l'usage en salle).
