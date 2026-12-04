/**
 * Génère toutes les pages HTML du site, en français et en anglais, à partir de :
 *   - src/templates/*.html : structure des pages ({{t:clé}} texte traduit, {{nom}} valeur échappée,
 *     {{html:nom}} bloc HTML produit par ce script) ;
 *   - src/i18n.js : textes des deux langues ;
 *   - src/projects.js : données des projets ;
 *   - src/journey.js : formation et certifications (section Parcours) ;
 *   - src/css/*.css : feuilles de style, réunies dans css/site.css.
 *
 * Une URL par langue (recommandation de Google pour les sites multilingues) :
 *   FR : /, /confidentialite.html, /projets/<slug>.html
 *   EN : /en/, /en/privacy.html, /en/projects/<slug>.html
 * Chaque page déclare sa version dans l'autre langue (hreflang).
 * S'y ajoutent 404.html (bilingue), sitemap.xml et css/site.css.
 *
 * Usage : node scripts/build.js  (aucune dépendance, Node.js suffit).
 * Relancer après chaque modification de src/ ; ne jamais modifier les pages générées à la main.
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SITE_URL = "https://dev-Chris06.github.io";
const translations = require("../src/i18n.js");
const projects = require("../src/projects.js");
const journey = require("../src/journey.js");

const LANGS = {
  fr: { prefix: "", locale: "fr_FR", name: "Français", privacy: "confidentialite.html", projectsDir: "projets" },
  en: { prefix: "en/", locale: "en_US", name: "English", privacy: "privacy.html", projectsDir: "projects" },
};
const DEFAULT_LANG = "fr";
// Images d'aperçu générales (assets/img/), une par langue, toutes en 1200 × 630.
const OG_IMAGES = { fr: "og-image.png", en: "og-image-en.png" };
const OG_IMAGE_SIZE = { width: 1200, height: 630 };
const GENERATED_DIRS = ["projets", "en"];

// Feuilles de src/css/ réunies dans css/site.css, dans cet ordre (l'ordre compte pour la cascade).
// Un seul fichier : mesuré 438 ms plus rapide au premier affichage que 10 fichiers séparés
// (Lighthouse mobile, réseau réellement ralenti, médiane de 5).
const CSS_FILES = [
  "style.css", "nav.css", "hero.css", "about.css", "projects.css", "skills.css",
  "journey.css", "services.css", "contact.css", "footer.css", "privacy.css", "motion.css",
];

const usedKeys = new Set();

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/** JSON sûr à placer dans une balise <script> (empêche toute fermeture prématurée). */
function scriptJson(value) {
  return JSON.stringify(value, null, 2).replace(/</g, "\\u003c");
}

function t(lang, key) {
  const value = translations[lang][key];
  if (typeof value !== "string") {
    throw new Error(`Traduction manquante : "${key}" en ${lang} (src/i18n.js)`);
  }
  usedKeys.add(key);
  return value;
}

function localized(project, field, lang, { optional = false } = {}) {
  const value = project[field]?.[lang];
  if (value === undefined || value === null || value === "") {
    if (optional) return "";
    throw new Error(`Champ "${field}" manquant en ${lang} pour le projet "${project.slug}" (src/projects.js)`);
  }
  return value;
}

/** Lien relatif d'une page générée vers un autre fichier du site. */
function relativeLink(fromPath, toPath) {
  const link = path.posix.relative(path.posix.dirname(fromPath), toPath);
  return link.startsWith("../") ? link : `./${link}`;
}

function rootPrefix(outputPath) {
  const depth = outputPath.split("/").length - 1;
  return depth === 0 ? "./" : "../".repeat(depth);
}

/** URL publique : les index.html sont servis comme dossiers (/, /en/). */
function publicUrl(outputPath) {
  return `${SITE_URL}/${outputPath.replace(/(^|\/)index\.html$/, "$1")}`;
}

