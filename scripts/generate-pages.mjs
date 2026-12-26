/*
 * Aangan Realty — static property page generator.
 *
 * Usage:  node scripts/generate-pages.mjs   (or: npm run build)
 *
 * Reads the sample listings from public/js/properties-data.js and writes one
 * static HTML page per property into public/ (property-<id>.html).
 * No dependencies. Re-run this after editing the data file or the template.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const data = require(path.join(PUBLIC, "js", "properties-data.js"));

/* --------------------------------------------------------------------------
 * Helpers
 * ------------------------------------------------------------------------ */
function esc(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[character]));
}

function agentById(id) {
  return data.agents.find((agent) => agent.id === id) || data.agents[0];
}

function firstName(agent) {
  return agent.name.split(" ")[0];
}

/** Read intrinsic image dimensions from a JPEG or WebP file. */
function imageSize(relativePath) {
  const buffer = fs.readFileSync(path.join(PUBLIC, relativePath));
  if (buffer[0] === 0x89 && buffer[1] === 0x50) {
    return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  }
  if (buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2;
    while (offset < buffer.length) {
      if (buffer[offset] !== 0xff) { offset += 1; continue; }
      const marker = buffer[offset + 1];
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { width: buffer.readUInt16BE(offset + 7), height: buffer.readUInt16BE(offset + 5) };
      }
      offset += 2 + buffer.readUInt16BE(offset + 2);
    }
  }
  if (buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP") {
    const kind = buffer.toString("ascii", 12, 16);
    if (kind === "VP8X") return { width: 1 + buffer.readUIntLE(24, 3), height: 1 + buffer.readUIntLE(27, 3) };
    if (kind === "VP8 ") return { width: buffer.readUInt16LE(26) & 0x3fff, height: buffer.readUInt16LE(28) & 0x3fff };
    if (kind === "VP8L") {
      const bits = buffer.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
  }
  return { width: 1400, height: 933 };
}

function imgAttrs(src) {
  const { width, height } = imageSize(src);
  return `width="${width}" height="${height}"`;
}

/* --------------------------------------------------------------------------
 * Shared chrome (kept in step with the hand-authored pages)
 * ------------------------------------------------------------------------ */
const BRAND_MARK = `<svg class="brand__mark" viewBox="0 0 34 42" aria-hidden="true" focusable="false">
          <path d="M3 40V18.5C3 9 8.2 3.2 17 1c8.8 2.2 14 8 14 17.5V40" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M10 40V20.5c0-4.6 2.8-7.7 7-9.4 4.2 1.7 7 4.8 7 9.4V40" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity="0.5"/>
          <circle class="brand__dot" cx="17" cy="25" r="2.3"/>
        </svg>`;

const BRAND_TEXT = `<span class="brand__text">
          <span class="brand__name">Aangan</span>
          <span class="brand__sub">Realty <span class="brand__urdu urdu" lang="ur" dir="rtl">آنگن</span></span>
        </span>`;

function siteHeader() {
  return `  <header class="site-header">
    <div class="container site-header__inner">
      <a class="brand" href="index.html" aria-label="Aangan Realty home">
        ${BRAND_MARK}
        ${BRAND_TEXT}
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu" data-nav-toggle>
        <span class="nav-toggle__bar"></span>
        <span class="nav-toggle__bar"></span>
        <span class="nav-toggle__bar"></span>
      </button>
      <nav class="site-nav" id="site-nav" aria-label="Primary">
        <ul class="site-nav__list">
          <li><a class="site-nav__link" href="index.html">Home</a></li>
          <li><a class="site-nav__link" href="properties.html" aria-current="page">Properties</a></li>
          <li><a class="site-nav__link" href="about.html">About</a></li>
          <li><a class="site-nav__link" href="contact.html">Contact</a></li>
        </ul>
        <a class="btn btn--forest site-nav__cta" href="contact.html?interest=valuation#enquiry">Book a valuation</a>
      </nav>
    </div>
  </header>`;
}

