# outils

Scripts pour le PC d'administration, jamais mis en ligne.

## Carte rapide

| Fichier | Rôle |
|---|---|
| `sauvegarde-salle.ps1` | copie le dossier `data/` de salle depuis le serveur vers le PC, par FTP chiffré (TLS) |

Fonctionnement de la sauvegarde :

- **Quand :** chaque dimanche, par une tâche planifiée Windows ; si le PC était éteint, dès qu'il est allumé.
- **Chiffrement :** TLS obligatoire. Si le serveur le refuse, la copie échoue et l'erreur est notée dans le journal.
- **Sûreté :** la copie est téléchargée à part, vérifiée (fichiers présents, chaque JSON lisible), puis échangée avec l'ancienne, gardée en `data.precedent`. Si quelque chose rate, la copie locale n'est pas touchée.
- **Identifiants :** chiffrés par Windows (DPAPI) dans `%APPDATA%\salle-sauvegarde\ftp.xml`, lisibles seulement par le compte qui les a créés. Jamais dans le script ni dans git.
- **Journal :** `%APPDATA%\salle-sauvegarde\journal.log`.

## Setup minimal

1. Copier `.env.example` en `.env` à la racine du dépôt et remplir `FTP_USER` (facultatif : sinon il est demandé).
2. Lancer une fois :
   ```
   powershell -ExecutionPolicy Bypass -File outils\sauvegarde-salle.ps1 -Setup
   ```
   Le script demande le mot de passe FTP, le chiffre, puis fait une première copie. Si le mot de passe est lu depuis `~\.infinityfree-ftp.txt`, ce fichier est supprimé dès qu'il est chiffré.
3. Créer la tâche planifiée hebdomadaire qui lance le script sans `-Setup`, avec l'option « exécuter dès que possible si une exécution a été manquée ».

Le dossier de destination est réglé en haut du script (`$Dest`).

## Lire ensuite

- Les données sauvegardées : [../salle/README.md](../salle/README.md)
- Restaurer une version : [../docs/deploiement.md](../docs/deploiement.md#revenir-en-arrière)