function render(template, lang, vars, templateName) {
  return template.replace(/\{\{(t:|html:)?([\w.-]+)\}\}/g, (match, kind, name) => {
    if (kind === "t:") return escapeHtml(t(lang, name));
    if (!(name in vars)) {
      throw new Error(`Variable inconnue ${match} dans src/templates/${templateName}`);
    }
    return kind === "html:" ? vars[name] : escapeHtml(vars[name]);
  });
}

function buildAlternateLinks(page) {
  const lines = [
    `<link rel="canonical" href="${escapeHtml(publicUrl(page.path))}" />`,
    ...Object.keys(LANGS).map(
      (code) => `<link rel="alternate" hreflang="${code}" href="${escapeHtml(publicUrl(page.alternates[code]))}" />`
    ),
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(publicUrl(page.alternates[DEFAULT_LANG]))}" />`,
    `<meta property="og:locale" content="${LANGS[page.lang].locale}" />`,
    ...Object.keys(LANGS)
      .filter((code) => code !== page.lang)
      .map((code) => `<meta property="og:locale:alternate" content="${LANGS[code].locale}" />`),
  ];
  return lines.map((line) => `    ${line}`).join("\n");
}

function buildLangSwitch(page) {
  const links = Object.entries(LANGS).map(([code, { name }]) => {
    const current = code === page.lang ? ' aria-current="page"' : "";
    const href = escapeHtml(relativeLink(page.path, page.alternates[code]));
    return (
      `              <a href="${href}" hreflang="${code}" lang="${code}"${current}>` +
      `${code.toUpperCase()}<span class="visually-hidden"> – ${name}</span></a>`
    );
  });
  return [
    `            <div class="lang-switch" role="group" aria-label="${escapeHtml(t(page.lang, "nav.language"))}">`,
    ...links,
    "            </div>",
  ].join("\n");
}

function buildThemeToggle(lang) {
  const dark = escapeHtml(t(lang, "nav.themeDark"));
  const light = escapeHtml(t(lang, "nav.themeLight"));
  return [
    `            <button class="theme-toggle" type="button" data-theme-toggle data-label-dark="${dark}" data-label-light="${light}">`,
    '              <span class="theme-toggle-icon" aria-hidden="true">☾</span>',
    `              <span class="visually-hidden" data-theme-label>${dark}</span>`,
    "            </button>",
  ].join("\n");
}

/**
 * Script placé dans le <head>, avant l'affichage : applique le thème mémorisé ou, à défaut,
 * celui du système (prefers-color-scheme). Sans JavaScript, le site reste en thème clair.
 */
function buildThemeScript() {
  return `    <script>
      (function () {
        var theme = null;
        try { theme = localStorage.getItem("theme"); } catch (_) {}
        if (theme !== "dark" && theme !== "light") {
          theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        }
        document.documentElement.dataset.theme = theme;
        if (theme === "dark") document.querySelector('meta[name="theme-color"]').content = "#111923";
      })();
    </script>`;
}

/** Image d'aperçu des réseaux sociaux (Open Graph et X), avec ses dimensions et son texte alternatif. */
function buildShareMeta(image, alt) {
  return [
    `<meta property="og:site_name" content="Christopher AHO GLELE" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE_SIZE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE_SIZE.height}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(alt)}" />`,
  ]
    .map((line) => `    ${line}`)
    .join("\n");
}

function buildCopyright(lang) {
  const [before, after = ""] = t(lang, "footer.copyright").split("{year}");
  const year = new Date().getFullYear();
  return `${escapeHtml(before)}<span id="footer-year">${year}</span>${escapeHtml(after)}`;
}

function projectPath(project, lang) {
  return `${LANGS[lang].prefix}${LANGS[lang].projectsDir}/${project.slug}.html`;
}

function githubLink(project, lang, attributes = "") {
  const label = escapeHtml(t(lang, "projects.github"));
  if (project.github === "#") {
    return `<a class="btn-gh is-disabled" href="#" aria-disabled="true">${label}</a>`;
  }
  return `<a class="btn-gh" href="${escapeHtml(project.github)}"${attributes}>${label}</a>`;
}

