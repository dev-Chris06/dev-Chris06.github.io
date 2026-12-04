/**
 * Données des projets du portfolio, en français et en anglais.
 * Utilisées par scripts/build.js pour la grille des projets et les fiches de chaque langue.
 */

const projects = [
  {
    id: 2,
    slug: "site-vitrine",
    order: 6,
    title: { fr: "Bénin Tech Labs — site vitrine", en: "Bénin Tech Labs — Showcase Website" },
    kind: { fr: "Site multipage", en: "Multipage website" },
    description: {
      fr: "Site multipage pour présenter des services de conseil IT et de développement logiciel.",
      en: "Multipage website presenting IT consulting and software development services."
    },
    role: {
      "fr": "Conception et réalisation du site vitrine multipage.",
      "en": "Design and development of the multipage showcase website."
    },
    overview: {
      "fr": "Présenter les services, l’équipe et les activités d’une entreprise fictive de conseil IT à travers un site de sept pages. J’ai réalisé ce projet personnel pour travailler la structure d’un site multipage, sa navigation et sa présentation sur mobile.",
      "en": "Present the services, team, and activities of a fictional IT consulting company through seven pages. I built this personal project to work on multipage structure, navigation, and mobile presentation."
    },
    highlights: {
      fr: ["Sept pages : Accueil, À propos, Services, Projets, Carrières, Blog et Contact.", "Navigation adaptée au mobile et lien d’accès direct au contenu.", "Bascule de thème clair/sombre mémorisée dans le navigateur.", "Formulaire de démonstration : validation locale des champs, sans envoi ni stockage."],
      en: ["Seven pages: Home, About, Services, Projects, Careers, Blog, and Contact.", "Mobile navigation and a skip-to-content link.", "Light/dark theme preference saved in the browser.", "Demo contact form with local field validation, no sending or storage."]
    },
    technical: {
      "fr": [
        "HTML, CSS et JavaScript sans framework.",
        "Navigation adaptée au mobile et thème clair ou sombre mémorisé.",
        "Validation locale du formulaire et contrôles automatiques des pages, liens et métadonnées."
      ],
      "en": [
        "HTML, CSS, and JavaScript with no framework.",
        "Mobile navigation and a saved light or dark theme preference.",
        "Local form validation and automated page, link, and metadata checks."
      ]
    },
    note: {
      "fr": "Entreprise, équipe, réalisations et coordonnées fictives. Le formulaire vérifie les champs mais n’envoie et ne conserve aucun message ; les offres de recrutement sont fictives.",
      "en": "The company, team, projects, and contact details are fictional. The form validates fields but does not send or store messages; job listings are fictional."
    },
    tags: ["HTML", "CSS", "JavaScript"],
    cover: "company",
    image: { logo: true, src: "assets/img/screenshots/benin-tech-labs-logo.svg", alt: { fr: "Logo du site de démonstration Bénin Tech Labs", en: "Logo of the Bénin Tech Labs demo website" } },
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
    role: {
      "fr": "Conception et développement de l’application web et de l’extension Chrome.",
      "en": "Design and development of the web app and Chrome extension."
    },
    overview: {
      "fr": "Conserver ses identifiants dans un coffre personnel hébergé sur son propre serveur. J’ai développé l’application web et son extension Chrome : les entrées du coffre sont chiffrées sur l’appareil avant leur envoi au serveur.",
      "en": "Keep credentials in a personal vault hosted on your own server. I built the web app and its Chrome extension: vault entries are encrypted on the device before being sent to the server."
    },
    highlights: {
      fr: ["Chiffrement côté client : Argon2id, Secret Key aléatoire de 128 bits, HKDF et AES-256-GCM.", "Double authentification TOTP obligatoire et codes de secours à usage unique.", "Coffre sur une seule page avec recherche, générateur et verrouillage après 5 minutes d’inactivité.", "Sauvegardes chiffrées déchiffrables sans le serveur d’origine avec les secrets valables à l’export ; restauration testée après la perte de la base.", "Vérification à la demande des mots de passe divulgués via Have I Been Pwned, avec comparaison locale et préfixe d’empreinte envoyé au service.", "Extension Chrome avec déchiffrement local et remplissage sur demande, contrôlant le domaine, le port et la visibilité du champ.", "Protection contre l’écrasement d’une entrée lorsque deux modifications sont enregistrées en même temps."],
      en: ["Client-side encryption using Argon2id, a random 128-bit Secret Key, HKDF, and AES-256-GCM.", "Mandatory TOTP two-factor authentication and single-use recovery codes.", "Single-page vault with search, a password generator, and locking after 5 minutes of inactivity.", "Encrypted backups decryptable without the original server using the secrets valid at export time; restore tested after losing the database.", "On-demand breached password checks via Have I Been Pwned, with local comparison and a hash prefix sent to the service.", "Chrome extension with local decryption and user-triggered filling that checks the domain, port, and field visibility.", "Protection against overwriting an entry when two edits are saved at the same time."]
    },
    technical: {
      "fr": [
        "Chiffrement du coffre côté client, avec WebCrypto et Argon2id ; serveur Symfony et base MySQL ou MariaDB.",
        "Prise en charge des modifications concurrentes pour éviter d’écraser une entrée.",
        "Tests du serveur, du client et des parcours dans le navigateur ; sauvegarde et restauration documentées."
      ],
      "en": [
        "Client-side vault encryption with WebCrypto and Argon2id; Symfony server and MySQL or MariaDB database.",
        "Handling of concurrent edits to avoid overwriting an entry.",
        "Server, client, and browser journey tests; documented backup and restore."
      ]
    },
    note: {
      "fr": "Projet de démonstration limité à un compte par installation, avec des données fictives. Pas d’instance publique ; captures, code et modèle de menace disponibles dans le dépôt.",
      "en": "Demonstration project limited to one account per installation, using fictional data. No public instance; screenshots, code, and a threat model are available in the repository."
    },
    tags: ["Symfony", "TypeScript", "WebCrypto", "MySQL"],
    cover: "vault",
    image: { src: "assets/img/screenshots/password-manager-coffre.png", alt: { fr: "Capture réelle du coffre Password Manager avec des données fictives", en: "Actual Password Manager vault screenshot using fictional data" } },
    github: "https://github.com/dev-Chris06/password-manager",
    demo: null
  },
  {
    id: 4,
    slug: "vehicules-saas",
    order: 3,
    title: { fr: "Véhicules SaaS — location et vente", en: "Véhicules SaaS — Rental and Sales Platform" },
    kind: { fr: "Application métier", en: "Business application" },
    description: {
      fr: "Application web pour les entreprises de location et de vente de véhicules à Cotonou et Abomey-Calavi : parc, réservations, contrats PDF et abonnements.",
      en: "Web app for vehicle rental and sales businesses in Cotonou and Abomey-Calavi: fleet management, bookings, PDF contracts, and subscriptions."
    },
    role: {
      "fr": "Développement de la plateforme et de ses fonctions métier.",
      "en": "Development of the platform and its business features."
    },
    overview: {
      "fr": "Ce projet vise à centraliser le parc, les réservations et les documents des entreprises de location et de vente de véhicules à Cotonou et Abomey-Calavi. Le développement porte notamment sur la séparation des entreprises, les droits des équipes et la gestion des disponibilités.",
      "en": "This project aims to bring together fleet management, bookings, and documents for vehicle rental and sales businesses in Cotonou and Abomey-Calavi. Development includes company isolation, team permissions, and availability management."
    },
    highlights: {
      fr: ["Catalogue de voitures et motos, filtres et recherche de disponibilité par dates.", "Gestion du parc et publication d’un véhicule avec 3 à 10 photos, tarifs, maintenance et archivage.", "Réservations avec acceptation, refus, annulation, expiration et blocages manuels du calendrier.", "Documents privés, états des lieux de départ et de retour avec photos, et contrat PDF.", "Droits distincts pour le propriétaire, le gestionnaire et l’agent ; espace client et administration.", "Essai, accès restreint à expiration, abonnement validé manuellement et reçu PDF."],
      en: ["Car and motorbike listings, filters, and availability searches by date.", "Fleet management and vehicle listings with 3 to 10 photos, rates, maintenance, and archiving.", "Bookings with acceptance, rejection, cancellation, expiry, and manual calendar blocks.", "Private documents, departure and return inspections with photos, and PDF contracts.", "Separate owner, manager, and agent permissions, plus customer and administration areas.", "Trial period, restricted access on expiry, manually approved subscriptions, and PDF receipts."]
    },
    technical: {
      "fr": [
        "Symfony, Doctrine et PostgreSQL pour les données et les règles métier ; Twig et Tailwind CSS pour l’interface.",
        "Contrôle des chevauchements de réservations et des accès entre entreprises.",
        "Tests des permissions, des réservations et des sauvegardes ; génération de contrats PDF."
      ],
      "en": [
        "Symfony, Doctrine, and PostgreSQL for data and business rules; Twig and Tailwind CSS for the interface.",
        "Checks for overlapping bookings and cross-company access.",
        "Tests for permissions, bookings, and backups; PDF contract generation."
      ]
    },
    note: {
      "fr": "Projet en cours : l’interface n’est pas encore prête à être présentée, donc aucune capture ni démo publique. La validation des abonnements est manuelle ; la plateforme n’encaisse pas les règlements de location ou de vente.",
      "en": "Work in progress: the interface is not ready to present, so no screenshots or public demo are available. Subscription approval is manual; the platform does not collect rental or sales payments."
    },
    tags: ["Symfony", "PostgreSQL", "Twig", "PHPUnit"],
    cover: "agency",
    github: "https://github.com/dev-Chris06/vehicules-saas",
    demo: null
  },
  {
    id: 7,
    slug: "expense-tracker",
    order: 2,
    title: { fr: "Dépenses Perso — suivi de budget", en: "Dépenses Perso — Budget Tracker" },
    kind: { fr: "Application mobile React Native", en: "React Native mobile app" },
    description: {
      fr: "Application Android de budget personnel : dépenses, revenus, budgets et statistiques hors ligne, sans compte, avec sauvegardes et export CSV.",
      en: "Android personal budget app: offline expenses, income, budgets, and statistics, with no account, plus backups and CSV export."
    },
    role: {
      "fr": "Conception, développement et maintenance de l’application Android.",
      "en": "Design, development, and maintenance of the Android app."
    },
    overview: {
      "fr": "Noter ses dépenses et ses revenus, suivre ses budgets et comprendre leur évolution, même sans connexion. J’ai conçu et développé cette application Android avec React Native et Expo ; les données sont conservées sur le téléphone dans SQLite.",
      "en": "Record expenses and income, track budgets, and understand spending over time, even offline. I designed and built this Android app with React Native and Expo; data stays on the phone in SQLite."
    },
    highlights: {
      fr: ["Dépenses et revenus avec catégories personnalisables ; une devise commune, choisie parmi 154 devises.", "Budget mensuel global et par catégorie, seuils visuels à 80 % et 100 %, suggestions basées sur les trois derniers mois.", "Recherche sans distinction de casse ou d’accents, filtres et tri par date ou montant.", "Statistiques mensuelles, répartition par catégorie et graphique sur six mois.", "Opérations récurrentes mensuelles et rappels locaux configurables.", "Sauvegardes JSON, restauration et export CSV ; sauvegarde automatique facultative à l’ouverture ou au retour dans l’app après sept jours.", "Thèmes clair et sombre, capsule de navigation en verre inspirée de Loady et bouton d’ajout intégré."],
      en: ["Expenses and income with customizable categories; one shared currency selected from 154 currencies.", "Overall and per-category monthly budgets, visual thresholds at 80% and 100%, and suggestions based on the previous three months.", "Case- and accent-insensitive search, filters, and sorting by date or amount.", "Monthly statistics, category breakdown, and a six-month chart.", "Monthly recurring transactions and configurable local reminders.", "JSON backups, restore, and CSV export; optional automatic backup when opening or returning to the app after seven days.", "Light and dark themes, a glass navigation capsule inspired by Loady, and an integrated add button."]
    },
    technical: {
      "fr": [
        "Stockage local avec SQLite, migrations de données et restauration transactionnelle.",
        "Budgets, statistiques, opérations récurrentes, sauvegardes JSON et export CSV.",
        "Tests automatisés et construction des APK signés avec GitHub Actions."
      ],
      "en": [
        "Local SQLite storage, data migrations, and transactional restore.",
        "Budgets, statistics, recurring transactions, JSON backups, and CSV export.",
        "Automated tests and signed APK builds with GitHub Actions."
      ]
    },
    note: {
      "fr": "APK disponible sur GitHub. Saisie manuelle, sans connexion bancaire ni synchronisation en ligne. Les sauvegardes JSON et les exports CSV ne sont pas chiffrés ; changer de devise ne convertit pas les montants.",
      "en": "APK available on GitHub. Manual entry, with no bank connection or online sync. JSON backups and CSV exports are not encrypted; changing currency does not convert amounts."
    },
    tags: ["React Native", "Expo", "TypeScript", "SQLite"],
    cover: "budget",
    preview: {"fr":"Dépenses, revenus et budgets, même hors ligne.","en":"Expenses, income, and budgets, even offline."},
    image: { src: "assets/img/screenshots/depenses-accueil-sombre.webp", alt: { fr: "Tableau de bord réel de Dépenses Perso en thème sombre : solde, revenus, dépenses et progression des budgets", en: "Actual Dépenses Perso dashboard in dark mode: balance, income, expenses, and budget progress" }, mobile: true },
    screenshots: [
      { src: "assets/img/screenshots/depenses-operations-clair.webp", alt: { fr: "Historique des opérations de novembre dans Dépenses Perso, avec recherche, filtres et montants regroupés par jour", en: "November transaction history in Dépenses Perso, with search, filters, and amounts grouped by day" }, caption: { fr: "Retrouver ses opérations : recherche, filtres et historique par jour.", en: "Find transactions with search, filters, and a daily history." }, mobile: true },
      { src: "assets/img/screenshots/depenses-statistiques-clair.webp", alt: { fr: "Statistiques de Dépenses Perso en thème clair : bilan mensuel, répartition par catégorie et graphique sur six mois", en: "Dépenses Perso statistics in light mode: monthly summary, category breakdown, and a six-month chart" }, caption: { fr: "Comprendre ses dépenses : bilan mensuel, catégories et évolution sur six mois.", en: "Understand spending with monthly totals, categories, and six-month trends." }, mobile: true },
      { src: "assets/img/screenshots/depenses-ajout-depense-clair.webp", alt: { fr: "Saisie d’une dépense de 5 000 F dans Dépenses Perso, catégorie Communication sélectionnée et pavé numérique intégré", en: "Entering a 5,000 F expense in Dépenses Perso, with Communication selected and a built-in numeric keypad" }, caption: { fr: "Saisir une dépense : montant, catégorie et date sur un même écran.", en: "Record an expense with the amount, category, and date on one screen." }, mobile: true },
      { src: "assets/img/screenshots/depenses-revenu-recurrent-clair.webp", alt: { fr: "Saisie d’un salaire de 200 000 F dans Dépenses Perso avec répétition mensuelle activée", en: "Entering a 200,000 F salary in Dépenses Perso with monthly recurrence enabled" }, caption: { fr: "Préparer un revenu récurrent avec la répétition mensuelle.", en: "Set up recurring income with monthly repetition." }, mobile: true }
    ],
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
      fr: "Application Android développée en équipe pour enregistrer des vidéos publiques sur son téléphone, avec choix du format et historique. J’ai aussi conçu son site de présentation.",
      en: "A team-built Android app for saving public videos to a phone, with format selection and download history. I also designed its landing site."
    },
    role: {
      "fr": "Développement de l’interface et des fonctionnalités Android ; conception et réalisation du site de présentation.",
      "en": "Development of the Android interface and features; design and development of the landing site."
    },
    overview: {
      "fr": "Loady permet d’enregistrer sur son téléphone des vidéos publiques provenant de plusieurs plateformes, avec choix du format et historique local. J’ai travaillé sur l’interface et les fonctionnalités de l’application, et j’ai conçu et développé son site de présentation.",
      "en": "Loady saves public videos from several platforms to a phone, with format selection and local history. I worked on the app’s interface and features, and designed and built its landing site."
    },
    highlights: {
      fr: ["Ajout d’un lien par collage ou partage Android, sur sept plateformes.", "Choix vidéo MP4 ou audio MP3, selon les options disponibles pour le lien.", "Progression, annulation, téléchargement en arrière-plan et historique local.", "Navigation en capsule de verre et thèmes clair et sombre.", "Liens partagés Snapchat corrigés ; les filigranes présents dans la source sont conservés.", "Site Astro avec captures réelles, aide à l’installation et APK 32 et 64 bits."],
      en: ["Paste a link or share it from Android, across seven supported platforms.", "MP4 video or MP3 audio selection, depending on the options available for the link.", "Progress, cancellation, background downloads, and local history.", "Glass capsule navigation with light and dark themes.", "Fixed Snapchat shared links; watermarks already present in the source are retained.", "Astro site with actual screenshots, installation help, and 32-bit and 64-bit APKs."]
    },
    technical: {
      "fr": [
        "Application Flutter avec intégration Android en Kotlin.",
        "Site de présentation Astro et Tailwind CSS, avec captures, aide à l’installation et liens vers les APK.",
        "Tests et compilation sur GitHub Actions ; site publié sur Vercel."
      ],
      "en": [
        "Flutter app with Android integration in Kotlin.",
        "Astro and Tailwind CSS landing site with screenshots, installation help, and APK links.",
        "Tests and builds on GitHub Actions; site deployed on Vercel."
      ]
    },
    note: {
      "fr": "Application distribuée en APK, sans publication sur un store à ce stade. Le dépôt Android appartient à DazBot13-boopt. Le téléchargement dépend des plateformes ; YouTube, Reddit et les contenus privés ou protégés ne sont pas pris en charge. Firebase Analytics et Cloud Messaging sont utilisés.",
      "en": "Distributed as an APK, without a store release at this stage. DazBot13-boopt owns the Android repository. Downloads depend on the platforms; YouTube, Reddit, and private or protected content are not supported. Firebase Analytics and Cloud Messaging are used."
    },
    tags: ["Flutter", "Kotlin", "Astro", "Tailwind CSS"],
    cover: "mobile",
    preview: {"fr":"Enregistrer des vidéos publiques sur son téléphone.","en":"Save public videos to a phone."},
    image: { src: "assets/img/screenshots/loady-accueil.jpg", alt: { fr: "Accueil réel de Loady 1.17.0 en thème sombre", en: "Actual Loady 1.17.0 home screen in dark mode" }, mobile: true },
    screenshots: [{ src: "assets/img/screenshots/loady-reglages.jpg", alt: { fr: "Réglages de Loady 1.17.0 en thème clair", en: "Loady 1.17.0 settings in light mode" }, mobile: true }],
    github: "https://github.com/DazBot13-boopt/dazdownloader",
    apkRelease: "https://github.com/DazBot13-boopt/dazdownloader/releases/latest",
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
    role: {
      "fr": "Responsable technique du projet tutoré ; conception et développement du site jusqu’à sa mise en ligne.",
      "en": "Technical lead for the supervised project; website design and development through deployment."
    },
    overview: {
      "fr": "Dans ce projet tutoré, notre équipe devait fonctionner comme une agence et répondre au besoin d’un client. J’occupais le rôle de responsable technique et j’ai conçu et développé le site DIGITECH, de la structure des pages à la mise en ligne.",
      "en": "In this supervised project, our team had to work as an agency and meet a client’s needs. I was the technical lead and designed and built the DIGITECH website, from page structure to deployment."
    },
    highlights: {
      fr: ["Accueil avec services, méthode de travail, réalisations et contact.", "Page équipe, page 404, mentions légales et politique de confidentialité.", "Traduction français / anglais avec sélecteur de langue.", "Formulaire de contact relié à Formspree."],
      en: ["Home page with services, work method, portfolio, and contact.", "Team page, 404 page, legal notice, and privacy policy.", "French / English translation with a language switcher.", "Contact form connected to Formspree."]
    },
    technical: {
      "fr": [
        "Site HTML, CSS et JavaScript sans framework.",
        "Version française et anglaise avec changement de langue en JavaScript.",
        "Formulaire relié à Formspree et hébergement sur Netlify."
      ],
      "en": [
        "HTML, CSS, and JavaScript website with no framework.",
        "French and English versions with JavaScript language switching.",
        "Form connected to Formspree and hosting on Netlify."
      ]
    },
    note: {
      "fr": "L’agence, ses coordonnées et ses réseaux sociaux sont fictifs et ont été créés pour l’exercice.",
      "en": "The agency, contact details, and social accounts are fictional and were created for the exercise."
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
