// ── Data ───────────────────────────────────────────────────────────────────

const TAGLINE_TRANSLATIONS = [
  { code: "EN", lang: "English",    text: "Every word, in every language, in real time.",                 cls: "" },
  { code: "ES", lang: "Español",    text: "Cada palabra, en cada idioma, en tiempo real.",                cls: "" },
  { code: "FR", lang: "Français",   text: "Chaque mot, dans chaque langue, en temps réel.",               cls: "" },
  { code: "DE", lang: "Deutsch",    text: "Jedes Wort, in jeder Sprache, in Echtzeit.",                   cls: "" },
  { code: "PT", lang: "Português",  text: "Cada palavra, em cada idioma, em tempo real.",                 cls: "" },
  { code: "IT", lang: "Italiano",   text: "Ogni parola, in ogni lingua, in tempo reale.",                 cls: "italic" },
  { code: "JA", lang: "日本語",       text: "すべての言葉を、すべての言語で、リアルタイムに。",                cls: "lang-ja" },
  { code: "KO", lang: "한국어",       text: "모든 말을, 모든 언어로, 실시간으로.",                            cls: "lang-ko" },
  { code: "ZH", lang: "中文",         text: "每一个字，每一种语言，实时呈现。",                              cls: "lang-cn" },
  { code: "AR", lang: "العربية",    text: "كل كلمة، بكل لغة، في الوقت الفعلي.",                          cls: "lang-ar" },
  { code: "RU", lang: "Русский",    text: "Каждое слово, на каждом языке, в реальном времени.",           cls: "" },
  { code: "HI", lang: "हिन्दी",       text: "हर शब्द, हर भाषा में, वास्तविक समय में।",                    cls: "lang-hi" },
  { code: "TR", lang: "Türkçe",     text: "Her kelime, her dilde, gerçek zamanlı.",                       cls: "" },
  { code: "NL", lang: "Nederlands", text: "Elk woord, in elke taal, in real-time.",                       cls: "" },
  { code: "SV", lang: "Svenska",    text: "Varje ord, på varje språk, i realtid.",                        cls: "" },
  { code: "VI", lang: "Tiếng Việt", text: "Mọi lời nói, mọi ngôn ngữ, theo thời gian thực.",              cls: "" },
  { code: "PL", lang: "Polski",     text: "Każde słowo, w każdym języku, w czasie rzeczywistym.",         cls: "" },
  { code: "ID", lang: "Bahasa",     text: "Setiap kata, dalam setiap bahasa, secara langsung.",           cls: "" },
];

const DEMO_SCRIPT = [
  { en: "Good evening. Welcome to the opening of Frequency 2026.",
    tr: {
      es: "Buenas tardes. Bienvenidos a la inauguración de Frequency 2026.",
      fr: "Bonsoir. Bienvenue à l'ouverture de Frequency 2026.",
      ja: "皆さん、こんばんは。Frequency 2026の開幕にようこそ。",
      ar: "مساء الخير. مرحبًا بكم في افتتاح فريكوينسي 2026.",
    } },
  { en: "We have eighteen thousand of you in the room tonight, from sixty-four countries.",
    tr: {
      es: "Esta noche somos dieciocho mil personas, de sesenta y cuatro países.",
      fr: "Ce soir, nous sommes dix-huit mille, venus de soixante-quatre pays.",
      ja: "今夜は六十四か国から、一万八千名の皆様にお集まりいただいています。",
      ar: "نحن الليلة ثمانية عشر ألفًا في القاعة، من أربعٍ وستين دولة.",
    } },
  { en: "And every one of you will hear this talk in your own language.",
    tr: {
      es: "Y cada uno escuchará esta charla en su propio idioma.",
      fr: "Et chacun d'entre vous l'entendra dans sa propre langue.",
      ja: "そして全員が、自分の言語でこの講演を聴くことになります。",
      ar: "وكل واحدٍ منكم سيسمع هذا الحديث بلغته.",
    } },
  { en: "Let's begin.",
    tr: {
      es: "Comencemos.",
      fr: "Commençons.",
      ja: "では、始めましょう。",
      ar: "لنبدأ.",
    } },
];

const DEMO_LANGS = [
  { code: "es", name: "Spanish",  flag: "ES", listeners: 4218, cls: "" },
  { code: "fr", name: "French",   flag: "FR", listeners: 2107, cls: "" },
  { code: "ja", name: "Japanese", flag: "JP", listeners: 1894, cls: "lang-ja" },
  { code: "ar", name: "Arabic",   flag: "AE", listeners: 1623, cls: "lang-ar" },
];