function demoLink(project, lang, attributes = "") {
  if (!project.demo) return "";
  return `<a class="btn-demo" href="${escapeHtml(project.demo)}"${attributes}>${escapeHtml(t(lang, "projects.demo"))}</a>`;
}

/** Real project captures; existing typographic covers remain the fallback. */
function projectVisual(page, project, detail = false) {
  const title = escapeHtml(localized(project, "title", page.lang));
  const kind = escapeHtml(localized(project, "kind", page.lang));
  const classes = `project-cover project-cover--${escapeHtml(project.cover)}${detail ? " project-detail-cover" : ""}`;
  if (!project.image) {
    return `<div class="${classes}" style="view-transition-name: cover-${escapeHtml(project.slug)}" aria-hidden="true"><span class="cover-label">${kind}</span><span class="cover-title">${title}</span></div>`;
  }
  const image = captureImage(page, project.image);
  if (!detail && project.image.mobile) {
    const previewTitle = escapeHtml(localized(project, "title", page.lang).split(" — ")[0]);
    return `<div class="${classes} has-screenshot mobile-project-preview" style="view-transition-name: cover-${escapeHtml(project.slug)}">${image}<div class="project-preview-copy"><span class="project-preview-kind">${kind}</span><strong>${previewTitle}</strong><p>${escapeHtml(localized(project, "preview", page.lang))}</p></div></div>`;
  }
  const imageClass = project.image.logo ? " logo-project-preview" : "";
  return `<div class="${classes} has-screenshot${imageClass}${project.image.mobile ? " screenshot-mobile" : ""}" style="view-transition-name: cover-${escapeHtml(project.slug)}">${detail ? `<a href="${escapeHtml(relativeLink(page.path, project.image.src))}" target="_blank" rel="noopener" aria-label="${escapeHtml(t(page.lang, "detail.viewCapture"))}">${image}</a>` : image}</div>`;
}

function captureImage(page, image) {
  if (!image.alt?.fr || !image.alt?.en || !fs.existsSync(path.join(ROOT, image.src))) {
    throw new Error(`Capture absente ou description FR/EN manquante : ${image.src}`);
  }
  return `<img class="project-capture" src="${escapeHtml(relativeLink(page.path, image.src))}" alt="${escapeHtml(image.alt[page.lang])}" loading="lazy" decoding="async" />`;
}

function captureGallery(page, project) {
  if (!project.screenshots?.length) return "";
  return `<section class="project-captures" aria-labelledby="captures-title"><h2 id="captures-title">${escapeHtml(t(page.lang, "detail.captures"))}</h2><div class="project-capture-grid">${project.screenshots.map((image) => {
    const link = `<a class="project-extra-capture${image.mobile ? " screenshot-mobile" : ""}" href="${escapeHtml(relativeLink(page.path, image.src))}" target="_blank" rel="noopener" aria-label="${escapeHtml(t(page.lang, "detail.viewCapture"))}">${captureImage(page, image)}</a>`;
    if (!image.caption) return link;
    if (!image.caption.fr || !image.caption.en) throw new Error(`Légende FR/EN manquante : ${image.src}`);
    return `<figure class="project-capture-figure">${link}<figcaption>${escapeHtml(image.caption[page.lang])}</figcaption></figure>`;
  }).join("")}</div></section>`;
}

function buildProjectCards(page) {
  const { lang } = page;
  const external = ' target="_blank" rel="noopener"';
  return projects
    .map((project) => {
      const title = escapeHtml(localized(project, "title", lang));
      const detailHref = escapeHtml(relativeLink(page.path, projectPath(project, lang)));
      const tags = project.tags.map((tag) => `<span class="project-tag">${escapeHtml(tag)}</span>`).join("");
      return `            <article class="project-card">
              ${projectVisual(page, project)}
              <div class="project-body">
                <p class="project-category">${escapeHtml(localized(project, "kind", lang))}</p>
                <h3 class="project-title">${title}</h3>
                <p class="project-description">${escapeHtml(localized(project, "description", lang))}</p>
                <div class="project-tags">${tags}</div>
                <div class="project-actions"><a class="btn-detail" href="${detailHref}">${escapeHtml(t(lang, "projects.details"))}</a>${demoLink(project, lang, external)}${githubLink(project, lang, external)}</div>
              </div>
            </article>`;
    })
    .join("\n");
}