function siteFooter() {
  return `  <footer class="site-footer">
    <div class="container site-footer__top">
      <div class="site-footer__brand">
        <a class="brand" href="index.html" aria-label="Aangan Realty home">
          ${BRAND_MARK}
          ${BRAND_TEXT}
        </a>
        <p class="footer__tagline">Rooted in Lahore. Moving you forward.</p>
        <p class="footer__note">A boutique property agency for buying, selling, renting and valuing homes across Lahore.</p>
      </div>
      <div class="footer__col">
        <h2>Explore</h2>
        <ul>
          <li><a href="properties.html">Homes for sale</a></li>
          <li><a href="properties.html?purpose=rent">Homes to rent</a></li>
          <li><a href="about.html">About the agency</a></li>
          <li><a href="contact.html">Contact &amp; visits</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h2>Areas we know</h2>
        <ul>
          <li><a href="properties.html?area=dha-cantt">DHA &amp; Cantt</a></li>
          <li><a href="properties.html?area=bahria-askari">Bahria &amp; Askari</a></li>
          <li><a href="properties.html?area=gulberg-model-town">Gulberg &amp; Model Town</a></li>
          <li><a href="properties.html?area=johar-wapda">Johar Town &amp; Wapda Town</a></li>
        </ul>
      </div>
      <div class="footer__col footer__address">
        <h2>Visit the office</h2>
        <p>12-C MM Alam Road, Gulberg III, Lahore</p>
        <p class="footer__muted">Monday to Saturday, 10am–7pm</p>
        <p><a href="tel:+92425550148">+92 42 555 0148</a></p>
        <p><a href="mailto:hello@aanganrealty.pk">hello@aanganrealty.pk</a></p>
      </div>
      <span class="footer__ghost" aria-hidden="true">Aangan</span>
    </div>
    <div class="container">
      <div class="footer__bottom">
        <p>© <span data-year>2026</span> Aangan Realty. A fictional agency created for this website demonstration.</p>
        <div class="footer__legal">
          <a href="credits.html">Photography &amp; credits</a>
          <a href="credits.html#privacy">Privacy</a>
        </div>
      </div>
    </div>
  </footer>`;
}

/* --------------------------------------------------------------------------
 * Components
 * ------------------------------------------------------------------------ */
function listingCard(property) {
  const image = property.images[0];
  const href = `property-${encodeURIComponent(property.id)}.html`;
  return `            <article class="listing-card">
              <div class="listing-card__media">
                <img src="${esc(image.src)}" alt="${esc(image.alt)}" ${imgAttrs(image.src)} loading="lazy" decoding="async">
                <span class="badge badge--${esc(property.purpose)}">${property.purpose === "rent" ? "For rent" : "For sale"}</span>
              </div>
              <div class="listing-card__body">
                <p class="listing-card__place">${esc(property.location)}</p>
                <h3 class="listing-card__title"><a class="listing-card__link" href="${href}">${esc(property.title)}</a></h3>
                <ul class="listing-card__facts" aria-label="Property facts">
                  <li>${esc(property.beds)} beds</li>
                  <li>${esc(property.baths)} baths</li>
                  <li>${esc(property.plot)}</li>
                </ul>
                <div class="listing-card__foot">
                  <p class="listing-card__price">${esc(property.priceLabel)}</p>
                  <span class="listing-card__type">${esc(property.type)}</span>
                </div>
              </div>
            </article>`;
}

function gallery(property) {
  const thumbs = property.images.map((image, index) => {
    const active = index === 0;
    return `              <button class="gallery__thumb${active ? " is-active" : ""}" type="button" data-gallery-thumb data-src="${esc(image.src)}" data-alt="${esc(image.alt)}" aria-pressed="${active ? "true" : "false"}" aria-label="Show photo ${index + 1}: ${esc(image.alt)}">
                <img src="${esc(image.src)}" alt="" ${imgAttrs(image.src)} loading="lazy" decoding="async">
              </button>`;
  }).join("\n");

  const first = property.images[0];
  return `          <div class="gallery" data-gallery>
            <div class="gallery__main">
              <img data-gallery-main src="${esc(first.src)}" alt="${esc(first.alt)}" ${imgAttrs(first.src)} fetchpriority="high" decoding="async">
              <span class="gallery__count" data-gallery-count aria-live="polite" aria-atomic="true">1 / ${property.images.length}</span>
            </div>
            <div class="gallery__thumbs" role="group" aria-label="Property photos">
${thumbs}
            </div>
          </div>`;
}

function specs(property) {
  const rows = [
    ["Bedrooms", property.beds],
    ["Bathrooms", property.baths]
  ];
  if (property.type === "Apartment") {
    rows.push(["Interior area", property.covered], ["Property type", property.type]);
  } else {
    rows.push(["Plot", property.plot], ["Covered area", property.covered]);
  }
  return rows.map(([label, value]) => `              <li><span>${esc(label)}</span><strong>${esc(value)}</strong></li>`).join("\n");
}

function similarTo(property) {
  const score = (candidate) =>
    (candidate.purpose === property.purpose ? 0 : 2) + (candidate.zoneSlug === property.zoneSlug ? 0 : 1);
  return data.properties
    .filter((candidate) => candidate.id !== property.id)
    .sort((a, b) => score(a) - score(b) || a.rank - b.rank)
    .slice(0, 3);
}