const USE_CASES = [
  { title: "Global conferences",        meta: "Keynotes · Breakouts · Tradeshows", desc: "Captions on the screen, audio in the ear. Up to 36 simultaneous languages per session.", img: "AUDITORIUM / WIDE SHOT" },
  { title: "Concerts & touring",        meta: "Festivals · Theatres · Arenas",     desc: "Translate stage banter and lyrics for international tours. Latency under 800ms.",       img: "STAGE LIGHTS / CROWD" },
  { title: "Religious services",        meta: "Weekly · Holy days · Pilgrimages",  desc: "Bring liturgy, sermon and song to a multilingual congregation across the room or the world.", img: "SANCTUARY INTERIOR" },
  { title: "Corporate town halls",      meta: "All‑hands · Earnings · Trainings",  desc: "Caption every all-hands in 40+ languages and ship the transcripts to your wiki the same hour.", img: "OFFICE STAGE / SCREENS" },
  { title: "Live broadcasts",           meta: "Sports · News · OTT streaming",     desc: "Embed translated tracks straight into your stream. SRT, WebRTC, HLS, SCTE markers — all supported.", img: "STUDIO CONTROL ROOM" },
  { title: "Government & multilateral", meta: "Summits · Hearings · Press",        desc: "Booth-grade interpreters, end-to-end encryption, certified records on demand.",      img: "PLENARY HALL" },
];

const HOW_IT_WORKS = [
  { n: "01", title: "Brief us",        when: "T − 7 days", body: "Tell us your event date, languages, and channels. We staff a team of human interpreters and an AI co-pilot inside an hour." },
  { n: "02", title: "Go live",         when: "Event time", body: "Our crew runs alongside yours — onsite or remote. Translated captions, audio and feeds flow to your screens, app, or broadcast." },
  { n: "03", title: "Archive & share", when: "T + 6 hrs",  body: "Within six hours of close, you get cleaned transcripts, dubbed video and a searchable index in every language you ran." },
];

const STATS = [
  { k: "168",    v: "languages on call" },
  { k: "<800ms", v: "median latency" },
  { k: "1,400+", v: "interpreters on staff" },
  { k: "12.4M",  v: "minutes translated in 2025" },
];

const PRICING = [
  { tier: "Single event", price: "from $4,800", per: "per event",   features: ["Up to 6 languages", "Captions + listener audio", "1 production manager", "24-hour archive"] },
  { tier: "Season pass",  price: "from $38k",   per: "per quarter", features: ["Up to 24 languages", "Captions + audio + broadcast", "Dedicated crew of 4", "Full transcript archive"], featured: true },
  { tier: "Enterprise",   price: "Contact us",  per: "annual",      features: ["Unlimited languages & events", "On-prem or private cloud", "Compliance & audit logs", "SLA-backed latency"] },
];

const LANGUAGE_WALL = [
  "English","Mandarin","Spanish","Hindi","Arabic","Bengali","Portuguese","Russian","Japanese","Punjabi",
  "German","Korean","French","Turkish","Vietnamese","Telugu","Marathi","Tamil","Italian","Polish",
  "Ukrainian","Persian","Pashto","Swahili","Yoruba","Igbo","Hausa","Amharic","Zulu","Xhosa",
  "Afrikaans","Dutch","Flemish","Danish","Norwegian","Swedish","Finnish","Icelandic","Greek","Czech",
  "Slovak","Slovenian","Croatian","Serbian","Bosnian","Bulgarian","Romanian","Hungarian","Estonian","Latvian",
  "Lithuanian","Albanian","Macedonian","Georgian","Armenian","Azerbaijani","Kazakh","Uzbek","Kyrgyz","Tajik",
  "Mongolian","Tibetan","Burmese","Thai","Lao","Khmer","Tagalog","Cebuano","Indonesian","Malay",
  "Javanese","Sundanese","Hebrew","Yiddish","Maltese","Catalan","Basque","Galician","Welsh","Irish",
  "Scottish Gaelic","Cornish","Breton","Esperanto","Quechua","Aymara","Guaraní","Náhuatl","K'iche'","Haitian Creole",
  "Jamaican Patois","ASL","BSL","LSF","DGS","JSL","Auslan","Inuktitut","Māori","Samoan",
];