/** Texte d'une entrée du parcours dans la langue demandée ; s'arrête si une langue manque. */
function journeyText(value, field, lang) {
  const text = typeof value === "string" ? value : value?.[lang];
  if (!text) {
    throw new Error(`Champ "${field}" manquant en ${lang} dans src/journey.js`);
  }
  return text;
}

/** « Juin 2025 » / « June 2025 » à partir d'une date AAAA-MM-JJ (fuseau UTC : pas de décalage de jour). */
function formatMonth(isoDate, lang) {
  const [year, month] = isoDate.split("-").map(Number);
  const label = new Intl.DateTimeFormat(lang, { month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(Date.UTC(year, month - 1, 1)));
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function buildEducation(lang) {
  return journey.education
    .map((entry) => {
      const title = escapeHtml(journeyText(entry.title, "title", lang));
      const school = escapeHtml(journeyText(entry.school, "school", lang));
      const status = entry.inProgress
        ? ` · ${escapeHtml(t(lang, "journey.inProgress"))}, ${escapeHtml(t(lang, "journey.expected").replace("{year}", entry.end))}`
        : "";
      return `                <li class="journey-item${entry.inProgress ? " is-current" : ""}">
                  <p class="journey-period"><time datetime="${entry.start}">${entry.start}</time> – <time datetime="${entry.end}">${entry.end}</time></p>
                  <p class="journey-title">${title}</p>
                  <p class="journey-meta">${school}${status}</p>
                </li>`;
    })
    .join("\n");
}

function buildCertifications(page, { gallery = false, pending = false } = {}) {
  const { lang } = page;
  return journey.certifications.filter((cert) => Boolean(cert.inProgress) === pending)
    .map((cert) => {
      const title = escapeHtml(journeyText(cert.title, "title", lang));
      const issuer = escapeHtml(journeyText(cert.issuer, "issuer", lang));
      if (pending) {
        return `<li class="certification-pending"><p class="certification-title" lang="en">${title}</p><p class="certification-meta">${issuer} · ${escapeHtml(t(lang, "journey.inProgress"))}</p></li>`;
      }
      if (!cert.issued || !cert.url || !cert.image || !fs.existsSync(path.join(ROOT, "assets/img/badges", cert.image))) {
        throw new Error(`Badge "${cert.title}" : date, URL et image existante obligatoires (src/journey.js)`);
      }
      const src = escapeHtml(relativeLink(page.path, `assets/img/badges/${cert.image}`));
      const image = `<img class="certification-badge" src="${src}" alt="" width="192" height="192" loading="lazy" decoding="async">`;
      const preview = gallery
        ? `<a class="credential-preview" href="${src}" data-credential-preview data-title="${title}" aria-label="${escapeHtml(t(lang, "certifications.enlarge"))} : ${title}">${image}<span aria-hidden="true">⤢</span></a>`
        : image;
      const heading = gallery ? `<h3 class="certification-title" lang="en">${title}</h3>` : `<p class="certification-title" lang="en">${title}</p>`;
      const type = gallery ? `<p class="credential-type">${escapeHtml(t(lang, "certifications.courseBadge"))} · ${escapeHtml(t(lang, "certifications.network"))}</p>` : "";
      return `<li class="certification-card${gallery ? " credential-card" : ""}" data-domain="network" data-document-type="badge">${preview}<div class="certification-body">${type}${heading}<p class="certification-meta">${issuer} · <time datetime="${cert.issued}">${escapeHtml(formatMonth(cert.issued, lang))}</time></p><a class="certification-link" href="${escapeHtml(cert.url)}" target="_blank" rel="noopener">${escapeHtml(t(lang, "journey.verify"))}<span class="visually-hidden"> : ${title}</span></a></div></li>`;
    }).join("\n");
}

function certificationVars(page) {
  return {
    earnedCredentials: buildCertifications(page, { gallery: true }),
    pendingCredentials: buildCertifications(page, { pending: true }),
  };
}

function commonVars(page, templateName) {
  const { lang } = page;
  return {
    lang,
    siteUrl: SITE_URL,
    url: publicUrl(page.path),
    root: rootPrefix(page.path),
    home: relativeLink(page.path, `${LANGS[lang].prefix}index.html`),
    certificationsHref: relativeLink(page.path, `${LANGS[lang].prefix}certifications.html`),
    privacyHref: relativeLink(page.path, `${LANGS[lang].prefix}${LANGS[lang].privacy}`),
    generatedNotice: `<!-- Page générée par scripts/build.js depuis src/templates/${templateName} — ne pas modifier à la main -->`,
    alternateLinks: buildAlternateLinks(page),
    langSwitch: buildLangSwitch(page),
    themeToggle: buildThemeToggle(lang),
    themeScript: buildThemeScript(),
    // Image générale ; les fiches projet la remplacent par la leur (projectVars).
    shareMeta: buildShareMeta(`${SITE_URL}/assets/img/${OG_IMAGES[lang]}`, t(lang, "meta.ogImageAlt")),
    copyright: buildCopyright(lang),
  };
}

function homeVars(page) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mahudjro Shridara Christopher AHO GLELE",
    url: publicUrl(page.path),
    jobTitle: t(page.lang, "meta.jobTitle"),
    sameAs: ["https://github.com/dev-Chris06", "https://linkedin.com/in/christopher-aho-glele"],
    // Certifications obtenues et vérifiables (schema.org EducationalOccupationalCredential).
    hasCredential: journey.certifications
      .filter((cert) => !cert.inProgress)
      .map((cert) => ({
        "@type": "EducationalOccupationalCredential",
        name: cert.title,
        url: cert.url,
        dateCreated: cert.issued,
        recognizedBy: { "@type": "Organization", name: cert.issuer },
      })),
  };
  return {
    projectCards: buildProjectCards(page),
    education: buildEducation(page.lang),
    certifications: buildCertifications(page, { gallery: true }),
    pendingCertifications: buildCertifications(page, { pending: true }),
    jsonLd: `<script type="application/ld+json">\n${scriptJson(jsonLd)}\n    </script>`,
  };
}