function structuredData(property, agent) {
  const listing = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    description: `${property.tagline} ${property.description[0]}`,
    url: `property-${property.id}.html`,
    image: property.images.map((image) => image.src),
    provider: {
      "@type": "RealEstateAgent",
      name: "Aangan Realty",
      telephone: "+92 42 555 0148",
      email: "hello@aanganrealty.pk",
      address: {
        "@type": "PostalAddress",
        streetAddress: "12-C MM Alam Road, Gulberg III",
        addressLocality: "Lahore",
        addressCountry: "PK"
      }
    },
    about: {
      "@type": property.type === "Apartment" ? "Apartment" : "House",
      name: property.title,
      numberOfBedrooms: property.beds,
      numberOfBathroomsTotal: property.baths,
      floorSize: {
        "@type": "QuantitativeValue",
        value: Number(property.covered.replace(/[^0-9]/g, "")),
        unitText: "SQFT"
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: property.location.replace(", Lahore", ""),
        addressLocality: "Lahore",
        addressRegion: "Punjab",
        addressCountry: "PK"
      },
      additionalProperty: [
        { "@type": "PropertyValue", name: "Reference", value: property.ref },
        { "@type": "PropertyValue", name: "Plot or size", value: property.plot },
        { "@type": "PropertyValue", name: "Listed by", value: agent.name }
      ],
      offers: {
        "@type": "Offer",
        price: property.price,
        priceCurrency: "PKR",
        availability: "https://schema.org/InStock",
        businessFunction: property.purpose === "rent"
          ? "http://purl.org/goodrelations/v1#LeaseOut"
          : "http://purl.org/goodrelations/v1#Sell",
        seller: { "@type": "RealEstateAgent", name: "Aangan Realty" }
      }
    }
  };
  return JSON.stringify(listing, null, 2).replace(/</g, "\\u003c");
}

/* --------------------------------------------------------------------------
 * Page template
 * ------------------------------------------------------------------------ */
