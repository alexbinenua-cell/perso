<?php
// Données du portfolio : modifie ce fichier pour mettre à jour le site.

$profil = [
    'nom'      => 'Alex Binenua',
    'titre'    => 'Étudiant BTS SIO option SISR',
    'ecole'    => 'Lycée Polyvalent Louis Armand, Nogent-sur-Marne',
    'email'    => 'alexbinenua@gmail.com',
    'linkedin' => 'https://www.linkedin.com/in/alex-binenua-99b744308/',
    'github'   => 'https://github.com/alexbinenua-cell',
];

// Les 6 compétences du bloc 1
$competences = [
    '1.1' => 'Gérer le patrimoine informatique',
    '1.2' => 'Répondre aux incidents et aux demandes d’assistance et d’évolution',
    '1.3' => 'Développer la présence en ligne de l’organisation',
    '1.4' => 'Travailler en mode projet',
    '1.5' => 'Mettre à disposition des utilisateurs un service informatique',
    '1.6' => 'Organiser son développement professionnel',
];

// Réalisations. 'cadre' : stage (milieu professionnel 1re année) ou formation (TP 2e année).
// 'preuves' : en une phrase, ce qui prouve chaque compétence. La première image sert de vignette.
$projets = [

    'waf' => [
        'titre'   => 'Sécuriser les services web d’un client avec un WAF',
        'court'   => 'BunkerWeb + CrowdSec en Docker devant les sites et l’outil n8n du client Miwada.',
        'cadre'   => 'stage',
        'lieu'    => 'Stage JETECH',
        'periode' => '01/06/2026 au 01/07/2026',
        'outils'  => ['Docker Compose', 'BunkerWeb 1.6', 'ModSecurity (OWASP CRS)', 'CrowdSec', 'Let’s Encrypt', 'UFW', 'VPS OVH Ubuntu'],
        'comp'    => ['1.1', '1.3', '1.4', '1.5'],
        'preuves' => [
            '1.1' => 'Configuration validée avant chaque redémarrage, avec une copie de la version qui marche.',
            '1.3' => 'Les sites de préproduction du client passent par un reverse proxy, avec certificats Let’s Encrypt.',
            '1.4' => 'Travail découpé en 7 étapes sur un planning et suivi sur un tableau Kanban.',
            '1.5' => 'WAF déployé, testé et mis en service devant les sites et n8n.',
        ],
        'contexte'=> 'Le client Miwada héberge sur un VPS OVH un outil d’automatisation (n8n) et deux sites de préproduction (staging.miwada.fr et staging.xixoprotection.fr). Ma mission : les mettre derrière un pare-feu applicatif web (WAF) qui bloque les attaques et sert tout en HTTPS.',
        'etapes'  => [
            'Étude de BunkerWeb et de CrowdSec, puis choix de les coupler (note d’opportunité demandée par le tuteur).',
            'Déploiement en Docker Compose : BunkerWeb, son planificateur (`bw-scheduler`) et CrowdSec avec son « bouncer ».',
            'Activation de ModSecurity avec les règles OWASP CRS et réglage du seuil d’anomalie.',
            'Mode multisite : un reverse proxy par domaine, certificats Let’s Encrypt automatiques.',
            'Liste blanche de l’API interne et réglage de la détection de « mauvais comportement ».',
            'Tests : tentatives XSS bloquées, page 403 de BunkerWeb, lecture des journaux.',
        ],
        'problemes' => [
            'Certificats perdus à chaque redémarrage → corrigé avec la variable `BUNKERWEB_INSTANCES=bunkerweb:5000`.',
            'n8n se faisait bannir par sa propre télémétrie → télémétrie désactivée (`N8N_DIAGNOSTICS_ENABLED=false`) et code 405 retiré des codes surveillés.',
            'Le VPS ne résolvait plus certains noms de domaine → DNS fixé via systemd-resolved.',
            'Le pare-feu UFW bloquait la sortie des conteneurs → règles corrigées.',
        ],
        'bilan'   => 'Les deux sites et n8n passent par le WAF en HTTPS. J’ai gardé une méthode de travail : valider le YAML avec `docker compose config`, redémarrer `bw-scheduler` après BunkerWeb, garder une copie de la configuration qui marche.',
        'gantt'   => [
            ['Étude comparative et choix du WAF', '2026-06-01', '2026-06-01'],
            ['Étude CrowdSec + plan de mise en place', '2026-06-01', '2026-06-05'],
            ['Installation Docker Compose + CrowdSec', '2026-06-05', '2026-06-11'],
            ['Reverse proxy n8n', '2026-06-11', '2026-06-23'],
            ['Déploiement staging.miwada.fr', '2026-06-26', '2026-06-29'],
            ['Certificats Let’s Encrypt', '2026-06-29', '2026-06-30'],
            ['Règles anti-abus et tests 403', '2026-06-30', '2026-07-01'],
        ],
        'images'  => [
            ['blocage-403', 'Accès bloqué par BunkerWeb sur staging.miwada.fr (erreur 403)'],
            ['certificat', 'Certificat Let’s Encrypt de staging.miwada.fr et redirection de HTTP vers HTTPS'],
            ['letsencrypt', 'staging.miwada.fr répond en HTTPS (HTTP/2 200) avec les en-têtes de sécurité'],
            ['bad-behavior', 'Une adresse (masquée) bannie pour « bad behavior » à cause de la télémétrie de n8n : le problème corrigé ensuite'],
            ['docker-compose', 'Configuration Docker Compose de BunkerWeb'],
            ['config-multisite', 'Modèle de configuration multisite (un reverse proxy par domaine)'],
            ['bouncer-crowdsec', 'Le bouncer BunkerWeb déclaré et valide dans CrowdSec'],
        ],
    ],

    'vocal' => [
        'titre'   => 'Agent vocal IA 100 % local',
        'court'   => 'Un assistant qui écoute, répond avec un modèle de langage local et parle, sans service cloud.',
        'cadre'   => 'stage',
        'lieu'    => 'Stage JETECH',
        'periode' => '27/05/2026 au 24/06/2026',
        'outils'  => ['n8n', 'Ollama (`llama3.2:3b`, `qwen2.5`)', 'Speaches (Whisper, Kokoro)', 'FastAPI / Uvicorn', 'Docker', 'systemd'],
        'comp'    => ['1.5', '1.6'],
        'preuves' => [
            '1.5' => 'Assistant vocal installé sur le serveur avec une interface web, et un tunnel lancé comme service systemd.',
            '1.6' => 'Découverte et comparaison de modèles de langage, de transcription et de synthèse vocale.',
        ],
        'contexte'=> 'Le client voulait tester un assistant vocal pour l’accueil téléphonique sans envoyer les données à un service cloud. Tout devait tourner sur le VPS.',
        'etapes'  => [
            'Installation d’Ollama et comparaison de modèles avec un script de benchmark (temps de réponse, jetons par seconde).',
            'Workflow n8n : webhook → agent IA → réponse, avec un modèle local et une mémoire de conversation.',
            'Reconnaissance vocale (Whisper) et synthèse vocale (Kokoro) avec Speaches en Docker.',
            'Interface web en FastAPI : on appuie sur un bouton pour parler, on relâche pour envoyer.',
            'Tunnel lancé comme service systemd pour rester en ligne en permanence.',
            'Essais de raccordement téléphonique (Vapi, Twilio).',
        ],
        'problemes' => [
            'Le navigateur refuse l’accès au micro sans HTTPS → solution retenue : passer par un domaine en HTTPS (tunnel ou WAF).',
            'Modèles de transcription introuvables dans Speaches → modèle Whisper téléchargé explicitement.',
        ],
        'bilan'   => 'La chaîne voix → texte → IA → voix fonctionne en local. J’ai appris à comparer des modèles de langage et à exposer un service en HTTPS.',
        'images'  => [
            ['workflow-n8n', 'Workflow n8n de l’agent vocal'],
            ['interface', 'Interface web de l’agent vocal (bouton micro)'],
            ['benchmark-llm', 'Analyse des ressources du VPS pour choisir le modèle'],
            ['modeles-ollama', 'Modèles comparés dans Ollama. L’agent utilise `llama3.2:3b`, exécuté sur le serveur'],
            ['test-tts', 'Test de synthèse vocale en ligne de commande'],
            ['service-systemd', 'Le tunnel transformé en service systemd'],
        ],
    ],

    'whatsapp' => [
        'titre'   => 'Chatbot WhatsApp Business',
        'court'   => 'Raccorder WhatsApp à n8n et à un modèle de langage pour répondre aux clients.',
        'cadre'   => 'stage',
        'lieu'    => 'Stage JETECH',
        'periode' => '22/06/2026 au 03/07/2026',
        'outils'  => ['Meta for Developers', 'API WhatsApp Business', 'n8n', 'Ollama', 'Webhooks'],
        'comp'    => ['1.5'],
        'preuves' => [
            '1.5' => 'Application Meta et webhook mis en place pour relier WhatsApp, n8n et le modèle de langage.',
        ],
        'contexte'=> 'Le client voulait un assistant sur WhatsApp capable de répondre à ses clients avec un modèle de langage hébergé sur son serveur.',
        'etapes'  => [
            'Création de l’application Meta « miwada » et rattachement au portefeuille business.',
            'Enregistrement et vérification du numéro WhatsApp.',
            'Webhook n8n vérifié par jeton pour recevoir les messages.',
            'Réponse générée par le modèle local puis renvoyée sur WhatsApp.',
        ],
        'problemes' => [
            'Meta exige un compte développeur et une URL HTTPS valide pour le webhook → passage par le domaine de staging en HTTPS.',
        ],
        'bilan'   => 'Application Meta configurée et webhook en place. J’ai découvert les contraintes d’une plateforme tierce (validation, jetons, conformité).',
        'images'  => [
            ['workflow-n8n', 'Workflow n8n : webhook de vérification et réception des messages'],
            ['creation-app', 'Création de l’application dans Meta for Developers'],
            ['cas-utilisation', 'Choix du cas d’utilisation « Tisser des liens avec votre clientèle via WhatsApp »'],
            ['autorisations', 'Sélection des autorisations `whatsapp_business_management` et `whatsapp_business_messaging`'],
            ['app-meta', 'Application Meta « miwada » en mode développement'],
            ['configuration', 'Configuration de l’application créée dans Meta for Developers'],
            ['mise-en-prod', 'Étapes de mise en production de l’API WhatsApp'],
            ['tests', 'Tests des autorisations WhatsApp Business'],
        ],
    ],

    'github' => [
        'titre'   => 'Sauvegarde et versioning automatiques avec Git',
        'court'   => 'Un script qui pousse les fichiers de configuration du VPS sur GitHub.',
        'cadre'   => 'stage',
        'lieu'    => 'Stage JETECH',
        'periode' => '12/06/2026 au 25/06/2026',
        'outils'  => ['Git', 'GitHub', 'Bash'],
        'comp'    => ['1.1'],
        'preuves' => [
            '1.1' => 'Fichiers de configuration du serveur versionnés, avec une copie hors du serveur.',
        ],
        'contexte'=> 'Les fichiers docker-compose et les scripts du VPS changeaient souvent sans historique. Il fallait pouvoir revenir en arrière.',
        'etapes'  => [
            'Script `auto_push.sh` : collecte des fichiers, commit horodaté, envoi sur le dépôt staging-projects.',
            'Ajout de mon compte comme collaborateur du dépôt.',
        ],
        'problemes' => [
            'Dépôts Git imbriqués et fichiers protégés → exclusion des dossiers de données.',
            'Historique divergent entre le VPS et GitHub → réalignement du dépôt.',
        ],
        'bilan'   => 'Chaque modification de configuration est versionnée. C’est aussi une sauvegarde hors du serveur.',
        'images'  => [
            ['push-ok', 'Envoi automatique réussi vers GitHub'],
            ['depot', 'Création du dépôt privé staging-projects'],
            ['conflit', 'Problème : historiques divergents entre le VPS et GitHub'],
            ['push-force', 'Réalignement du dépôt'],
        ],
    ],

    'stormshield' => [
        'titre'   => 'Pare-feu Stormshield multi-zones',
        'court'   => 'Filtrage, NAT, DMZ, filtrage d’URL et inspection SSL sur un pare-feu SNS.',
        'cadre'   => 'formation',
        'lieu'    => 'TP en 2e année (M. Scontrino)',
        'periode' => '26/09/2026 au 19/10/2026',
        'outils'  => ['Stormshield SNS (EVA1)', 'Kali Linux', 'Debian', 'dnsmasq', 'curl', 'nslookup'],
        'comp'    => ['1.1', '1.2'],
        'preuves' => [
            '1.1' => 'Serveurs et réseaux recensés en objets, règles organisées par zone.',
            '1.2' => 'Pannes de résolution DNS et de routage diagnostiquées puis corrigées.',
        ],
        'contexte'=> 'La plateforme du laboratoire relie deux agences et le « siège » par un réseau public d’interconnexion. Chaque agence a son pare-feu Stormshield, un réseau interne et une DMZ (serveurs DNS, web, FTP et mail). Ma mission : sécuriser mon agence, en binôme.',
        'schema'  => ['schema', 'Schéma d’architecture du laboratoire (fourni par M. Scontrino) : deux agences, leur DMZ et le réseau d’interconnexion avec le siège'],
        'etapes'  => [
            'Création des objets réseau (LAN, DMZ, serveurs publics et privés).',
            'Règles de filtrage par flux : sortants vers Internet, entrants vers la DMZ, résolution DNS.',
            'Règles de NAT pour publier les serveurs de la DMZ.',
            'Filtrage d’URL avec une liste noire, puis inspection SSL.',
            'Vérification dans les journaux du pare-feu.',
        ],
        'problemes' => [
            'Résolution DNS en échec côté client → service `dnsmasq` et `/etc/resolv.conf` vérifiés.',
            'Passerelle par défaut mal configurée → routes corrigées avec `ip route`.',
        ],
        'bilan'   => 'Chaque flux autorisé est justifié et tracé. Le site de test interdit est bien bloqué.',
        'images'  => [
            ['blocage-url', 'Site de la black_list bloqué par le pare-feu'],
            ['objets', 'Objets réseau des serveurs (web, mail, FTP, DNS) en public et en privé'],
            ['regles', 'Règles de filtrage par zone'],
            ['politique', 'Politique regroupée : ping interne, accès aux serveurs DMZ, résolution DNS'],
            ['black-list', 'Catégorie d’URL black_list dans la console Stormshield'],
            ['filtrage-ssl', 'Politique de filtrage SSL'],
            ['journal-web', 'Journal du trafic web dans le monitoring Stormshield'],
            ['alarmes', 'Journal des alarmes : sondes de port bloquées'],
        ],
    ],

    'mitm' => [
        'titre'   => 'Attaque MITM sur HTTP et passage en HTTPS',
        'court'   => 'Intercepter des identifiants en clair par empoisonnement ARP, puis les protéger avec TLS.',
        'cadre'   => 'formation',
        'lieu'    => 'TP en 2e année (M. Carré)',
        'periode' => '15/09/2026 au 05/10/2026',
        'outils'  => ['Kali Linux', 'arpspoof (dsniff)', 'Wireshark', 'Metasploitable / Mutillidae', 'Apache mod_ssl', 'curl', 'Laboratoire Docker CERTA n°2'],
        'comp'    => ['1.2', '1.5'],
        'preuves' => [
            '1.2' => 'Faille démontrée par une capture réseau, puis corrigée.',
            '1.5' => 'Service web passé en HTTPS, testé avant et après.',
        ],
        'contexte'=> 'Montrer pourquoi un service web doit être chiffré. Le laboratoire Docker n°2 du réseau CERTA contient un client Debian, un attaquant Kali, un routeur et un serveur Metasploitable qui héberge le site Mutillidae. L’activité 1 portait sur SSH, l’activité 2 sur HTTP.',
        'etapes'  => [
            'Relevé des tables ARP du client et du routeur avant l’attaque.',
            'Empoisonnement ARP avec arpspoof : le client et le routeur associent l’adresse IP de l’autre à l’adresse MAC de la machine Kali.',
            'Capture avec Wireshark d’une connexion au site Mutillidae : l’identifiant et le mot de passe passent en clair.',
            'Contre-mesure : activation de HTTPS sur Apache (mod_ssl) avec un certificat.',
            'Nouvelle capture : le flux est chiffré par TLS, les identifiants ne sont plus lisibles.',
        ],
        'problemes' => [
            'curl refusait la connexion HTTPS (erreur TLS « unsupported protocol ») → configuration SSL d’Apache vérifiée, puis test avec `curl -k` car le certificat est auto-signé.',
            'Le navigateur bloquait le certificat auto-signé → exception acceptée pour le test. En production, il faudrait un certificat d’une autorité reconnue.',
        ],
        'bilan'   => 'Sur un réseau local, n’importe quel poste peut lire ce qui passe en HTTP. HTTPS rend la capture inutile, à condition d’utiliser un certificat de confiance et une version récente de TLS.',
        'images'  => [
            ['identifiants-clair', 'Wireshark : identifiants envoyés en clair au site Mutillidae (mot de passe masqué ici)'],
            ['arp-client', 'Table ARP du client : la passerelle a pris l’adresse MAC de la machine Kali'],
            ['arp-routeur', 'Table ARP du routeur, elle aussi empoisonnée'],
            ['https-ok', 'Le site répond en HTTPS (Apache avec mod_ssl)'],
            ['flux-chiffre', 'Même capture après le passage en HTTPS : le flux est illisible'],
        ],
    ],

    'portfolio' => [
        'titre'   => 'Mon portfolio en ligne',
        'court'   => 'Un site PHP qui présente mes réalisations, testé sous WAMP puis publié chez un hébergeur gratuit.',
        'cadre'   => 'formation',
        'lieu'    => 'Projet personnel (épreuve E5)',
        'periode' => '24/11/2026 au 26/11/2026',
        'outils'  => ['PHP 8', 'HTML / CSS', 'JavaScript', 'WAMP', 'InfinityFree', 'Apache .htaccess', 'HTTPS'],
        'comp'    => ['1.3', '1.6'],
        'preuves' => [
            '1.3' => 'Site conçu, mis en ligne en HTTPS et tenu à jour.',
            '1.6' => 'Mes réalisations et mes compétences présentées en ligne pour l’épreuve E5.',
        ],
        'contexte'=> 'L’épreuve E5 demande un portfolio en ligne qui présente mes réalisations et le tableau de synthèse des compétences. J’ai choisi de le coder moi-même plutôt que d’utiliser un CMS, pour maîtriser chaque page.',
        'etapes'  => [
            'Structure en PHP sans framework : un fichier de données (data.php) et des gabarits communs (en-tête, pied de page).',
            'Pages générées à partir des données : accueil, fiches de réalisation, tableau des compétences, parcours.',
            'Tests en local sous WAMP.',
            'Mise en ligne chez InfinityFree : création du compte, choix de l’adresse portfolio-alexbinenua.rf.gd, envoi de l’archive par le gestionnaire de fichiers.',
            'Page de mentions légales et relecture de toutes les captures pour ne laisser aucun mot de passe ni aucune clé visible.',
        ],
        'problemes' => [
            'Les images remplacées restaient affichées dans leur ancienne version (cache du navigateur) → date de modification ajoutée aux liens (`?v=…`).',
            'Certaines captures montraient des jetons d’API ou un mot de passe → captures écartées ou floutées.',
            'Le site répondait aussi en HTTP non chiffré → redirection automatique vers HTTPS dans le fichier .htaccess.',
        ],
        'bilan'   => 'Le site est en ligne en HTTPS (certificat fourni par l’hébergeur, redirection forcée par un fichier .htaccess qui interdit aussi la liste des dossiers). Il se met à jour en modifiant un seul fichier de données.',
        'images'  => [
            ['accueil', 'Page d’accueil du portfolio'],
            ['fiche', 'Une fiche de réalisation : propriétés, étapes, problèmes et captures'],
            ['synthese', 'Tableau de synthèse des réalisations et des compétences'],
            ['hebergement', 'Compte InfinityFree et domaine du portfolio'],
        ],
    ],

    'ssh' => [
        'titre'   => 'Durcissement d’un serveur SSH (recommandations ANSSI)',
        'court'   => 'Authentification par clé, port changé, connexion root interdite.',
        'cadre'   => 'formation',
        'lieu'    => 'TP en 2e année',
        'periode' => '22/09/2026 au 26/09/2026',
        'outils'  => ['OpenSSH', 'Debian', 'Kali Linux', 'Bind9'],
        'comp'    => ['1.1'],
        'preuves' => [
            '1.1' => 'Accès au serveur restreint : connexion par clé, un seul utilisateur autorisé, root interdit.',
        ],
        'contexte'=> 'Appliquer les recommandations de l’ANSSI pour un usage sécurisé d’OpenSSH sur un serveur de lab.',
        'etapes'  => [
            'Génération d’une paire de clés ECDSA et copie de la clé publique (`ssh-copy-id`).',
            'Permissions strictes sur les clés privées.',
            '`sshd_config` : `Port 222`, `Protocol 2`, `PermitRootLogin no`, `MaxAuthTries 3`, `AllowUsers`, `PermitEmptyPasswords no`.',
            'Vérification de la configuration avec `sshd -t`.',
        ],
        'problemes' => [
            'Clé privée refusée car trop permissive → `chmod 600`.',
            'Option obsolète `UsePrivilegeSeparation` signalée par `sshd -t` → retirée.',
        ],
        'bilan'   => 'Seul l’utilisateur autorisé se connecte, par clé, et root ne peut plus se connecter à distance.',
        'images'  => [
            ['cles', 'Génération de la paire de clés ECDSA'],
            ['ssh-copy-id', 'Copie de la clé publique sur le serveur'],
            ['cle-refusee', 'Problème : clé privée refusée car lisible par les autres utilisateurs'],
            ['sshd-config', 'sshd_config en cours de durcissement (`Port 222` n’est pas encore activé à cette étape)'],
            ['consignes-anssi', 'Les consignes issues de l’ANSSI et chaque réglage final, dont `Port 222`'],
        ],
    ],

    'wazuh' => [
        'titre'   => 'Supervision de sécurité avec le SIEM Wazuh',
        'court'   => 'Wazuh en Docker, un poste Windows surveillé, détection et blocage automatique d’une attaque.',
        'cadre'   => 'formation',
        'lieu'    => 'Lab en 2e année (préparation du stage à Vilnius)',
        'periode' => '07/11/2026 au 10/11/2026',
        'outils'  => ['Wazuh 4.9.0', 'Docker Compose', 'Debian 12', 'Proxmox VE', 'Windows 11', 'PowerShell'],
        'comp'    => ['1.1', '1.2', '1.5'],
        'preuves' => [
            '1.1' => 'Poste Windows 11 équipé d’un agent et surveillé.',
            '1.2' => 'Attaque par force brute détectée, attaquant bloqué automatiquement.',
            '1.5' => 'Plateforme Wazuh déployée en Docker sur une machine virtuelle et testée.',
        ],
        'contexte'=> 'Déployer un SIEM pour le parc d’un établissement scolaire et vérifier qu’il détecte les menaces prioritaires.',
        'etapes'  => [
            'Wazuh « tout-en-un » (indexeur, manager, tableau de bord) en Docker Compose sur une VM Debian 12 sous Proxmox.',
            'Docker déplacé sur un disque dédié après saturation du disque système.',
            'Agent Wazuh installé sur un poste Windows 11.',
            'Cas testés : force brute, création de compte, modification du fichier hosts, réponse active.',
            'Blocage automatique de l’attaquant pendant 600 s sur la règle 60115 (verrouillage de compte).',
        ],
        'problemes' => [
            'Agent déconnecté après redémarrage de Docker → procédure d’arrêt ordonnée rédigée.',
            'Erreur auditpol 0x57 → stratégie d’audit activée par son GUID.',
        ],
        'bilan'   => 'Les 4 cas d’usage sont détectés et la grille de recette est validée.',
        'images'  => [
            ['attaque', 'Attaque par force brute simulée : à ce stade, l’attaquant joint encore le poste'],
            ['blocage-parefeu', 'Règle créée par Wazuh dans le pare-feu Windows : adresse de l’attaquant bloquée'],
            ['attaquant-bloque', 'Après le blocage, l’attaquant ne joint plus le poste (100 % de perte)'],
            ['regle-60115', 'Définition de la règle 60115 : compte verrouillé après des échecs répétés'],
            ['evenement-windows', 'Événement Windows 4625 (échec de connexion) sur le poste surveillé'],
            ['conteneurs', 'Les conteneurs Wazuh en fonctionnement'],
        ],
    ],
];