function projectVars(page, project) {
  const { lang } = page;
  const title = localized(project, "title", lang);
  const note = localized(project, "note", lang, { optional: true });
  return {
    slug: project.slug,
    pageTitle: `${title} | Christopher AHO GLELE`,
    shareMeta: buildShareMeta(`${SITE_URL}/assets/img/og/${project.slug}.png`, `${title} — ${localized(project, "kind", lang)}`),
    title,
    kind: localized(project, "kind", lang),
    description: localized(project, "description", lang),
    role: localized(project, "role", lang),
    overview: localized(project, "overview", lang),
    technical: localized(project, "technical", lang).map((item) => `<li>${escapeHtml(item)}</li>`).join(""),
    note,
    noteClass: note ? "project-note" : "project-note is-hidden",
    cover: project.cover,
    visual: projectVisual(page, project, true),
    screenshotGallery: captureGallery(page, project),
    tags: project.tags.map((tag) => `<span class="project-tag" role="listitem">${escapeHtml(tag)}</span>`).join(""),
    highlights: localized(project, "highlights", lang).map((item) => `<li>${escapeHtml(item)}</li>`).join(""),
    demoLink: demoLink(project, lang),
    apkLink: project.apkRelease
      ? `<a class="btn-primary" href="${escapeHtml(project.apkRelease)}">${escapeHtml(t(lang, "projects.downloadApk"))}</a>`
      : "",
    githubLink: githubLink(project, lang),
  };
}

