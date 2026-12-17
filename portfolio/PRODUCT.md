# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Principal : le jury de l'épreuve E5 du BTS SIO.** Le site est projeté pendant l'oral par Alex, qui le commente. Le jury doit relier vite chaque compétence du bloc 1 à une preuve, et lire l'écran de loin.
- **Secondaire : recruteurs et écoles** (alternance, stage, poursuite d'études). Ils ouvrent le lien seuls, souvent sur téléphone, et décident en peu de temps s'ils prennent contact.

## Product Purpose

Portfolio BTS SIO option SISR, session 2027. Il présente les réalisations de stage et de formation et le tableau de synthèse. Réussite : le jury trouve sans aide les preuves de chaque compétence.

## Positioning

Message à retenir en premier : **chaque compétence du bloc 1 est reliée à des réalisations concrètes et documentées** (étapes, problèmes résolus, captures). Le site est lui-même une preuve : codé et hébergé par Alex, sans CMS.

## Operating Context

- Oral E5 : vidéoprojecteur, d'où l'existence d'un thème clair.
- Consultation libre : téléphone ou ordinateur, sans explication orale.
- Les textes des réalisations se modifient dans `includes/data.php`.

## Capabilities and Constraints

- PHP sans framework ni base de données, hébergement gratuit (Apache).
- CSP stricte : aucune police, image ni script externe ; le script de thème de `includes/header.php` est autorisé par son empreinte SHA-256 dans `.htaccess`.
- Vocabulaire officiel du référentiel : « bloc 1 », compétences C1.1 à C1.6, « tableau de synthèse ».
- Le tableau de synthèse suit le modèle de l'épreuve E5.

## Brand Commitments

- Nom : Alex Binenua. Textes en français, à la première personne, factuels.
- Identité à garder : la baie de brassage (un port par compétence), une couleur fixe par compétence, thèmes sombre et clair, polices Bricolage Grotesque et Instrument Sans hébergées sur le site.

## Evidence on Hand

- Neuf réalisations avec captures réelles dans `img/`, textes dans `includes/data.php`.
- Tableau Kanban du stage dans `img/kanban/`.
- Absent, à ne pas inventer : témoignages, chiffres de résultat, certifications obtenues (les deux citées sont en cours).

## Product Principles

1. La preuve avant l'affirmation : une compétence citée mène à une réalisation.
2. Compréhensible projeté à l'oral comme seul sur un téléphone.
3. Ne rien montrer de sensible (mots de passe, clés, adresses IP publiques) et garder la réserve due à l'entreprise d'accueil.
4. Rester modifiable par Alex : un seul fichier de données.