const MARQUEE_ITEMS = [
  "Frequency 2026", "Bayer Global AGM", "Lagos Music Week",
  "WHO Geneva", "Kyoto Climate Forum", "Riverside Church",
  "Wimbledon Network Feed", "ICC The Hague", "Sónar Festival",
  "Vatican Easter Vigil", "OpenInfra Tokyo", "AU Summit Addis",
];

// ── Helpers ─────────────────────────────────────────────────────────────────

const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class")        node.className = v;
    else if (k === "style")   Object.assign(node.style, v);
    else if (k === "html")    node.innerHTML = v;
    else if (k === "text")    node.textContent = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
    else                       node.setAttribute(k, v);
  }
  for (const c of [].concat(children)) {
    if (c == null || c === false) continue;
    node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
  }
  return node;
}

const arrowSvg = () =>
  `<svg class="btn-arrow" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M1 7h12M8 2l5 5-5 5"/></svg>`;

const pad2 = (n) => String(n).padStart(2, "0");

// ── Hero ────────────────────────────────────────────────────────────────────

(function initHero() {
  const total = TAGLINE_TRANSLATIONS.length;
  let idx = 0;
  let paused = false;
  let timer = null;

  const textEl = $("#hero-ticker-text");
  const sourceCodeEl = $("#hero-source-code");
  const sourceLangEl = $("#hero-source-lang");
  const counterEl = $("#hero-ticker-counter");
  const chipsEl = $("#hero-chips");
  const tickerEl = $("#hero-ticker");

  // Render chips
  TAGLINE_TRANSLATIONS.forEach((t, i) => {
    const b = el("button", {
      class: "hero-chip mono",
      type: "button",
      "data-idx": i,
      "aria-label": `Show ${t.lang}`,
    }, t.code);
    b.addEventListener("click", () => { go(i); });
    chipsEl.appendChild(b);
  });
  const chips = $$(".hero-chip", chipsEl);

  function render() {
    const t = TAGLINE_TRANSLATIONS[idx];
    // restart fade-up animation
    textEl.className = `display hero-ticker-text ${t.cls}`.trim();
    textEl.textContent = t.text;
    textEl.style.animation = "none";
    // force reflow then restore
    void textEl.offsetWidth;
    textEl.style.animation = "";
    sourceCodeEl.textContent = `Source · ${t.code}`;
    sourceLangEl.textContent = t.lang;
    counterEl.textContent = `${pad2(idx + 1)} / ${pad2(total)}`;
    chips.forEach((c, i) => c.classList.toggle("is-active", i === idx));
  }

  function tick() {
    idx = (idx + 1) % total;
    render();
  }

  function start() {
    stop();
    timer = setInterval(tick, 2400);
  }

  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  function go(i) {
    idx = i;
    render();
    if (!paused) start();
  }

  tickerEl.addEventListener("mouseenter", () => { paused = true;  stop(); });
  tickerEl.addEventListener("mouseleave", () => { paused = false; start(); });

  render();
  start();
})();

// ── Marquee ─────────────────────────────────────────────────────────────────

(function initMarquee() {
  const track = $("#marquee-track");
  // Duplicate three times so the -33.333% translate seams invisibly.
  const set = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  set.forEach((x, i) => {
    track.appendChild(el("span", {
      class: `marquee-item ${i % 4 === 1 ? "italic" : ""}`.trim(),
    }, [x, " ", el("span", { class: "spark" }, "✦")]));
  });
})();

// ── Live demo ───────────────────────────────────────────────────────────────