// Couleur de chaque compétence (une couleur de gaine par compétence)
$couleur_comp = ['1.1' => 'blue', '1.2' => 'red', '1.3' => 'purple', '1.4' => 'orange', '1.5' => 'green', '1.6' => 'yellow'];

// Noms courts, pour les ports de la baie et les étiquettes des fiches
$competences_court = [
    '1.1' => 'Patrimoine informatique',
    '1.2' => 'Incidents et assistance',
    '1.3' => 'Présence en ligne',
    '1.4' => 'Travail en mode projet',
    '1.5' => 'Mise à disposition de services',
    '1.6' => 'Développement professionnel',
];

// Preuves qui ne sont pas des fiches de réalisation (comptées dans la baie de l'accueil)
$preuves_annexes = [
    '1.4' => [['Gestion de projet en stage (Kanban Notion)', 'parcours.php#projet']],
    '1.6' => [['Veille, certifications et projet professionnel', 'parcours.php#veille']],
];

// Ordre d'affichage des réalisations : stage puis formation (accueil et navigation entre fiches)
$ordre_projets = array_merge(
    array_keys(array_filter($projets, fn($p) => $p['cadre'] === 'stage')),
    array_keys(array_filter($projets, fn($p) => $p['cadre'] === 'formation'))
);

define('RACINE', dirname(__DIR__));