/** Une entrée par page et par langue ; `alternates` relie les versions d'une même page. */
function listPages() {
  const pages = [];
  const addPage = (templateName, pathsByLang, extraVars = () => ({})) => {
    for (const lang of Object.keys(LANGS)) {
      pages.push({ templateName, lang, path: pathsByLang[lang], alternates: pathsByLang, extraVars });
    }
  };
  addPage("index.html", { fr: "index.html", en: "en/index.html" }, homeVars);
  addPage("certifications.html", { fr: "certifications.html", en: "en/certifications.html" }, certificationVars);
  addPage("privacy.html", { fr: LANGS.fr.privacy, en: `en/${LANGS.en.privacy}` });
  for (const project of projects) {
    addPage(
      "project.html",
      { fr: projectPath(project, "fr"), en: projectPath(project, "en") },
      (page) => projectVars(page, project)
    );
  }
  return pages;
}

function buildSitemap(pages) {
  const entries = pages
    .map((page) => `  <url>\n    <loc>${escapeHtml(publicUrl(page.path))}</loc>\n  </url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

function buildStylesheet() {
  const sourceDir = path.join(ROOT, "src/css");
  const unlisted = fs.readdirSync(sourceDir).filter((file) => file.endsWith(".css") && !CSS_FILES.includes(file));
  if (unlisted.length) {
    throw new Error(`Feuilles absentes de CSS_FILES dans scripts/build.js : ${unlisted.join(", ")}`);
  }
  const parts = CSS_FILES.map((file) => `/* --- src/css/${file} --- */\n${fs.readFileSync(path.join(sourceDir, file), "utf8").trim()}\n`);
  return `/* Fichier généré par scripts/build.js depuis src/css/ — ne pas modifier à la main */\n\n${parts.join("\n")}`;
}

function write(outputPath, content) {
  const target = path.join(ROOT, outputPath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
  console.log(outputPath);
}

function main() {
  const templates = {};
  const readTemplate = (name) => {
    templates[name] ??= fs.readFileSync(path.join(ROOT, "src/templates", name), "utf8");
    return templates[name];
  };

  const pages = listPages();
  // Rendu complet avant toute écriture : une erreur ne laisse jamais le site à moitié généré.
  const outputs = pages.map((page) => {
    const vars = { ...commonVars(page, page.templateName), ...page.extraVars(page) };
    return [page.path, render(readTemplate(page.templateName), page.lang, vars, page.templateName)];
  });
  // Page d'erreur servie par GitHub Pages pour toute adresse inconnue, quel que soit le dossier :
  // chemins absolus, et les deux langues sur la même page faute de savoir laquelle était visée.
  const notFoundVars = {
    generatedNotice: "<!-- Page générée par scripts/build.js depuis src/templates/404.html — ne pas modifier à la main -->",
    themeScript: buildThemeScript(),
    titleEn: t("en", "notFound.title"),
    textEn: t("en", "notFound.text"),
    homeEn: t("en", "notFound.home"),
  };
  outputs.push(["404.html", render(readTemplate("404.html"), "fr", notFoundVars, "404.html")]);
  outputs.push(["sitemap.xml", buildSitemap(pages)]);
  outputs.push(["css/site.css", buildStylesheet()]);

  // Les dossiers générés sont recréés pour supprimer les pages de projets retirés.
  for (const dir of GENERATED_DIRS) {
    fs.rmSync(path.join(ROOT, dir), { recursive: true, force: true });
  }
  for (const [outputPath, content] of outputs) {
    write(outputPath, content);
  }

  const unused = Object.keys(translations[DEFAULT_LANG]).filter((key) => !usedKeys.has(key));
  if (unused.length) {
    console.warn(`\nClés de src/i18n.js utilisées nulle part : ${unused.join(", ")}`);
  }
}

main();