(function initDemo() {
  let scriptIdx = 0;
  let playing = true;
  let elapsed = 847;            // seconds into the event
  let lineTimer = null;         // setTimeout for advancing
  let elapsedTimer = null;      // setInterval for clock
  let typingCancellers = [];    // typeInto cleanups for current line

  const SOURCE_SPEED = 30;      // ms/char for English source
  const TRACK_SPEED = 36;       // ms/char for tracks
  const INTERP_DELAY = 280;     // simulated interpreter gap
  const LINE_DWELL = 1400;      // pause after typing finishes

  const sourceEl = $("#demo-source-text");
  const lineLabel = $("#demo-line-label");
  const tracksWrap = $("#demo-tracks-list");
  const elapsedEl = $("#demo-elapsed");
  const playBtn = $("#demo-play");

  // Build tracks once (one row per language).
  DEMO_LANGS.forEach((l) => {
    const row = el("div", { class: "demo-track", "data-code": l.code }, [
      el("div", {}, [
        el("div", { class: "mono demo-track-flag" }, l.flag),
        el("div", { class: "demo-track-name" }, l.name),
      ]),
      el("div", {
        class: `demo-track-text ${l.cls}`.trim(),
        "data-text-for": l.code,
      }),
      el("div", { class: "demo-track-meta" }, [
        el("div", { class: "mono demo-track-listeners" }, l.listeners.toLocaleString()),
        el("div", { class: "eyebrow" }, "listeners"),
      ]),
    ]);
    tracksWrap.appendChild(row);
  });

  function typeInto(node, text, { speed, startDelay = 0, caretColor }) {
    let cancelled = false;
    let i = 0;
    let timeoutId = null;

    node.textContent = "";
    const caret = el("span", {
      class: `caret${caretColor ? " caret-accent" : ""}`,
    });
    node.appendChild(caret);

    const tick = () => {
      if (cancelled) return;
      i++;
      // Re-render text + caret. caret removed once finished.
      node.textContent = text.slice(0, i);
      if (i < text.length) {
        node.appendChild(caret);
        timeoutId = setTimeout(tick, speed);
      }
    };
    timeoutId = setTimeout(tick, startDelay);

    return () => {
      cancelled = true;
      if (timeoutId) clearTimeout(timeoutId);
    };
  }

  function cancelTyping() {
    typingCancellers.forEach((c) => c());
    typingCancellers = [];
  }

  function renderLine() {
    cancelTyping();
    const line = DEMO_SCRIPT[scriptIdx];
    lineLabel.textContent = `line ${pad2(scriptIdx + 1)} of ${pad2(DEMO_SCRIPT.length)}`;

    if (playing) {
      typingCancellers.push(
        typeInto(sourceEl, line.en, { speed: SOURCE_SPEED, startDelay: 0, caretColor: true })
      );
      DEMO_LANGS.forEach((l) => {
        const node = $(`[data-text-for="${l.code}"]`, tracksWrap);
        typingCancellers.push(
          typeInto(node, line.tr[l.code], { speed: TRACK_SPEED, startDelay: INTERP_DELAY })
        );
      });
    } else {
      // When paused, show the line statically without caret/typing
      sourceEl.textContent = line.en;
      DEMO_LANGS.forEach((l) => {
        const node = $(`[data-text-for="${l.code}"]`, tracksWrap);
        node.textContent = line.tr[l.code];
      });
    }

    if (lineTimer) clearTimeout(lineTimer);
    if (playing) {
      const longest = Math.max(line.en.length, ...Object.values(line.tr).map((s) => s.length));
      const duration = INTERP_DELAY + longest * TRACK_SPEED + LINE_DWELL;
      lineTimer = setTimeout(() => {
        scriptIdx = (scriptIdx + 1) % DEMO_SCRIPT.length;
        renderLine();
      }, duration);
    }
  }

  function tickClock() {
    elapsed += 1;
    const mm = pad2(Math.floor(elapsed / 60));
    const ss = pad2(elapsed % 60);
    elapsedEl.textContent = `${mm}:${ss}`;
  }

  function startClock() {
    if (elapsedTimer) return;
    elapsedTimer = setInterval(tickClock, 1000);
  }

  function stopClock() {
    if (elapsedTimer) { clearInterval(elapsedTimer); elapsedTimer = null; }
  }

  function setPlaying(next) {
    playing = next;
    playBtn.setAttribute("data-playing", String(playing));
    playBtn.setAttribute("aria-label", playing ? "Pause" : "Play");
    playBtn.innerHTML = playing
      ? `<svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor"><rect width="3" height="12" rx="1"/><rect x="7" width="3" height="12" rx="1"/></svg>`
      : `<svg width="11" height="12" viewBox="0 0 11 12" fill="currentColor"><path d="M1 1l9 5-9 5z"/></svg>`;
    if (playing) { startClock(); renderLine(); }
    else         { stopClock();  cancelTyping(); if (lineTimer) clearTimeout(lineTimer); }
  }

  playBtn.addEventListener("click", () => setPlaying(!playing));

  // Initial state
  const mm = pad2(Math.floor(elapsed / 60));
  const ss = pad2(elapsed % 60);
  elapsedEl.textContent = `${mm}:${ss}`;
  setPlaying(true);
})();

// ── Use cases ───────────────────────────────────────────────────────────────

(function initCases() {
  const wrap = $("#cases-grid");
  USE_CASES.forEach((u, i) => {
    wrap.appendChild(
      el("div", { class: "case" }, [
        el("div", { class: "case-meta" }, [
          el("span", { class: "mono case-num" }, `0${i + 1}`),
          el("span", { class: "eyebrow" }, u.meta),
        ]),
        el("div", { class: "ph case-ph" }, el("span", { class: "ph-label" }, u.img)),
        el("h3", { class: "display case-title" }, u.title),
        el("p", { class: "case-desc" }, u.desc),
      ])
    );
  });
})();