// Échappe un texte, transforme `ceci` en <code> et garde la ponctuation française sur la même ligne que le mot
function texte($s) {
    return preg_replace(['/`([^`]+)`/', '/(?<=«) | (?=[»:;!?%])/u'], ['<code translate="no">$1</code>', "\u{a0}"], htmlspecialchars($s));
}

// Chemin d'une capture : .jpg, sinon .png
function chemin_image($id, $fichier) {
    $chemin = 'img/' . $id . '/' . $fichier . '.jpg';
    if (!file_exists(RACINE . '/' . $chemin)) $chemin = 'img/' . $id . '/' . $fichier . '.png';
    return $chemin;
}

// Balise <img> avec ses dimensions réelles (évite les sauts de mise en page)
// et ?v=date de modification (force le navigateur à recharger une image remplacée)
function balise_img($chemin, $alt, $attributs = '') {
    $abs = RACINE . '/' . $chemin;
    $dim = @getimagesize($abs);
    $html = '<img src="' . htmlspecialchars($chemin . '?v=' . @filemtime($abs)) . '" alt="' . htmlspecialchars($alt) . '"';
    if ($dim) $html .= ' width="' . $dim[0] . '" height="' . $dim[1] . '"';
    return $html . ($attributs ? ' ' . $attributs : '') . '>';
}

// Capture cliquable : s'ouvre dans la visionneuse, ou directement dans le navigateur sans JavaScript
function capture($chemin, $legende, $attributs = 'loading="lazy" decoding="async"') {
    return '<a class="zoom" href="' . htmlspecialchars($chemin) . '" aria-label="Agrandir : ' . htmlspecialchars(str_replace('`', '', $legende)) . '">'
        . balise_img($chemin, '', $attributs) . '</a>';
}