function renderPage(property) {
  const agent = agentById(property.agentId);
  const first = firstName(agent);
  const isRent = property.purpose === "rent";
  const purposeLabel = isRent ? "For rent" : "For sale";
  const purposeWords = isRent ? "to rent" : "for sale";
  const propertiesHref = isRent ? "properties.html?purpose=rent" : "properties.html";
  const pageTitle = `${property.title}, ${property.location} | Aangan Realty`;
  const description = `${property.tagline} ${property.type} ${purposeWords} in ${property.location}: ${property.beds} bedrooms, ${property.baths} bathrooms, ${property.plot}. ${property.priceLabel}. Ref. ${property.ref}.`;
  const firstImage = property.images[0];
  const similar = similarTo(property);

  const descriptionHTML = property.description.map((paragraph) => `              <p>${esc(paragraph)}</p>`).join("\n");
  const featuresHTML = property.features.map((feature) => `              <li>${esc(feature)}</li>`).join("\n");
  const similarHTML = similar.map(listingCard).join("\n");

  const defaultMessage = `Assalam o Alaikum ${first}, I am interested in ${property.title} (Ref. ${property.ref}) at ${property.location}. Please contact me to arrange a viewing.`;

  return `<!DOCTYPE html>
<html lang="en" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(pageTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#123D32">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Aangan Realty">
  <meta property="og:title" content="${esc(pageTitle)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${esc(firstImage.src)}">
  <meta property="og:image:alt" content="${esc(firstImage.alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/rozha-one-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/commissioner-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/styles.css">
  <link rel="stylesheet" href="css/properties.css">
  <script>document.documentElement.classList.replace("no-js", "js");</script>
  <script type="application/ld+json">
${structuredData(property, agent)}
  </script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

${siteHeader()}

  <main id="main">
    <section class="detail-hero" aria-label="${esc(property.title)}">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="index.html">Home</a>
          <span class="breadcrumbs__sep" aria-hidden="true"></span>
          <a href="${propertiesHref}">Properties</a>
          <span class="breadcrumbs__sep" aria-hidden="true"></span>
          <span aria-current="page">${esc(property.title)}</span>
        </nav>
        <div class="detail-hero__grid">
${gallery(property)}

          <aside class="detail-summary" aria-label="Property summary">
            <div class="detail-summary__top">
              <span class="badge badge--inline badge--${esc(property.purpose)}">${purposeLabel}</span>
              <span class="detail-summary__ref">Ref. ${esc(property.ref)}</span>
            </div>
            <h1>${esc(property.title)}</h1>
            <p class="detail-summary__place">${esc(property.location)}</p>
            <p class="detail-summary__price">${esc(property.priceLabel)}</p>
            <ul class="detail-specs" aria-label="Key facts">
${specs(property)}
            </ul>
            <div class="detail-summary__actions">
              <a class="btn btn--brick" href="#enquiry">Enquire about this home</a>
              <a class="btn btn--outline" href="tel:${esc(agent.phoneHref)}">Call ${esc(agent.name)}</a>
            </div>
            <div class="detail-summary__agent">
              <span class="detail-summary__agent-mark" aria-hidden="true">${esc(agent.initials)}</span>
              <span>
                <span class="detail-summary__agent-name">${esc(agent.name)}</span>
                <span class="detail-summary__agent-role">${esc(agent.role)}</span>
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section class="detail-body" aria-label="Property details">
      <div class="container detail-body__grid">
        <div class="detail-main">
          <section class="detail-section" aria-labelledby="about-home">
            <h2 id="about-home">About this home</h2>
            <div class="detail-prose">
${descriptionHTML}
            </div>
          </section>

          <section class="detail-section" aria-labelledby="features-home">
            <h2 id="features-home">Features and amenities</h2>
            <ul class="detail-features">
${featuresHTML}
            </ul>
          </section>

          <section class="detail-section" aria-labelledby="neighbourhood-home">
            <h2 id="neighbourhood-home">The neighbourhood</h2>
            <div class="detail-prose">
              <p>${esc(property.neighbourhood)}</p>
            </div>
            <p class="detail-note"><strong>Before you visit.</strong> ${esc(property.viewingNote)}</p>
          </section>
        </div>

        <aside class="detail-aside" aria-label="Enquire about this home">
          <div class="form-card" id="enquiry">
            <h2>Arrange a viewing</h2>
            <p class="detail-aside__intro">Ask ${esc(first)} about ${esc(property.title)} (Ref. ${esc(property.ref)}), request more photos or book a visit. We usually reply within one working day.</p>
            <div data-form-wrap>
              <form class="lead-form" data-lead-form method="post" novalidate>
                <input type="hidden" name="_subject" value="Enquiry about ${esc(property.title)} (${esc(property.ref)}) from Aangan Realty">
                <input type="hidden" name="form" value="Property enquiry">
                <input type="hidden" name="property" value="${esc(property.title)} (Ref. ${esc(property.ref)})">
                <div class="form-row">
                  <div class="field">
                    <label class="field__label" for="enq-name">Full name</label>
                    <input id="enq-name" name="name" type="text" autocomplete="name" placeholder="e.g. Sana Ahmed" data-rule="name" aria-describedby="enq-name-error" required>
                    <p class="field__error" id="enq-name-error" hidden></p>
                  </div>
                  <div class="field">
                    <label class="field__label" for="enq-phone">Phone or WhatsApp</label>
                    <input id="enq-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="0300 1234567" data-rule="phone" aria-describedby="enq-phone-error" required>
                    <p class="field__error" id="enq-phone-error" hidden></p>
                  </div>
                </div>
                <div class="form-row">
                  <div class="field">
                    <label class="field__label" for="enq-email">Email <span class="field__optional">optional</span></label>
                    <input id="enq-email" name="email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" data-rule="email" aria-describedby="enq-email-error">
                    <p class="field__error" id="enq-email-error" hidden></p>
                  </div>
                  <div class="field">
                    <label class="field__label" for="enq-viewing">Best time to visit</label>
                    <div class="select-wrap">
                      <select id="enq-viewing" name="viewing">
                        <option value="">Any time</option>
                        <option>Weekday daytime</option>
                        <option>Weekday evening</option>
                        <option>Saturday</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div class="field">
                  <label class="field__label" for="enq-message">Message</label>
                  <textarea id="enq-message" name="message" rows="5" data-rule="message" aria-describedby="enq-message-error" required>${esc(defaultMessage)}</textarea>
                  <p class="field__error" id="enq-message-error" hidden></p>
                </div>
                <div class="hp-field" aria-hidden="true">
                  <label for="enq-website">Leave this field empty</label>
                  <input id="enq-website" name="_gotcha" type="text" tabindex="-1" autocomplete="off">
                </div>
                <button class="btn btn--brick" type="submit">Request a viewing</button>
                <p class="form-note">No obligation, and viewings are arranged around your schedule. <a href="credits.html#privacy">Privacy</a></p>
              </form>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <section class="detail-similar" aria-labelledby="similar-title">
      <div class="container">
        <div class="detail-similar__head">
          <h2 id="similar-title">More homes like this one</h2>
          <a class="text-link" href="${propertiesHref}">See all homes ${purposeWords}</a>
        </div>
        <div class="detail-similar__grid">
${similarHTML}
        </div>
      </div>
    </section>
  </main>

${siteFooter()}

  <script src="js/properties-data.js" defer></script>
  <script src="js/main.js" defer></script>
</body>
</html>
`;
}

/* --------------------------------------------------------------------------
 * Write files
 * ------------------------------------------------------------------------ */
let written = 0;
for (const property of data.properties) {
  const fileName = `property-${property.id}.html`;
  fs.writeFileSync(path.join(PUBLIC, fileName), renderPage(property), "utf8");
  console.log(`wrote ${fileName}`);
  written += 1;
}
console.log(`Done: ${written} property pages generated from public/js/properties-data.js into public/.`);
