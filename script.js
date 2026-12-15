const body = document.body;
const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-navigation");
const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
const revealItems = Array.from(document.querySelectorAll(".section-reveal"));
const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "textarea:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

const contentSources = {
  leadership: "content/leadership.json",
  programs: "content/programs.json",
  partners: "content/partners.json",
  announcements: "content/announcements.json",
  gallery: "content/gallery.json",
};

function setHeaderState() {
  header?.classList.toggle("is-scrolled", window.scrollY > 12 || body.classList.contains("nav-open"));
}

function setMenuState(isOpen, returnFocus = false) {
  body.classList.toggle("nav-open", isOpen);
  navToggle?.setAttribute("aria-expanded", String(isOpen));
  navToggle?.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  setHeaderState();

  if (isOpen) {
    siteNav?.querySelector("a")?.focus();
  } else if (returnFocus) {
    navToggle?.focus();
  }
}

function getMenuFocusables() {
  if (!siteNav || !body.classList.contains("nav-open")) {
    return [];
  }

  return [navToggle, ...Array.from(siteNav.querySelectorAll(focusableSelector))].filter(Boolean);
}

function cleanText(value) {
  return value == null ? "" : String(value).trim();
}

function escapeHtml(value) {
  const text = value == null ? "" : String(value);
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function sanitizeUrl(url, { allowRelative = true } = {}) {
  if (url == null) {
    return "";
  }

  const trimmed = String(url).replace(/[\u0000-\u001F\u007F]/g, "").trim();
  if (!trimmed || trimmed.startsWith("//") || trimmed.includes("\\")) {
    return "";
  }

  if (/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        return trimmed;
      }
    } catch {
      return "";
    }
    return "";
  }

  const firstDelimiter = trimmed.search(/[/?#]/);
  const beforeDelimiter = firstDelimiter === -1 ? trimmed : trimmed.slice(0, firstDelimiter);
  if (!allowRelative || beforeDelimiter.includes(":") || /(?:^|\/)\.\.(?:\/|$)/.test(trimmed)) {
    return "";
  }

  const normalized = trimmed.replace(/\/{2,}/g, "/");
  try {
    const resolved = new URL(normalized, "https://elesco.local/");
    return resolved.origin === "https://elesco.local" ? normalized : "";
  } catch {
    return "";
  }
}

function toArray(value) {
  return Array.isArray(value) ? value : [];
}

function isVisible(item) {
  return Boolean(item && typeof item === "object" && item.draft !== true && item.hidden !== true);
}

function prepareItems(list, { supportPinned = false } = {}) {
  const visible = toArray(list).filter(isVisible);
  if (!supportPinned) {
    return visible;
  }

  return [...visible].sort((a, b) => Number(b.pinned === true) - Number(a.pinned === true));
}

function renderTags(tags) {
  const safeTags = toArray(tags)
    .map((tag) => cleanText(tag))
    .filter(Boolean);

  if (!safeTags.length) {
    return "";
  }

  return `<div class="tag-list">${safeTags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>`;
}

function renderStatus(message) {
  return `<p class="content-fallback">${escapeHtml(message)}</p>`;
}

function renderCardHeader(kicker, badges = []) {
  const safeKicker = cleanText(kicker);
  const safeBadges = badges.filter(Boolean);
  if (!safeBadges.length) {
    return `<span class="card-kicker">${escapeHtml(safeKicker)}</span>`;
  }

  return `
    <div class="card-top">
      <span class="card-kicker">${escapeHtml(safeKicker)}</span>
      <div class="card-badges">${safeBadges.join("")}</div>
    </div>
  `;
}

function renderStatusBadge(label, variant = "") {
  const text = cleanText(label);
  if (!text) {
    return "";
  }

  const normalized = variant || text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const attr = normalized ? ` data-status="${escapeHtml(normalized)}"` : "";
  return `<span class="status-badge"${attr}>${escapeHtml(text)}</span>`;
}

function renderCardMedia(image, imageAlt, fallbackAlt) {
  const safeSrc = sanitizeUrl(image);
  if (!safeSrc) {
    return "";
  }

  const altText = cleanText(imageAlt) || cleanText(fallbackAlt);
  return `
    <div class="card-media">
      <img src="${escapeHtml(safeSrc)}" alt="${escapeHtml(altText)}" loading="lazy" decoding="async" />
    </div>
  `;
}

function renderLeaderAvatar(photo, photoAlt, fallbackAlt) {
  const safeSrc = sanitizeUrl(photo);
  if (!safeSrc) {
    return "";
  }

  const altText = cleanText(photoAlt) || cleanText(fallbackAlt);
  return `
    <div class="leader-avatar">
      <img src="${escapeHtml(safeSrc)}" alt="${escapeHtml(altText)}" loading="lazy" decoding="async" />
    </div>
  `;
}

function renderCardCta(url, label, defaultLabel) {
  const safeHref = sanitizeUrl(url);
  if (!safeHref) {
    return "";
  }

  const ctaText = cleanText(label) || defaultLabel;
  return `<a class="card-cta" href="${escapeHtml(safeHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ctaText)}</a>`;
}

async function loadJson(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Unable to load ${path}`);
  }

  return response.json();
}

function renderLeadership(data) {
  const council = document.querySelector("#executive-council");
  const committees = document.querySelector("#executive-committees");

  if (council) {
    const councilItems = prepareItems(data?.executiveCouncil);
    council.innerHTML = councilItems.length
      ? councilItems
          .map((item) => {
            const avatar = renderLeaderAvatar(
              item.photo,
              item.photoAlt,
              cleanText(item.memberName) || cleanText(item.role) || "Executive council member"
            );
            const sessionBadge = renderStatusBadge(item.session, "session");
            const memberName = cleanText(item.memberName);

            return `
              <article class="data-card">
                ${avatar}
                ${renderCardHeader(item.focus, [sessionBadge])}
                <h3>${escapeHtml(item.role)}</h3>
                ${memberName ? `<p class="leader-name">${escapeHtml(memberName)}</p>` : ""}
                <p>${escapeHtml(item.summary)}</p>
                ${renderTags(item.responsibilities)}
              </article>
            `;
          })
          .join("")
      : renderStatus("No executive council records are published at the moment.");
  }

  if (committees) {
    const committeeItems = prepareItems(data?.executiveCommittees);
    committees.innerHTML = committeeItems.length
      ? committeeItems
          .map((item) => {
            const avatar = renderLeaderAvatar(
              item.photo,
              item.photoAlt,
              cleanText(item.leadName) || cleanText(item.name) || "Executive committee"
            );
            const sessionBadge = renderStatusBadge(item.session, "session");
            const leadName = cleanText(item.leadName);

            return `
              <article class="data-card">
                ${avatar}
                ${renderCardHeader(item.category, [sessionBadge])}
                <h3>${escapeHtml(item.name)}</h3>
                ${leadName ? `<p class="leader-name">${escapeHtml(leadName)}</p>` : ""}
                <p>${escapeHtml(item.summary)}</p>
              </article>
            `;
          })
          .join("")
      : renderStatus("No executive committee records are published at the moment.");
  }
}

function renderPrograms(data) {
  const container = document.querySelector("#program-list");
  if (!container) {
    return;
  }

  const items = prepareItems(data?.items, { supportPinned: true });
  if (!items.length) {
    container.innerHTML = renderStatus("No published programs are listed at the moment.");
    return;
  }

  container.innerHTML = items
    .map((item) => {
      const media = renderCardMedia(
        item.image,
        item.imageAlt,
        cleanText(item.title) ? `${cleanText(item.title)} poster` : "Program poster"
      );
      const pinnedBadge = item.pinned === true ? renderStatusBadge("Pinned", "pinned") : "";
      const statusBadge = renderStatusBadge(item.status);
      const dateLabel = cleanText(item.dateLabel);
      const location = cleanText(item.location);
      const metaParts = [dateLabel, location].filter(Boolean);
      const metaRow = metaParts.length
        ? `<div class="card-meta">${metaParts.map((part) => `<span>${escapeHtml(part)}</span>`).join("")}</div>`
        : "";
      const cta = renderCardCta(item.registrationUrl, item.registrationLabel, "Register / Learn More");

      return `
        <article class="data-card">
          ${media}
          ${renderCardHeader(item.category, [pinnedBadge, statusBadge])}
          <h3>${escapeHtml(item.title)}</h3>
          ${metaRow}
          <p>${escapeHtml(item.summary)}</p>
          ${renderTags(item.tags)}
          ${cta}
        </article>
      `;
    })
    .join("");
}

function renderGallery(data) {
  const container = document.querySelector("#gallery-list");
  if (!container) {
    return;
  }

  const albums = prepareItems(data?.albums);
  if (!albums.length) {
    container.innerHTML = renderStatus("No gallery albums are published at the moment.");
    return;
  }

  container.innerHTML = albums
    .map((album) => {
      const safeImage = sanitizeUrl(album.image);
      const altText =
        cleanText(album.imageAlt) ||
        cleanText(album.alt) ||
        cleanText(album.caption) ||
        cleanText(album.title) ||
        "ELESCO gallery album";
      const visual = safeImage
        ? `<div class="gallery-visual has-image"><img src="${escapeHtml(safeImage)}" alt="${escapeHtml(altText)}" loading="lazy" decoding="async" /></div>`
        : `<div class="gallery-visual" aria-hidden="true"></div>`;
      const metaTags = [cleanText(album.programName), cleanText(album.dateLabel)].filter(Boolean);

      return `
        <article class="gallery-card">
          ${visual}
          <div class="gallery-card-body">
            <span class="card-kicker">${escapeHtml(album.category)}</span>
            <h3>${escapeHtml(album.title)}</h3>
            <p>${escapeHtml(album.caption)}</p>
            ${metaTags.length ? renderTags(metaTags) : ""}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderAnnouncements(data) {
  const container = document.querySelector("#announcement-list");
  if (!container) {
    return;
  }

  const items = prepareItems(data?.items, { supportPinned: true });
  if (!items.length) {
    container.innerHTML = renderStatus("No announcements are published at the moment.");
    return;
  }

  container.innerHTML = items
    .map((item) => {
      const media = renderCardMedia(
        item.image,
        item.imageAlt,
        cleanText(item.title) || "Announcement banner"
      );
      const pinnedBadge = item.pinned === true ? renderStatusBadge("Pinned", "pinned") : "";
      const detailParagraphs = cleanText(item.details)
        .split(/\n+/)
        .map((line) => line.trim())
        .filter(Boolean);
      const detailsHtml = detailParagraphs.length
        ? `<div class="card-details">${detailParagraphs.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}</div>`
        : "";
      const dateLabel = cleanText(item.dateLabel);
      const cta = renderCardCta(item.linkUrl, item.linkLabel, "Read More");

      return `
        <article class="data-card">
          ${media}
          ${renderCardHeader(item.category, [pinnedBadge])}
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.summary)}</p>
          ${detailsHtml}
          ${dateLabel ? renderTags([dateLabel]) : ""}
          ${cta}
        </article>
      `;
    })
    .join("");
}

function renderPartners(data) {
  const container = document.querySelector("#partner-list");
  if (!container) {
    return;
  }

  const items = prepareItems(data?.items);
  if (!items.length) {
    container.innerHTML = renderStatus("No partner records are published at the moment.");
    return;
  }

  container.innerHTML = items
    .map((partner) => {
      const safeLogo = sanitizeUrl(partner.logo);
      const logoAlt =
        cleanText(partner.logoAlt) ||
        (cleanText(partner.name) ? `${cleanText(partner.name)} logo` : "Partner logo");
      const monogram = cleanText(partner.shortName) || cleanText(partner.name).slice(0, 2);
      const mark = safeLogo
        ? `<span class="partner-mark has-logo"><img src="${escapeHtml(safeLogo)}" alt="${escapeHtml(logoAlt)}" loading="lazy" decoding="async" /></span>`
        : `<span class="partner-mark" aria-hidden="true">${escapeHtml(monogram)}</span>`;

      const safeUrl = sanitizeUrl(partner.url);
      const urlLabel = cleanText(partner.urlLabel) || "Visit website";
      const link = safeUrl
        ? `<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(urlLabel)}</a>`
        : "";

      return `
        <article class="partner-card">
          ${mark}
          <div>
            <span class="card-kicker">${escapeHtml(partner.category)}</span>
            <h3>${escapeHtml(partner.name)}</h3>
            <p>${escapeHtml(partner.description)}</p>
          </div>
          ${link}
        </article>
      `;
    })
    .join("");
}

async function renderContent() {
  const renderers = [
    ["leadership", renderLeadership],
    ["programs", renderPrograms],
    ["gallery", renderGallery],
    ["announcements", renderAnnouncements],
    ["partners", renderPartners],
  ];

  await Promise.all(
    renderers.map(async ([key, render]) => {
      try {
        render(await loadJson(contentSources[key]));
      } catch (error) {
        console.warn(error);
        const fallbackTargets = {
          leadership: ["#executive-council", "#executive-committees"],
          programs: ["#program-list"],
          gallery: ["#gallery-list"],
          announcements: ["#announcement-list"],
          partners: ["#partner-list"],
        };

        fallbackTargets[key].forEach((selector) => {
          const target = document.querySelector(selector);
          if (target) {
            target.innerHTML = renderStatus("This content is being updated.");
          }
        });
      }
    })
  );
}

navToggle?.addEventListener("click", () => {
  setMenuState(!body.classList.contains("nav-open"));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuState(false));
});

document.addEventListener("click", (event) => {
  if (!body.classList.contains("nav-open")) {
    return;
  }

  const target = event.target;
  if (target instanceof Node && !siteNav?.contains(target) && !navToggle?.contains(target)) {
    setMenuState(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && body.classList.contains("nav-open")) {
    setMenuState(false, true);
    return;
  }

  if (event.key !== "Tab" || !body.classList.contains("nav-open")) {
    return;
  }

  const focusables = getMenuFocusables();
  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (!first || !last) {
    return;
  }

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px", threshold: 0.05 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  const sectionLinks = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      const section = id?.startsWith("#") ? document.querySelector(id) : null;
      return section ? { link, section } : null;
    })
    .filter(Boolean);

  const activeObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) {
        return;
      }

      sectionLinks.forEach(({ link, section }) => {
        const isCurrent = section === visible.target;
        link.classList.toggle("is-active", isCurrent);
        if (isCurrent) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    },
    {
      rootMargin: "-35% 0px -50% 0px",
      threshold: [0.08, 0.3, 0.6],
    }
  );

  sectionLinks.forEach(({ section }) => activeObserver.observe(section));
} else {
  revealItems.forEach((item) => item.classList.add("in-view"));
}

window.addEventListener("scroll", setHeaderState, { passive: true });
window.addEventListener("resize", () => {
  if (window.matchMedia("(min-width: 1081px)").matches) {
    setMenuState(false);
  }
});

renderContent();
setHeaderState();
