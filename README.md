# Portfolio — Christopher AHO GLELE

> Documentation rapide d’utilisation (client / toi, dans 6 mois) — **sans relire le code**.

---

## 1. Présentation

- **Ce projet** : site vitrine / portfolio **statique** pour présenter l’identité, les compétences, les services, les projets et le contact.
- **Stack** : **HTML5**, **CSS3** (sources par section, réunies en un seul fichier à la génération), **JavaScript** **vanilla** (pas de framework, pas de bundler).
- **Déploiement** (GitHub Pages) : [https://dev-Chris06.github.io](https://dev-Chris06.github.io)

---

## 2. Structure du projet

> Une ligne = un fichier (ou dossier) **important** et son rôle.

```text
portfolio/
├── src/                       # SOURCES : c’est ici qu’on modifie le contenu
│   ├── templates/             # Structure des pages (index, privacy, project, 404)
│   ├── css/                   # Feuilles de style par section (style, nav, hero, projects, motion…)
│   ├── i18n.js                # Tous les textes, en français et en anglais
│   ├── projects.js            # Données des projets (FR/EN)
│   └── journey.js             # Section Parcours : formation et certifications (FR/EN)
├── scripts/
│   └── build.js               # Génère les pages HTML des deux langues, css/site.css et sitemap.xml
│
├── index.html                 # GÉNÉRÉ — accueil en français (/)
├── confidentialite.html       # GÉNÉRÉ — notice du formulaire en français
├── projets/                   # GÉNÉRÉ — une fiche par projet en français
├── en/                        # GÉNÉRÉ — version anglaise : index.html, privacy.html, projects/
├── 404.html                   # GÉNÉRÉ — page d’erreur bilingue servie par GitHub Pages
├── sitemap.xml                # GÉNÉRÉ — toutes les URL des deux langues
├── robots.txt                 # Autorise l’exploration et indique le sitemap
│
├── css/site.css               # GÉNÉRÉ — toutes les feuilles de src/css/ réunies en un fichier
├── js/
│   ├── utils.js               # safeQuerySelector + handleError
│   ├── main.js                # Menu mobile, thème, retour en haut, animations
│   └── contact.js             # Validation et envoi du formulaire
│
└── assets/
    ├── favicon.svg            # Icône du site
    ├── apple-touch-icon.png   # Icône de l’écran d’accueil iPhone/iPad (180 × 180)
    ├── icons/                 # Logos des technologies (SVG servis par le site)
    └── img/                   # Images de partage social (og-image.png, og-image-en.png, og/<slug>.png)
        └── badges/            # Badges des certifications (WebP 192 × 192, aperçus agrandissables)
```

Le CV n’est pas encore fourni. Ajouter le fichier avant de réintroduire un lien de téléchargement.

Le thème clair/sombre suit par défaut celui du système (`prefers-color-scheme`). Le bouton de la navigation permet de choisir l’autre ; ce choix est alors mémorisé dans le navigateur et prime sur le système. Le script qui applique le thème avant l’affichage est écrit par `scripts/build.js` (`buildThemeScript`).

---

## 3. Installation & lancement local

### Cloner

```bash
git clone https://github.com/dev-Chris06/dev-Chris06.github.io.git
cd dev-Chris06.github.io
```

### Lancer (recommandé)

- **VS Code** : extension **Live Server** → “Go Live” sur `index.html`
- **Alternative** : n’importe quel serveur statique (évite `file://` pour certains comportements de navigation / modules)

### Générer les pages

Les pages HTML sont **générées** à partir de `src/` par un script Node.js **sans dépendance** :

```bash
node scripts/build.js
```

À relancer après **chaque** modification de `src/` (textes, projets, structure des pages, styles). Les fichiers générés sont commités, donc GitHub Pages n’a rien à compiler. Ne modifie jamais une page générée à la main : elle serait écrasée à la génération suivante (chaque page le rappelle dans un commentaire en tête).

Le script s’arrête avec un message clair si une traduction ou un champ de projet manque dans une langue, ou si un modèle utilise une variable inconnue. Il signale aussi les clés de traduction inutilisées.

### Pourquoi un seul fichier CSS

Les feuilles de style restent séparées par section dans `src/css/` pour être faciles à modifier, mais le site n’en charge qu’une : `css/site.css`, assemblée par `scripts/build.js` dans l’ordre de la liste `CSS_FILES`. Mesuré avec Lighthouse (mobile, réseau réellement ralenti, médiane de 5) : la page apparaît en 1,92 s au lieu de 2,39 s avec 10 fichiers séparés. Une nouvelle feuille doit être ajoutée à `CSS_FILES`, sinon la génération s’arrête.

### Pourquoi une page par langue

Google recommande une URL distincte par langue plutôt qu’un changement de langue en JavaScript sur la même page : la version anglaise (`/en/`) est ainsi indexée, et chaque page s’affiche directement dans sa langue, sans attendre de script. Chaque page déclare sa version dans l’autre langue (`hreflang`, `x-default` vers le français). Le sélecteur FR/EN est un simple lien vers la page équivalente ; il n’y a pas de redirection automatique selon la langue du navigateur (déconseillée par Google).

---

## 4. Déploiement GitHub Pages

Objectif : publier le contenu de la branche (souvent `main`) sur GitHub Pages.

1. Pousse le code sur GitHub (branche `main` / `master` selon ton repo) :

```bash
git add .
git commit -m "Deploy portfolio"
git push origin main
```

2. Sur GitHub : **Settings** → **Pages**
3. **Build and deployment** :
   - **Source** : *Deploy from a branch*
   - **Branch** : `main` (ou `master`) + dossier `/ (root)`
4. Sauvegarde, attends la build (1–2 minutes)
5. Ouvre l’URL affichée

**URL attendue (username GitHub + repo Pages classique)** : [https://dev-Chris06.github.io](https://dev-Chris06.github.io)

> Si l’URL diffère, c’est normal (nom de repo / organisation). L’essentiel est l’URL affichée dans *Settings → Pages*.

---

## 5. Personnalisation — ce que tu dois modifier

### Visuels des projets

Les cartes de Password Manager, Dépenses Perso et Loady utilisent des captures réelles, avec des textes alternatifs en français et en anglais. Dépenses Perso présente son tableau de bord sombre et quatre captures complémentaires légendées : historique, statistiques, saisie d’une dépense et revenu récurrent. Bénin Tech Labs utilise son logo. Véhicules SaaS conserve sa couverture typographique en attendant que son interface soit prête. Aucune image générique n’est présentée comme une capture d’application.

Les champs optionnels `image` et `screenshots` de `src/projects.js` acceptent `src`, `alt: { fr, en }` et `mobile: true` pour une capture de téléphone. Les captures complémentaires acceptent aussi `caption: { fr, en }` pour une légende visible sous l’image. Les fichiers sont placés dans `assets/img/screenshots/`. La génération vérifie leur présence et les traductions ; les captures des fiches peuvent être ouvertes en taille réelle.

> `assets/img/og-image.png` (français) et `assets/img/og-image-en.png` (anglais) servent d'image de partage social (Open Graph / X) sur l'accueil et la page confidentialité. Chaque page projet utilise sa propre image, `assets/img/og/<slug>.png` : en ajoutant un projet, ajoute aussi son image (1200 × 630 px). Les balises de partage (dimensions, texte alternatif) sont écrites par `scripts/build.js` (`buildShareMeta`).

### Email & WhatsApp

- **Fichier** : `src/templates/index.html` (section **Contact**)
- Les libellés associés sont dans `src/i18n.js`.
- N’ajoute un nouveau profil externe que lorsque son URL personnelle est disponible.
- Même principe pour les icônes du **footer** (les liens doivent matcher)

### Textes (FR / EN)

- **Fichier** : `src/i18n.js` (objets `fr` et `en`)
- Dans les modèles (`src/templates/`), un texte traduit s’écrit `{{t:cle}}`, aussi bien dans le contenu que dans un attribut (`aria-label="{{t:cle}}"`, `placeholder="{{t:cle}}"`).
- Règle : **chaque clé** doit exister en **FR et EN** (sinon la génération s’arrête).
- Règle : les flèches décoratives (`↘`, `←`, `→`) ne vont **jamais** dans les traductions. Elles restent dans le HTML, dans un `<span aria-hidden="true">`, pour ne pas polluer le nom accessible lu par les lecteurs d'écran.

### Couleurs

- **Fichier** : `src/css/style.css` → variables `:root` (ex. `--bg-primary`, `--accent`, etc.)
- Le projet vise des couleurs **uniquement via variables** (évite d’éparpiller des hex dans chaque section)
- Les champs du formulaire ont leurs variables dédiées `--field-bg` et `--field-border` (contraste de bordure ≥ 3:1 garanti dans les deux thèmes)

### CV (PDF)

- **Dossier** : `assets/cv/`
- Le site n’affiche pas de lien CV tant que le fichier n’est pas présent.
- Après l’ajout du PDF, ajoute un lien de téléchargement vers son chemin réel.

### Liens réseaux sociaux (cohérence)

Mets **les mêmes URLs** ici :
- `src/templates/index.html` → section **Contact** (lignes de liens) + **footer** (icônes)
- `src/templates/privacy.html` et `src/templates/project.html` (footer), puis relance `node scripts/build.js`

### Formulaire et WhatsApp (comportements)

- **Honeypot** `_honey` : si le champ caché est rempli par un bot, le formulaire affiche un faux succès et **n’envoie rien** (anti-spam silencieux, côté `js/contact.js`).
- **WhatsApp** : les liens utilisent le format canonique `https://wa.me/<numéro>` **sans** signe `+`.
- **Messages du formulaire** : ils sont écrits dans la page par la génération (attributs `data-msg-*` du formulaire), dans la langue de la page ; `js/contact.js` les lit sans dépendre d’un fichier de traduction.

---

## 6. Ajouter un projet

### Où ?

- **Fichier** : `src/projects.js`
- Ajoute un nouvel objet dans le tableau `projects`, puis **régénère les pages** :

```bash
node scripts/build.js
```

Le script crée `projets/<slug>.html` et `en/projects/<slug>.html` (titre, description, canonical, `hreflang` et aperçu social propres au projet), ajoute la carte dans la grille des deux accueils et met à jour `sitemap.xml`.

### Critère d’entrée

Un projet n’est ajouté que s’il a une V1 ou un MVP qui fonctionne : dépôt avec README clair, fonctions décrites vérifiables, au moins une capture réelle ou une démo.

### Exemple (copier-coller)

> Le `slug` doit être **unique** : il donne les URL `projets/<slug>.html` et `en/projects/<slug>.html`. `order` fixe la position dans la grille (croissant).

```js
{
  id: 8,
  slug: "mon-nouveau-projet",
  order: 8,
  title: { fr: "Mon Nouveau Projet", en: "My New Project" },
  kind: { fr: "Application web", en: "Web application" },
  description: { fr: "Résumé court (carte et métadonnées).", en: "Short summary (card and metadata)." },
  role: { fr: "Ma contribution au projet.", en: "My contribution to the project." },
  overview: { fr: "Présentation de la fiche.", en: "Detail page overview." },
  highlights: { fr: ["Fonction 1", "Fonction 2"], en: ["Feature 1", "Feature 2"] },
  technical: { fr: ["Choix technique 1", "Choix technique 2"], en: ["Technical choice 1", "Technical choice 2"] },
  note: { fr: "Limites ou contexte (optionnel).", en: "Limits or context (optional)." },
  tags: ["HTML", "CSS"],
  cover: "vault",           // style de couverture : vault | clinic | restaurant | company | mobile | agency | budget (src/css/projects.css)
  github: "https://github.com/dev-Chris06/mon-projet",
  demo: null                // URL de la démo, ou null pour masquer le bouton
}
```

### Règles pratiques (GitHub / démo)

- `github: "#"` désactive le bouton GitHub côté UI
- `demo: null` masque le bouton démo

---

## 7. Ajouter une formation ou une certification

- **Fichier** : `src/journey.js` (tableaux `education` et `certifications`, du plus récent au plus ancien), puis `node scripts/build.js`.
- **Formation** : `start`, `end` (année de fin, prévue si `inProgress: true`), `title` en `fr` et `en`, `school`.
- **Certification obtenue** : `title` (intitulé officiel, affiché tel quel dans les deux langues), `issuer`, `issued` (date de délivrance `AAAA-MM-JJ`, celle de la page Credly), `url` (lien public Credly : *Share* → *Copy link*) et `image`.
- **Certification en cours** : `inProgress: true`, sans date, lien ni image. Une fois obtenue, retire `inProgress` et ajoute les quatre champs ci-dessus.
- **Badge** : l'image officielle se récupère depuis la page publique Credly ; enregistre-la dans `assets/img/badges/` en WebP 192 × 192 px. La génération s'arrête si l'image ou un champ obligatoire manque.
- Les certifications obtenues sont aussi déclarées aux moteurs de recherche (`hasCredential` dans les données structurées de l'accueil).

---

## 8. Ajouter / modifier une traduction

1. Ouvre `src/i18n.js`
2. Ajoute la même clé dans `fr` **et** `en`
3. Utilise `{{t:ma.cle}}` à l’endroit voulu dans le modèle (`src/templates/…`)
4. Lance `node scripts/build.js`, puis vérifie la page française **et** la page anglaise

Cas particulier : `footer.copyright` contient le marqueur `{year}`, remplacé par l’année à la génération (et tenu à jour dans le navigateur par `js/main.js`).

> Les URL réelles (mailto, wa.me, GitHub) sont des données, pas des traductions : elles restent écrites directement dans les modèles.

---

## 9. Limitations connues

- **Pas de backend applicatif** : le formulaire transmet ses champs à FormSubmit, qui les envoie par email. Au premier envoi, confirmer l’adresse de réception dans le message d’activation reçu.
- **Pas de CMS** : contenu géré en fichiers (`src/i18n.js`, `src/projects.js`, `src/journey.js`, `src/templates/`)
- **Génération manuelle** : `node scripts/build.js` doit être lancé avant de committer ; pas de minification (volontairement simple)

---

## 10. Améliorations possibles

- **Formulaire** : confirmer le premier envoi FormSubmit et vérifier la réception d’un message réel.
- **CMS headless** : *Contentful* / *Sanity* (si beaucoup de contenu à éditer)
- **CI/CD** : GitHub Actions (tests HTML, déploiement, checks de liens)
- **Performance** : lazyload images modernes, compression assets, preloads ciblés

---

## 11. Licence

Le code est publié sous licence MIT (voir [LICENSE](LICENSE)).

Les textes du site, ma présentation personnelle, mon nom et le logo « CG » ne
sont pas couverts par cette licence : ils ne peuvent pas être réutilisés.

## 12. Contact

**Mahudjro Shridara Christopher AHO GLELE**  
GitHub : [https://github.com/dev-Chris06](https://github.com/dev-Chris06)

## Sélection actuelle

Ordre : Password Manager, Dépenses Perso, Véhicules SaaS, Loady, DIGITECH,
puis Bénin Tech Labs. Les applications avec une version distribuée précèdent
le projet métier en développement ; Password Manager reste en tête pour son
architecture documentée. Le Réconfort est retiré. Fit Home reste personnel et
Gestion clinique attend des améliorations. DIGITECH reste un projet tutoré ;
les mises à jour de sa fiche ne modifient pas son site source. Les dépôts privés
ne sont pas exposés dans le portfolio.

## Présentation du profil

Le positionnement reste « Développeur full stack & réseaux ». Le hero ne comporte
pas de badge de disponibilité ; ses technologies mobiles sont React Native, Expo
et Flutter. La liste des compétences et les descriptions des cartes projets sont
conservées. Les fiches présentent le rôle, la présentation, les fonctionnalités,
les choix techniques sous forme de liste et les limites. La section des
contributions possibles couvre les sites, les applications web et logiciels
métier, Android, le déploiement et la maintenance. Le contact est ouvert aux
prestations, collaborations, opportunités et questions sur les réalisations.

## Aperçus et justificatifs

Les cartes utilisent un cadrage large pour les captures web et une composition
avec écran vertical et court contexte pour les applications mobiles (champ
`preview: { fr, en }` de `src/projects.js`). Les logos utilisent `image.logo: true`.
Les fiches conservent les images complètes ; les originaux ne sont pas recadrés.

La licence reste regroupée sur 2024–2027 dans `src/journey.js`. La sélection de
badges obtenus dans la section Certifications de l’accueil et les pages `/certifications.html` et
`/en/certifications.html` utilisent la même liste `certifications`. Les formations
en cours sont rendues séparément. Les nouveaux badges obtenus exigent une date,
un lien de vérification et une image existante. Les documents actuellement
affichés sont des badges de cours Cisco, pas une certification CCNA complète.

`js/certifications.js` agrandit les images dans un dialogue natif sur l’accueil
et dans la galerie. Il filtre aussi les badges sur la page dédiée. Sans JavaScript ou sans prise en charge du dialogue, les liens ouvrent
toujours les images originales. Le bouton Fermer, Échap et un clic sur le fond
ferment le dialogue. Aucun document personnel supplémentaire ni PDF n’est ajouté.

Vérification : `node scripts/build.js`, `python3 scripts/check-site.py`, puis
`node scripts/check-certifications.cjs`. La CI exécute ces contrôles.
