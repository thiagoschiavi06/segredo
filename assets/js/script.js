(function () {
  const config = window.siteConfig || {};

  const elements = {
    brandText: document.getElementById("brandText"),
    badgeText: document.getElementById("badgeText"),
    heroTitle: document.getElementById("heroTitle"),
    startDateLabel: document.getElementById("startDateLabel"),
    heroSubtitle: document.getElementById("heroSubtitle"),
    heroSignature: document.getElementById("heroSignature"),
    daysValue: document.getElementById("daysValue"),
    hoursValue: document.getElementById("hoursValue"),
    minutesValue: document.getElementById("minutesValue"),
    secondsValue: document.getElementById("secondsValue"),
    counterDetail: document.getElementById("counterDetail"),
    featuredGallery: document.getElementById("featuredGallery"),
    introTitle: document.getElementById("introTitle"),
    introText: document.getElementById("introText"),
    reasonsGrid: document.getElementById("reasonsGrid"),
    timelineList: document.getElementById("timelineList"),
    galleryTitle: document.getElementById("galleryTitle"),
    galleryDescription: document.getElementById("galleryDescription"),
    galleryGrid: document.getElementById("galleryGrid"),
    featuredQuote: document.getElementById("featuredQuote"),
    letterTitle: document.getElementById("letterTitle"),
    letterGreeting: document.getElementById("letterGreeting"),
    letterParagraphs: document.getElementById("letterParagraphs"),
    letterClosing: document.getElementById("letterClosing"),
    letterSignature: document.getElementById("letterSignature"),
    footerNote: document.getElementById("footerNote"),
    lightbox: document.getElementById("lightbox"),
    lightboxImage: document.getElementById("lightboxImage"),
    lightboxTitle: document.getElementById("lightboxTitle"),
    lightboxHint: document.getElementById("lightboxHint"),
    closeLightbox: document.getElementById("closeLightbox")
  };

  const metaDescription = document.querySelector('meta[name="description"]');
  const floatingHearts = document.querySelector(".floating-hearts");

  const hero = config.hero || {};
  const intro = config.intro || {};
  const gallery = config.gallery || {};
  const letter = config.letter || {};

  const startDate = buildDate(hero.startDate);
  const formattedDate = formatNumericDate(startDate);

  applyMeta();
  applyStaticText();
  buildFeaturedGallery(config.featuredPhotos || []);
  buildReasons(config.reasons || []);
  buildTimeline(config.timeline || []);
  buildGallery(gallery.items || []);
  buildLetter(letter);
  createHearts();
  setupRevealObserver();
  setupLightbox();
  startCounter();

  function applyMeta() {
    if (config.meta && config.meta.pageTitle) {
      document.title = config.meta.pageTitle;
    }

    if (metaDescription && config.meta && config.meta.pageDescription) {
      metaDescription.setAttribute("content", config.meta.pageDescription);
    }
  }

  function applyStaticText() {
    setText(elements.brandText, getValue(config.meta && config.meta.brandText, "nosso universo"));
    setText(elements.badgeText, getValue(hero.badge, "Dia dos Namorados • Nosso amor"));
    setText(elements.heroTitle, getValue(hero.title, "Te amo desde"));
    setText(elements.startDateLabel, formattedDate);
    setText(
      elements.heroSubtitle,
      getValue(
        hero.subtitle,
        "E cada segundo ao seu lado so confirma que o meu lugar favorito no mundo e perto de voce."
      )
    );
    setText(elements.heroSignature, getValue(hero.signature, "Feito com amor por [Seu nome]"));
    setText(elements.introTitle, getValue(intro.title, "Voce e a minha pessoa favorita"));
    setText(
      elements.introText,
      getValue(
        intro.text,
        "Este site e um cantinho para guardar memorias, fotos, frases e tudo aquilo que faz o meu coracao sorrir quando penso em voce."
      )
    );
    setText(elements.galleryTitle, getValue(gallery.title, "Muitos momentos nossos"));
    setText(
      elements.featuredQuote,
      getValue(config.quote, "Voce e o meu presente favorito em todos os dias do ano.")
    );
    setText(elements.letterTitle, getValue(letter.title, "O que eu sempre vou querer te lembrar"));
    setText(elements.letterGreeting, getValue(letter.greeting, "Meu amor,"));
    setText(elements.letterClosing, getValue(letter.closing, "Com todo o meu amor,"));
    setText(elements.letterSignature, getValue(letter.signature, "Thiago"));
    setText(elements.footerNote, getValue(config.footer && config.footer.note, "Nosso amor, nossa historia, nosso cantinho."));
  }

  function buildFeaturedGallery(items) {
    if (!elements.featuredGallery) return;

    const list = items.length ? items.slice(0, 4) : (gallery.items || []).slice(0, 4);
    elements.featuredGallery.innerHTML = "";

    list.forEach((item, index) => {
      const card = createPhotoCard(item, {
        variant: "featured",
        fallbackTitle: `Destaque ${String(index + 1).padStart(2, "0")}`,
        fallbackHint: `Substitua por destaque-${String(index + 1).padStart(2, "0")}.jpg`
      });
      elements.featuredGallery.appendChild(card);
    });
  }

  function buildReasons(items) {
    if (!elements.reasonsGrid) return;
    elements.reasonsGrid.innerHTML = "";

    items.forEach((reason, index) => {
      const article = document.createElement("article");
      article.className = "reason-card reveal";
      article.setAttribute("data-number", String(index + 1).padStart(2, "0"));

      const text = document.createElement("p");
      text.textContent = reason;

      article.appendChild(text);
      elements.reasonsGrid.appendChild(article);
    });
  }

  function buildTimeline(items) {
    if (!elements.timelineList) return;
    elements.timelineList.innerHTML = "";

    items.forEach((item) => {
      const article = document.createElement("article");
      article.className = "timeline-item reveal";

      const time = document.createElement("time");
      time.textContent = getValue(item.date, "Momento especial");

      const title = document.createElement("h3");
      title.textContent = getValue(item.title, "Nossa historia continua");

      const text = document.createElement("p");
      text.textContent = getValue(item.text, "Escreva aqui uma lembranca especial de voces.");

      article.appendChild(time);
      article.appendChild(title);
      article.appendChild(text);
      elements.timelineList.appendChild(article);
    });
  }

  function buildGallery(items) {
    if (!elements.galleryGrid) return;
    elements.galleryGrid.innerHTML = "";

    items.forEach((item, index) => {
      const card = createPhotoCard(item, {
        variant: "gallery",
        fallbackTitle: ``,
        fallbackHint: ``
      });

      const size = getValue(item.size, "default");
      if (size && size !== "default") {
        card.classList.add(`photo-card--${size}`);
      }

      elements.galleryGrid.appendChild(card);
    });
  }

  function buildLetter(letterConfig) {
    if (!elements.letterParagraphs) return;
    elements.letterParagraphs.innerHTML = "";

    const paragraphs = Array.isArray(letterConfig.paragraphs) ? letterConfig.paragraphs : [];
    paragraphs.forEach((paragraph) => {
      const p = document.createElement("p");
      p.textContent = paragraph;
      elements.letterParagraphs.appendChild(p);
    });
  }

  function createPhotoCard(item, options) {
    const fallbackTitle = getValue(options.fallbackTitle, "");
    const fallbackHint = getValue(options.fallbackHint, "");
    const title = getValue(item.title, fallbackTitle);
    const hint = getValue(item.hint, fallbackHint);
    const badge = getValue(item.badge, fallbackTitle);
    const src = getValue(item.file, "");

    const button = document.createElement("button");
    button.type = "button";
    button.className = "photo-card reveal";
    button.setAttribute("aria-label", `${title}. Toque para ampliar.`);

    const image = document.createElement("img");
    image.loading = "lazy";
    image.alt = title;
    image.src = src;
    image.dataset.title = title;
    image.dataset.hint = hint;
    image.dataset.fallbackTitle = fallbackTitle;
    image.dataset.fallbackHint = fallbackHint;
    image.onerror = function handleError() {
      if (image.dataset.placeholderApplied === "true") return;
      image.dataset.placeholderApplied = "true";
      image.src = createPlaceholderDataUrl(fallbackTitle);
    };

    const badgeElement = document.createElement("span");
    badgeElement.className = "photo-card-badge";
    badgeElement.textContent = badge;

    const meta = document.createElement("span");
    meta.className = "photo-card-meta";

    const strong = document.createElement("strong");
    strong.textContent = title;

    const small = document.createElement("span");
    small.textContent = hint;

    meta.appendChild(strong);
    meta.appendChild(small);

    button.appendChild(image);
    button.appendChild(badgeElement);
    button.appendChild(meta);

    button.addEventListener("click", () => {
      openLightbox({
        src: image.currentSrc || image.src,
        title,
        hint
      });
    });

    return button;
  }

  function setupLightbox() {
    if (!elements.lightbox || !elements.closeLightbox) return;

    elements.closeLightbox.addEventListener("click", closeLightbox);

    elements.lightbox.addEventListener("click", (event) => {
      if (event.target === elements.lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeLightbox();
      }
    });
  }

  function openLightbox(payload) {
    if (!elements.lightbox) return;

    elements.lightboxImage.src = payload.src;
    elements.lightboxImage.alt = payload.title;
    setText(elements.lightboxTitle, payload.title);
    setText(elements.lightboxHint, payload.hint);

    elements.lightbox.classList.add("is-open");
    elements.lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
  }

  function closeLightbox() {
    if (!elements.lightbox) return;

    elements.lightbox.classList.remove("is-open");
    elements.lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
  }

  function startCounter() {
    updateCounter();
    window.setInterval(updateCounter, 1000);
  }

  function updateCounter() {
    const now = new Date();
    const diff = Math.max(0, now.getTime() - startDate.getTime());
    const totalSeconds = Math.floor(diff / 1000);
    const totalDays = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const calendarElapsed = getCalendarElapsed(startDate, now);

    setText(elements.daysValue, padNumber(totalDays, 4));
    setText(elements.hoursValue, padNumber(hours, 2));
    setText(elements.minutesValue, padNumber(minutes, 2));
    setText(elements.secondsValue, padNumber(seconds, 2));

    const parts = [];
    if (calendarElapsed.years > 0) {
      parts.push(pluralize(calendarElapsed.years, "ano", "anos"));
    }
    if (calendarElapsed.months > 0) {
      parts.push(pluralize(calendarElapsed.months, "mes", "meses"));
    }
    if (calendarElapsed.days > 0 || parts.length === 0) {
      parts.push(pluralize(calendarElapsed.days, "dia", "dias"));
    }

    const detailText = `${joinWithCommas(parts)} de amor desde ${formatLongDate(startDate)}.`;
    setText(elements.counterDetail, detailText);
  }

  function getCalendarElapsed(start, end) {
    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let days = end.getDate() - start.getDate();

    if (end.getHours() < start.getHours() || (end.getHours() === start.getHours() && end.getMinutes() < start.getMinutes())) {
      days -= 1;
    }

    if (days < 0) {
      months -= 1;
      const previousMonthLastDay = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
      days += previousMonthLastDay;
    }

    if (months < 0) {
      years -= 1;
      months += 12;
    }

    return {
      years: Math.max(0, years),
      months: Math.max(0, months),
      days: Math.max(0, days)
    };
  }

  function createHearts() {
    if (!floatingHearts || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const isSmallScreen = window.matchMedia("(max-width: 640px)").matches;
    const count = isSmallScreen ? 14 : 22;
    const glyphs = ["❤", "♡", "♥"];

    floatingHearts.innerHTML = "";

    for (let index = 0; index < count; index += 1) {
      const heart = document.createElement("span");
      heart.className = "heart";
      heart.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.fontSize = `${12 + Math.random() * 20}px`;
      heart.style.opacity = `${0.2 + Math.random() * 0.55}`;
      heart.style.animationDuration = `${9 + Math.random() * 10}s`;
      heart.style.animationDelay = `${Math.random() * -18}s`;
      heart.style.setProperty("--drift", `${-24 + Math.random() * 48}px`);
      floatingHearts.appendChild(heart);
    }
  }

  function setupRevealObserver() {
    const revealElements = Array.from(document.querySelectorAll(".reveal"));
    if (!revealElements.length) return;

    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach((element) => observer.observe(element));
  }

  function createPlaceholderDataUrl(label) {
    const safeLabel = escapeHtml(label || "Foto");
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">
        <defs>
          <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stop-color="#131827" />
            <stop offset="100%" stop-color="#090c13" />
          </linearGradient>
          <linearGradient id="stroke" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stop-color="#ff4d82" stop-opacity="0.8" />
            <stop offset="100%" stop-color="#8a7dff" stop-opacity="0.7" />
          </linearGradient>
        </defs>
        <rect width="800" height="1000" fill="url(#bg)" rx="52" />
        <rect x="34" y="34" width="732" height="932" rx="38" fill="none" stroke="url(#stroke)" stroke-opacity="0.55" stroke-width="3" stroke-dasharray="12 14" />
        <circle cx="400" cy="360" r="70" fill="#ff4d82" fill-opacity="0.18" />
        <text x="400" y="385" text-anchor="middle" fill="#ffdce8" font-size="90" font-family="Arial, Helvetica, sans-serif">❤</text>
        <text x="400" y="560" text-anchor="middle" fill="#f6f7ff" font-size="48" font-family="Arial, Helvetica, sans-serif" font-weight="700">${safeLabel}</text>
        <text x="400" y="620" text-anchor="middle" fill="#aab0c3" font-size="26" font-family="Arial, Helvetica, sans-serif">adicione sua foto aqui</text>
      </svg>
    `;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function buildDate(rawDate) {
    const input = rawDate || {};
    return new Date(
      Number(input.year || 2022),
      Number(input.month || 11) - 1,
      Number(input.day || 29),
      Number(input.hour || 0),
      Number(input.minute || 0),
      Number(input.second || 0),
      0
    );
  }

  function formatNumericDate(date) {
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    }).format(date);
  }

  function formatLongDate(date) {
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    }).format(date);
  }

  function padNumber(value, minDigits) {
    const number = Number.isFinite(value) ? Math.max(0, value) : 0;
    return String(number).padStart(minDigits, "0");
  }

  function pluralize(value, singular, plural) {
    return `${value} ${value === 1 ? singular : plural}`;
  }

  function joinWithCommas(items) {
    if (!items.length) return "0 dias";
    if (items.length === 1) return items[0];
    if (items.length === 2) return `${items[0]} e ${items[1]}`;
    return `${items.slice(0, -1).join(", ")} e ${items[items.length - 1]}`;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setText(element, value) {
    if (element) {
      element.textContent = value;
    }
  }

  function getValue(value, fallback) {
    return typeof value === "string" && value.trim() ? value : fallback;
  }
})();