// ── How it works ────────────────────────────────────────────────────────────

(function initHow() {
  const wrap = $("#how-grid");
  HOW_IT_WORKS.forEach((s) => {
    wrap.appendChild(
      el("div", { class: "how-step" }, [
        el("div", { class: "how-step-meta" }, [
          el("span", { class: "mono how-step-n" }, s.n),
          el("span", { class: "eyebrow" }, s.when),
        ]),
        el("h3", { class: "display how-step-title" }, s.title),
        el("p", { class: "how-step-body" }, s.body),
      ])
    );
  });
})();

// ── Stats ───────────────────────────────────────────────────────────────────

(function initStats() {
  const wrap = $("#stats-grid");
  STATS.forEach((s, i) => {
    wrap.appendChild(
      el("div", { class: "stat" }, [
        el("div", { class: `display stat-k ${i === 1 ? "accent" : ""}`.trim() }, s.k),
        el("div", { class: "stat-v" }, s.v),
      ])
    );
  });
})();

// ── Language wall ───────────────────────────────────────────────────────────

(function initLangWall() {
  const wrap = $("#lang-wall");
  LANGUAGE_WALL.forEach((l, i) => {
    const word = el("span", {
      class: `lang-word display ${i % 7 === 3 ? "italic" : ""}`.trim(),
      "data-idx": i,
    }, l);
    wrap.appendChild(word);
    if (i < LANGUAGE_WALL.length - 1) {
      wrap.appendChild(el("span", { class: "lang-word-sep" }, " · "));
    }
  });

  const words = $$(".lang-word", wrap);
  words.forEach((w, i) => {
    w.addEventListener("mouseenter", () => {
      wrap.classList.add("is-hovering");
      words.forEach((x, j) => x.classList.toggle("is-active", j === i));
    });
    w.addEventListener("mouseleave", () => {
      wrap.classList.remove("is-hovering");
      words.forEach((x) => x.classList.remove("is-active"));
    });
  });
})();

// ── Pricing ─────────────────────────────────────────────────────────────────

(function initPricing() {
  const wrap = $("#pricing-grid");
  PRICING.forEach((p) => {
    const cta = el("button", {
      class: `btn ${p.featured ? "btn-accent" : "btn-ghost"} pricing-cta`,
      type: "button",
    });
    cta.innerHTML = `${p.tier === "Enterprise" ? "Talk to sales" : "Get a quote"}${arrowSvg()}`;
    cta.addEventListener("click", scrollToQuote);

    wrap.appendChild(
      el("div", { class: `pricing-card ${p.featured ? "featured" : ""}`.trim() }, [
        p.featured ? el("span", { class: "eyebrow pricing-badge" }, "★ Most booked") : null,
        el("span", { class: "eyebrow pricing-tier" }, p.tier),
        el("div", { class: "pricing-price" }, p.price),
        el("div", { class: "mono pricing-per" }, p.per),
        el("ul", { class: "pricing-features" },
          p.features.map((f) => el("li", {}, f))),
        cta,
      ])
    );
  });
})();

// ── Quote form ──────────────────────────────────────────────────────────────

(function initQuote() {
  const section = $("#quote-section");
  const form = $("#quote-form");
  const success = $("#quote-success");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.style.display = "none";
    section.querySelector(".quote-head").style.display = "none";
    success.style.display = "block";
    window.scrollTo({
      top: section.getBoundingClientRect().top + window.scrollY - 60,
      behavior: "smooth",
    });
  });

  $("#quote-success-btn").addEventListener("click", () => {
    success.style.display = "none";
    form.style.display = "";
    section.querySelector(".quote-head").style.display = "";
    form.reset();
  });
})();

// ── Smooth scrolling for nav anchors + book-quote buttons ──────────────────

function scrollToQuote() {
  const el = document.getElementById("quote-section");
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 60;
  window.scrollTo({ top, behavior: "smooth" });
}

(function initScrolling() {
  // Nav anchors
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href").slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 60;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  // Book-a-quote buttons (data-book attribute)
  $$('[data-book]').forEach((b) => {
    b.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToQuote();
    });
  });

  // Brand wordmark → back to top
  $$('[data-scroll-top]').forEach((b) => {
    b.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
})();
