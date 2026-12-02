/**
 * Données des projets du portfolio, en français et en anglais.
 * Utilisées par scripts/build.js pour la grille des projets et les fiches de chaque langue.
 */

const projects = [
  {
    id: 1,
    slug: "site-restaurant",
    order: 6,
    title: { fr: "Le Réconfort — site de restaurant", en: "Le Réconfort — Restaurant Website" },
    kind: { fr: "Site vitrine", en: "Showcase website" },
    description: {
      fr: "Site vitrine présentant un restaurant de cuisine béninoise, sa carte, ses horaires et ses réservations.",
      en: "Restaurant website presenting Beninese cuisine, the menu, opening hours, and reservations."
    },
    overview: {
      fr: "Le Réconfort est un projet personnel de démonstration autour d’un restaurant de cuisine béninoise à Paris. La page rassemble les informations qu’un visiteur cherche avant sa venue : découvrir la carte, voir le lieu, connaître les horaires et préparer une réservation.",
      en: "Le Réconfort is a personal demo project for a Beninese restaurant in Paris. The page brings together the information a visitor needs before coming in: browse the menu, see the venue, check opening hours, and prepare a reservation."
    },
    highlights: {
      fr: ["Carte affichée depuis un fichier de données séparé.", "Galerie, horaires, accès et informations de contact réunis sur une page.", "Formulaire de réservation qui prépare un email avec les informations saisies."],
      en: ["Menu rendered from a separate data file.", "Gallery, opening hours, directions, and contact details on one page.", "Reservation form that prepares an email with the visitor’s details."]
    },
    technical: {
      fr: "Le site est réalisé en HTML, CSS et JavaScript natif, sans framework ni étape de build. Les données de la carte sont maintenues à part puis injectées dans la page par JavaScript, ce qui permet de modifier le menu sans réécrire sa structure.",
      en: "The site uses HTML, CSS, and vanilla JavaScript, with no framework or build step. Menu data is kept separately and rendered into the page with JavaScript, so the menu can be updated without rewriting its structure."
    },
    note: {
      fr: "Projet personnel de démonstration : le restaurant et ses coordonnées sont des exemples créés pour ce site. Le formulaire ouvre le logiciel de messagerie du visiteur ; aucune réservation n’est enregistrée automatiquement sur un serveur.",
      en: "Personal demo project: the restaurant and its details are examples created for this site. The form opens the visitor’s email app; it does not save reservations to a server."
    },
    tags: ["HTML", "CSS", "JavaScript"],
    cover: "restaurant",
    github: "https://github.com/dev-Chris06/le-reconfort",
    demo: null
  },
  {
    id: 2,
    slug: "site-vitrine",
    order: 7,
    title: { fr: "Bénin Tech Labs — site vitrine", en: "Bénin Tech Labs — Showcase Website" },
    kind: { fr: "Site multipage", en: "Multipage website" },
    description: {
      fr: "Site multipage pour présenter des services de conseil IT et de développement logiciel.",
      en: "Multipage website presenting IT consulting and software development services."
    },
    overview: {
      fr: "BÉNIN TECH LABS est un projet personnel de site vitrine pour une entreprise de conseil IT et de développement logiciel. Il présente plusieurs parcours pour découvrir les services, les projets et les contenus.",
      en: "BÉNIN TECH LABS is a personal showcase website project for an IT consulting and software development company. It provides separate paths to explore services, projects, and content."
    },
    highlights: {
      fr: ["Sept pages : Accueil, À propos, Services, Projets, Carrières, Blog et Contact.", "Navigation adaptée au mobile et lien d’accès direct au contenu.", "Bascule de thème clair/sombre mémorisée dans le navigateur.", "Sections de services et de projets avec appels à l’action."],
      en: ["Seven pages: Home, About, Services, Projects, Careers, Blog, and Contact.", "Mobile navigation and a skip-to-content link.", "Light/dark theme preference saved in the browser.", "Service and project sections with calls to action."]
    },
    technical: {
      fr: "Le projet utilise HTML, CSS et JavaScript sans framework. Le thème choisi est conservé dans le stockage local du navigateur. La démo en ligne permet de parcourir les pages du site.",
      en: "The project uses HTML, CSS, and JavaScript without a framework. The selected theme is stored in the browser’s local storage. The live demo lets visitors browse the site pages."
    },
    note: {
      fr: "Projet personnel de démonstration : le nom de l’entreprise et les contenus servent d’exemples pour ce site.",
      en: "Personal demo project: the company name and content are examples created for this website."
    },
    tags: ["HTML", "CSS", "JavaScript"],
    cover: "company",
    github: "https://github.com/dev-Chris06/site-entreprise",
    demo: "https://dev-Chris06.github.io/site-entreprise/"
  },

  {
    id: 3,
    slug: "password-manager",
    order: 1,
    title: { fr: "Password Manager", en: "Password Manager" },
    kind: { fr: "Application web full stack", en: "Full-stack web application" },
    description: {
      fr: "Coffre personnel auto-hébergé : mots de passe chiffrés côté client, double authentification et extension Chrome.",
      en: "Self-hosted personal vault with client-side password encryption, two-factor authentication, and a Chrome extension."
    },
    overview: {
      fr: "Ce coffre personnel permet de conserver ses identifiants sur un serveur que l’on héberge soi-même. Son architecture zero-knowledge porte sur le contenu du coffre : les entrées sont chiffrées dans le navigateur ou l’extension avant leur envoi, et les clés de déchiffrement restent côté client. Le serveur gère le compte, la double authentification et les données chiffrées ; l’email et les métadonnées restent visibles. Le projet s’inspire de Bitwarden, de 1Password et des recommandations OWASP. La première version, qui chiffrait côté serveur, reste consultable sous le tag avant-refonte.",
      en: "This personal vault stores credentials on a server you host yourself. Its zero-knowledge architecture applies to vault contents: entries are encrypted in the browser or extension before upload, and decryption keys stay on the client. The server handles the account, two-factor authentication, and encrypted data; the email address and metadata remain visible. The project draws on Bitwarden, 1Password, and OWASP recommendations. The first version, which encrypted data on the server, remains available under the avant-refonte tag."
    },
    highlights: {
      fr: ["Chiffrement côté client : Argon2id, Secret Key aléatoire de 128 bits, HKDF et AES-256-GCM.", "Double authentification TOTP obligatoire et codes de secours à usage unique.", "Coffre sur une seule page avec recherche, générateur et verrouillage après 5 minutes d’inactivité.", "Sauvegardes chiffrées déchiffrables sans le serveur d’origine avec les secrets valables à l’export ; restauration testée après la perte de la base.", "Vérification à la demande des mots de passe divulgués via Have I Been Pwned, avec comparaison locale et préfixe d’empreinte envoyé au service.", "Extension Chrome avec déchiffrement local et remplissage sur demande, contrôlant le domaine, le port et la visibilité du champ.", "Protection contre l’écrasement d’une entrée lorsque deux modifications sont enregistrées en même temps."],
      en: ["Client-side encryption using Argon2id, a random 128-bit Secret Key, HKDF, and AES-256-GCM.", "Mandatory TOTP two-factor authentication and single-use recovery codes.", "Single-page vault with search, a password generator, and locking after 5 minutes of inactivity.", "Encrypted backups decryptable without the original server using the secrets valid at export time; restore tested after losing the database.", "On-demand breached password checks via Have I Been Pwned, with local comparison and a hash prefix sent to the service.", "Chrome extension with local decryption and user-triggered filling that checks the domain, port, and field visibility.", "Protection against overwriting an entry when two edits are saved at the same time."]
    },
    technical: {
      fr: "Le serveur utilise Symfony 7.4, Doctrine et MySQL ou MariaDB. Le client web et l’extension sont écrits en TypeScript, avec WebCrypto et Argon2id en WebAssembly. Doctrine vérifie les versions des entrées au moment de l’écriture en base pour refuser les modifications concurrentes en conflit. GitHub Actions exécute 75 tests PHP sur quatre environnements PHP/MySQL/MariaDB, 47 tests frontend et 31 tests navigateur. Un scénario recherche les secrets de démonstration dans le trafic et la base. Une revue documentée examine des exigences sélectionnées d’OWASP ASVS niveau 2 ; son périmètre et sa date figurent dans le dépôt.",
      en: "The server uses Symfony 7.4, Doctrine, and MySQL or MariaDB. The web client and extension are written in TypeScript, with WebCrypto and Argon2id in WebAssembly. Doctrine checks entry versions when writing to the database to reject conflicting concurrent edits. GitHub Actions runs 75 PHP tests across four PHP/MySQL/MariaDB environments, 47 frontend tests, and 31 browser tests. One scenario searches for demonstration secrets in network traffic and the database. A documented review examines selected OWASP ASVS level 2 requirements; its scope and date are recorded in the repository."
    },
    note: {
      fr: "Projet personnel de démonstration, utilisé avec des données fictives et limité à un compte par installation. Aucune instance de démonstration publique n’est déployée. Le dépôt contient des captures réelles, les décisions techniques, les guides et un modèle de menace qui précise les limites de l’interface web et du stockage local.",
      en: "Personal demonstration project using fictional data, limited to one account per installation. No public demo instance is deployed. The repository includes actual screenshots, technical decisions, guides, and a threat model describing the limitations of the web interface and local storage."
    },
    tags: ["Symfony", "TypeScript", "WebCrypto", "MySQL"],
    cover: "vault",
    github: "https://github.com/dev-Chris06/password-manager",
    demo: null
  },
  {
    id: 4,
    slug: "vehicules-saas",
    order: 2,
    title: { fr: "Véhicules SaaS — location et vente", en: "Véhicules SaaS — Rental and Sales Platform" },
    kind: { fr: "Application métier", en: "Business application" },
    description: {
      fr: "Plateforme de location et de vente de véhicules pour les agences de Cotonou et d’Abomey-Calavi : parc, calendrier, demandes, contrats et états des lieux.",
      en: "Vehicle rental and sales platform for agencies in Cotonou and Abomey-Calavi: fleet, calendar, requests, contracts, and inspections."
    },
    overview: {
      fr: "Véhicules SaaS est une application métier en cours de développement, destinée aux agences de location de Cotonou et d’Abomey-Calavi. Chaque entreprise publie ses voitures et ses motos, tient à jour son parc et son calendrier de disponibilité, reçoit les demandes de réservation ou d’achat et produit les contrats de location et les états des lieux. Les clients et les agences règlent directement entre eux ; la plateforme ne traite que l’abonnement des agences, validé après un paiement par mobile money.",
      en: "Véhicules SaaS is a business application under development for rental agencies in Cotonou and Abomey-Calavi. Each company publishes its cars and motorbikes, keeps its fleet and availability calendar up to date, receives rental or purchase requests, and produces rental contracts and vehicle inspections. Customers and agencies settle directly with each other; the platform only handles agency subscriptions, validated after a mobile money payment."
    },
    highlights: {
      fr: ["Parc, calendrier de disponibilité et demandes de réservation ou d’achat pour chaque agence.", "Publication d’un véhicule avec 3 à 10 photos, tarifs et conditions.", "Contrats de location et états des lieux produits depuis la demande.", "Espaces distincts pour les agences, les clients, les agents et l’administration.", "Abonnement des agences payé par mobile money, puis validé manuellement."],
      en: ["Fleet, availability calendar, and rental or purchase requests for each agency.", "Vehicle listings with 3 to 10 photos, rates, and conditions.", "Rental contracts and vehicle inspections generated from the request.", "Separate areas for agencies, customers, agents, and administration.", "Agency subscription paid by mobile money, then validated manually."]
    },
    technical: {
      fr: "Le serveur repose sur Symfony 7.4 LTS, Doctrine ORM, PostgreSQL et Twig. PostgreSQL verrouille les périodes de disponibilité pour empêcher deux réservations qui se chevauchent. Les styles sont compilés avec npm, les parcours sont couverts par PHPUnit et GitHub Actions exécute la suite à chaque modification. Un cahier des charges v1.2 accompagne le dépôt.",
      en: "The server is built on Symfony 7.4 LTS, Doctrine ORM, PostgreSQL, and Twig. PostgreSQL locks availability periods to prevent overlapping bookings. Styles are compiled with npm, workflows are covered by PHPUnit, and GitHub Actions runs the suite on every change. A v1.2 specification ships with the repository."
    },
    note: {
      fr: "Projet en cours, démarré fin novembre 2026 : il n’y a pas encore de démo publique. Le dépôt est public et le cahier des charges y est joint ; une capture sera ajoutée quand les parcours principaux seront terminés.",
      en: "Work in progress, started in late November 2026: there is no public demo yet. The repository is public and includes the specification; a screenshot will be added once the main workflows are complete."
    },
    tags: ["Symfony", "PostgreSQL", "Twig", "PHPUnit"],
    cover: "agency",
    github: "https://github.com/dev-Chris06/vehicules-saas",
    demo: null
  },
  {
    id: 7,
    slug: "expense-tracker",
    order: 3,
    title: { fr: "Dépenses — suivi de budget", en: "Dépenses — Budget Tracker" },
    kind: { fr: "Application mobile React Native", en: "React Native mobile app" },
    description: {
      fr: "Application Android de suivi des dépenses et des budgets en FCFA, entièrement hors ligne, développée avec Expo et React Native.",
      en: "Android app for tracking expenses and budgets in CFA francs, fully offline, built with Expo and React Native."
    },
    overview: {
      fr: "Dépenses aide à suivre son argent au quotidien : on note une dépense ou un revenu en quelques secondes, on fixe des budgets par catégorie et on voit chaque mois où part l’argent. Tout reste sur le téléphone, sans compte ni connexion. Cette version Expo / React Native fait partie d’un comparatif : la même application existe en Flutter, avec exactement les mêmes fonctionnalités.",
      en: "Dépenses helps people track their money day to day: log an expense or income in a few seconds, set budgets per category, and see where the money goes each month. Everything stays on the phone, with no account and no connection. This Expo / React Native version is part of a comparison: the same app exists in Flutter, with exactly the same features."
    },
    highlights: {
      fr: ["Dépenses et revenus en FCFA, avec des catégories personnalisables (nom, icône, couleur).", "Budget du mois, global ou par catégorie, avec une alerte à 80 % puis à 100 %.", "Recherche sans accents ni majuscules, filtres par type et par catégorie.", "Statistiques du mois, répartition par catégorie et historique sur 12 mois.", "Thème clair, sombre ou celui du téléphone ; l’application signale elle-même ses nouvelles versions."],
      en: ["Expenses and income in CFA francs, with customizable categories (name, icon, color).", "Monthly budget, overall or per category, with an alert at 80% then 100%.", "Accent- and case-insensitive search, filters by type and category.", "Monthly statistics, breakdown by category, and a 12-month history.", "Light, dark, or system theme; the app announces its own new versions."]
    },
    technical: {
      fr: "L’application utilise Expo, React Native et expo-router, en TypeScript strict. Les données sont stockées dans SQLite sur le téléphone, avec un schéma versionné par migrations. Des tests Jest couvrent la logique et les migrations sur une vraie base SQLite. GitHub Actions construit et publie l’APK à chaque version, et un test de démarrage l’installe sur des émulateurs Android 7 à 16.",
      en: "The app uses Expo, React Native, and expo-router, in strict TypeScript. Data is stored in SQLite on the phone, with a schema versioned through migrations. Jest tests cover the logic and the migrations on a real SQLite database. GitHub Actions builds and publishes the APK for each version, and a startup test installs it on Android 7 to 16 emulators."
    },
    note: {
      fr: "L’APK de la dernière version se télécharge depuis la page Releases du dépôt. La version Flutter du comparatif est dans le dépôt expense-tracker-flutter.",
      en: "The latest APK can be downloaded from the repository’s Releases page. The Flutter version of the comparison lives in the expense-tracker-flutter repository."
    },
    tags: ["React Native", "Expo", "TypeScript", "SQLite"],
    cover: "budget",
    github: "https://github.com/dev-Chris06/expense-tracker-expo",
    apkRelease: "https://github.com/dev-Chris06/expense-tracker-expo/releases/latest",
    demo: null
  },
  {
    id: 5,
    slug: "loady",
    order: 4,
    title: { fr: "Loady", en: "Loady" },
    kind: { fr: "Application Android et site de présentation", en: "Android app and landing site" },
    description: {
      fr: "Application Android qui télécharge en local les vidéos publiques de plusieurs plateformes, sans compte ni serveur, et son site de présentation.",
      en: "Android app that downloads public videos from several platforms to the device, with no account or server, and its landing site."
    },
    overview: {
      fr: "Loady est une application Android développée en équipe. Elle télécharge sur le téléphone les vidéos publiques de YouTube, TikTok, Instagram et d’autres plateformes, sans compte, sans serveur Loady et sans synchronisation cloud. Nous développons ensemble l’application et son site de présentation.",
      en: "Loady is an Android app built by a team. It downloads public videos from YouTube, TikTok, Instagram, and other platforms to the phone, with no account, no Loady server, and no cloud sync. We build the app and its landing site together."
    },
    highlights: {
      fr: ["Liens de huit plateformes reconnus, par collage ou partage Android.", "Choix du format (MP4, WebM ou MP3) parmi les qualités réellement disponibles.", "Téléchargement en arrière-plan avec notification et nouvelles tentatives en cas de coupure réseau.", "Site de présentation avec thèmes clair et sombre et téléchargement de l’APK."],
      en: ["Links from eight platforms recognized, by pasting or Android sharing.", "Format choice (MP4, WebM, or MP3) among the qualities actually available.", "Background downloads with a notification and retries if the network drops.", "Landing site with light and dark themes and an APK download."]
    },
    technical: {
      fr: "L’application est développée en Flutter, avec du Kotlin côté Android, et s’appuie sur yt-dlp pour extraire les vidéos. Le site de présentation est un site statique Astro avec Tailwind CSS, déployé sur Vercel ; son code est dans un dépôt séparé.",
      en: "The app is built with Flutter, with Kotlin on the Android side, and relies on yt-dlp to extract videos. The landing site is a static Astro site with Tailwind CSS, deployed on Vercel; its code lives in a separate repository."
    },
    note: {
      fr: "Le dépôt de l’application est hébergé sur le compte d’un membre de l’équipe ; le code du site de présentation est sur github.com/dev-Chris06/loady-site. Seules les vidéos publiques sont prises en charge : les contenus protégés (DRM) sont refusés.",
      en: "The app repository is hosted on a team member’s account; the landing site code is at github.com/dev-Chris06/loady-site. Only public videos are supported: protected (DRM) content is refused."
    },
    tags: ["Flutter", "Kotlin", "Astro", "Tailwind CSS"],
    cover: "mobile",
    github: "https://github.com/DazBot13-boopt/dazdownloader",
    demo: "https://loady-site.vercel.app"
  },
  {
    id: 6,
    slug: "digitech",
    order: 5,
    title: { fr: "DIGITECH — site d’agence", en: "DIGITECH — Agency Website" },
    kind: { fr: "Site vitrine bilingue", en: "Bilingual showcase website" },
    description: {
      fr: "Site vitrine d’une agence de digitalisation, réalisé lors d’un projet tutoré, en français et en anglais.",
      en: "Showcase website for a digital agency, built during a supervised project, in French and English."
    },
    overview: {
      fr: "DIGITECH est une agence fictive créée pour un projet tutoré : l’équipe devait fonctionner comme une vraie agence et répondre au besoin d’un client. J’y occupais le rôle de responsable technique et j’ai conçu et développé le site, de la structure des pages à la mise en ligne.",
      en: "DIGITECH is a fictional agency created for a supervised project: the team had to operate like a real agency and meet a client’s needs. I was the technical lead and designed and built the website, from page structure to deployment."
    },
    highlights: {
      fr: ["Accueil avec services, méthode de travail, réalisations et contact.", "Page équipe, page 404, mentions légales et politique de confidentialité.", "Traduction français / anglais avec sélecteur de langue.", "Formulaire de contact relié à Formspree."],
      en: ["Home page with services, work method, portfolio, and contact.", "Team page, 404 page, legal notice, and privacy policy.", "French / English translation with a language switcher.", "Contact form connected to Formspree."]
    },
    technical: {
      fr: "Le site est réalisé en HTML, CSS et JavaScript natif, sans framework. Les traductions sont regroupées dans un fichier dédié et appliquées par JavaScript au changement de langue. Il est hébergé sur Netlify, avec robots.txt, sitemap et balises Open Graph.",
      en: "The site uses HTML, CSS, and vanilla JavaScript, with no framework. Translations are grouped in a dedicated file and applied with JavaScript when the language changes. It is hosted on Netlify, with robots.txt, a sitemap, and Open Graph tags."
    },
    note: {
      fr: "Projet tutoré : l’agence, ses coordonnées et ses réseaux sociaux ont été créés pour l’exercice.",
      en: "Supervised project: the agency, its contact details, and its social accounts were created for the exercise."
    },
    tags: ["HTML", "CSS", "JavaScript"],
    cover: "agency",
    github: "https://github.com/dev-Chris06/digitech-site",
    demo: "https://digitechagence.netlify.app/"
  }
];

// Ordre d’affichage : les projets les plus solides d’abord (champ `order`, croissant).
projects.sort((a, b) => a.order - b.order);

module.exports = projects;
