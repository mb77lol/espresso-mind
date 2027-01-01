/* Espresso Mind — site interactions.
   Static, dependency-free (except the vendored Three.js module for the 3D hero).
   No analytics, no cookies, no network calls. */

/* --------------------------------------------------------------------------
   Sample memory notes — used by the 3D constellation AND the recall preview.
   They mirror the kinds of notes the real plugin stores (rules, preferences,
   facts, decisions, lessons) so the demos stay honest about what it looks like.
   -------------------------------------------------------------------------- */

/* --------------------------------------------------------------------------
   Sample memory notes — used by the 3D constellation AND the recall preview.
   These are 100% fictional demo notes for a pretend app called "Aurora Notes".
   Nothing here describes the real user, their machine, or their preferences.
   -------------------------------------------------------------------------- */

const MEMORIES = [
  {
    title: "Rule: never ship on Fridays",
    body: "Production deploys wait until Monday morning. Emergency fixes need a second reviewer and a rollback plan.",
    type: "rule", scope: "global", importance: 4, daysAgo: 1, strength: 6,
    tags: ["release", "workflow"]
  },
  {
    title: "Preference: conventional commits",
    body: "Commit subjects stay under 72 characters in imperative mood — for example, fix: throttle sync retries.",
    type: "preference", scope: "global", importance: 3, daysAgo: 2, strength: 5,
    tags: ["git", "style"]
  },
  {
    title: "Fact: Aurora Notes v2.4 is live",
    body: "Aurora Notes 2.4 shipped with markdown tables, faster sync, and a refreshed onboarding tour.",
    type: "fact", scope: "project", importance: 3, daysAgo: 3, strength: 3,
    tags: ["aurora", "release", "changelog"]
  },
  {
    title: "Preference: dark theme for demos",
    body: "Screenshots and demo recordings use the dark theme with the Inter font at 15px.",
    type: "preference", scope: "global", importance: 3, daysAgo: 4, strength: 5,
    tags: ["design", "demos"]
  },
  {
    title: "Decision: Postgres for billing",
    body: "The billing service uses Postgres with read replicas; analytics queries never touch the primary.",
    type: "decision", scope: "project", importance: 4, daysAgo: 12, strength: 6,
    tags: ["architecture", "postgres"]
  },
  {
    title: "Lesson: minmax(0, 1fr) stops grid overflow",
    body: "Mobile grid tracks need minmax(0, 1fr) — long code lines blow out the layout instead of scrolling otherwise.",
    type: "lesson", scope: "project", importance: 2, daysAgo: 30, strength: 2,
    tags: ["css", "frontend"]
  },
  {
    title: "Fact: session cache uses memory",
    body: "The session cache lives in memory and expires entries after 30 minutes, keeping queries under 50 ms.",
    type: "fact", scope: "project", importance: 3, daysAgo: 8, strength: 4,
    tags: ["cache", "performance", "memory"]
  },
  {
    title: "Rule: never commit .env files",
    body: "Keep local secrets in .env files that are git-ignored, and rotate any key that ever lands in a commit.",
    type: "rule", scope: "global", importance: 4, daysAgo: 9, strength: 5,
    tags: ["security", "git", "secrets"]
  },
  {
    title: "Fact: webhook retries use backoff",
    body: "Failed webhooks retry after 1, 5, 30 and 120 minutes before parking in the dead-letter queue.",
    type: "fact", scope: "project", importance: 2, daysAgo: 15, strength: 3,
    tags: ["webhooks", "queue"]
  },
  {
    title: "Procedure: publish release notes",
    body: "Tag the release, add highlights to CHANGELOG.md, then run the deploy workflow from main.",
    type: "procedure", scope: "project", importance: 3, daysAgo: 20, strength: 4,
    tags: ["release", "docs"]
  },
  {
    title: "Fact: search ranks exact matches first",
    body: "Exact matches outrank partial matches; one typo still counts at 0.7 credit, and numbers must match exactly.",
    type: "fact", scope: "project", importance: 2, daysAgo: 45, strength: 2,
    tags: ["search", "ranking"]
  },
  {
    title: "Decision: archive instead of delete",
    body: "Deleting a note marks it archived so it can be restored later; only the retention job removes data permanently.",
    type: "decision", scope: "project", importance: 3, daysAgo: 25, strength: 4,
    tags: ["archive", "data"]
  },
  {
    title: "Fact: deploys run from main only",
    body: "The deploy workflow refuses tags or feature branches; every release ships from a green main build.",
    type: "fact", scope: "project", importance: 3, daysAgo: 60, strength: 2,
    tags: ["release", "ci"]
  },
  {
    title: "Fact: docs site is static HTML",
    body: "The Aurora Notes docs site is plain HTML, CSS and JavaScript — no framework, no analytics, no cookies.",
    type: "fact", scope: "project", importance: 2, daysAgo: 100, strength: 1,
    tags: ["docs", "static"]
  }
];

/* Nested micro-notes that live "inside" the six featured memory orbs.
   They are fictional demo notes too, and only appear in the 3D constellation
   when you zoom in close. Order: four notes per featured orb (MEMORIES[0..5]). */
const DETAILS = [
  /* 0 — Rule: never ship on Fridays */
  { title: "Why Friday freezes work", body: "A bad Friday deploy burns the weekend; waiting until Monday keeps rollback cheap and well-staffed.", type: "lesson", scope: "global", importance: 3, daysAgo: 9, strength: 4, tags: ["release", "risk"] },
  { title: "Hotfix exception", body: "Emergency fixes need a second reviewer and a written rollback plan before touching production.", type: "rule", scope: "global", importance: 3, daysAgo: 15, strength: 3, tags: ["release", "safety"] },
  { title: "Rollback plan template", body: "Name the previous tag, the database steps, and who verifies checkout before merging the fix.", type: "procedure", scope: "project", importance: 2, daysAgo: 20, strength: 3, tags: ["release", "runbook"] },
  { title: "Deploy freeze calendar", body: "Freezes cover Friday, weekends and public holidays; the deploy workflow lists the current dates.", type: "fact", scope: "project", importance: 2, daysAgo: 30, strength: 2, tags: ["release", "calendar"] },

  /* 1 — Preference: conventional commits */
  { title: "Imperative subject line", body: "Write fix:, feat: or docs: followed by an imperative verb — add, not added.", type: "preference", scope: "global", importance: 3, daysAgo: 3, strength: 4, tags: ["git", "style"] },
  { title: "72-character limit", body: "Keep the subject under 72 characters; move context and rationale into the commit body.", type: "preference", scope: "global", importance: 3, daysAgo: 5, strength: 3, tags: ["git", "style"] },
  { title: "Squash to one commit", body: "Squash work-in-progress commits into one clean change before opening a pull request.", type: "procedure", scope: "project", importance: 2, daysAgo: 7, strength: 3, tags: ["git", "review"] },
  { title: "Link the issue in the body", body: "Reference the tracked issue at the bottom of the commit body so history stays connected.", type: "preference", scope: "global", importance: 2, daysAgo: 11, strength: 3, tags: ["git", "tracking"] },

  /* 2 — Fact: Aurora Notes v2.4 is live */
  { title: "Markdown tables ship", body: "v2.4 renders GFM tables with sticky headers and horizontal scroll on narrow screens.", type: "fact", scope: "project", importance: 3, daysAgo: 2, strength: 4, tags: ["aurora", "markdown"] },
  { title: "Sync is twice as fast", body: "Delta sync now sends only changed blocks, cutting typical sync time from 1.2 s to 0.5 s.", type: "fact", scope: "project", importance: 3, daysAgo: 4, strength: 3, tags: ["aurora", "sync"] },
  { title: "New onboarding tour", body: "First-run users get a three-step tour covering notebooks, search and sharing.", type: "fact", scope: "project", importance: 2, daysAgo: 6, strength: 2, tags: ["aurora", "onboarding"] },
  { title: "Upgrade guide", body: "Run the migration script once; existing notebooks are backed up to workspace/backups first.", type: "procedure", scope: "project", importance: 3, daysAgo: 8, strength: 4, tags: ["aurora", "upgrade"] },

  /* 3 — Preference: dark theme for demos */
  { title: "Inter at 15px", body: "Body copy in screenshots uses Inter at 15px with 1.6 line height for crisp scaling.", type: "preference", scope: "global", importance: 2, daysAgo: 4, strength: 4, tags: ["design", "type"] },
  { title: "Warm accent palette", body: "Demos use a warm amber accent on graphite backgrounds instead of plain black.", type: "preference", scope: "global", importance: 2, daysAgo: 6, strength: 3, tags: ["design", "color"] },
  { title: "Capture at 2x", body: "Record and capture at 2x pixel density, then export 16:9 crops for the changelog.", type: "procedure", scope: "project", importance: 2, daysAgo: 10, strength: 3, tags: ["demos", "assets"] },
  { title: "No real user data in demos", body: "Use seeded sample notebooks for every screenshot and recording — never live workspace data.", type: "rule", scope: "project", importance: 4, daysAgo: 14, strength: 5, tags: ["demos", "privacy"] },

  /* 4 — Decision: Postgres for billing */
  { title: "Read replicas for analytics", body: "Analytics and monthly reports read from replicas so heavy scans never slow checkout.", type: "fact", scope: "project", importance: 3, daysAgo: 12, strength: 3, tags: ["postgres", "scaling"] },
  { title: "One schema per service", body: "Billing owns its schema; other services go through the API instead of reading tables.", type: "decision", scope: "project", importance: 3, daysAgo: 16, strength: 4, tags: ["architecture", "postgres"] },
  { title: "Migrations are forward-only", body: "Every migration ships backwards-compatible and is applied before the new service version deploys.", type: "rule", scope: "project", importance: 3, daysAgo: 18, strength: 3, tags: ["database", "deploy"] },
  { title: "Backups every six hours", body: "Automated snapshots run every six hours with point-in-time recovery kept for 14 days.", type: "procedure", scope: "project", importance: 3, daysAgo: 22, strength: 3, tags: ["backup", "postgres"] },

  /* 5 — Lesson: minmax(0, 1fr) stops grid overflow */
  { title: "Why the 0 minimum matters", body: "Grid tracks default to min-content width; a 0 minimum lets them shrink below long unbroken code lines.", type: "lesson", scope: "project", importance: 2, daysAgo: 24, strength: 3, tags: ["css", "layout"] },
  { title: "Scroll code inside cards", body: "Wrap pre blocks in overflow-x:auto so long lines scroll inside the card instead of widening the page.", type: "procedure", scope: "project", importance: 2, daysAgo: 26, strength: 3, tags: ["css", "code"] },
  { title: "Check scrollWidth in reviews", body: "Compare document scrollWidth with innerWidth after layout changes to catch hidden overflow early.", type: "procedure", scope: "project", importance: 2, daysAgo: 28, strength: 2, tags: ["css", "testing"] },
  { title: "Test at 360px first", body: "Start responsive checks at 360px wide, then widen up to desktop breakpoints.", type: "procedure", scope: "project", importance: 2, daysAgo: 35, strength: 2, tags: ["responsive", "testing"] }
];

const CHILDREN_PER = 4;
const ALL_NOTES = MEMORIES.concat(DETAILS);

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reducedMotion = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

/* --------------------------------------------------------------------------
   Theme toggle
   -------------------------------------------------------------------------- */

function initTheme() {
  const root = document.documentElement;
  const btn = $("#themeToggle");
  if (!btn) return;
  const label = () => {
    btn.setAttribute("aria-label", root.dataset.theme === "light" ? "Switch to dark theme" : "Switch to light theme");
  };
  label();
  btn.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try { localStorage.setItem("espresso-theme", next); } catch (e) {}
    label();
  });
}

/* --------------------------------------------------------------------------
   Nav (mobile menu + active section link)
   -------------------------------------------------------------------------- */

function initNav() {
  const toggle = $("#menuToggle");
  const links = $("#navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$("a", links).forEach((a) => a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
    document.addEventListener("click", (e) => {
      if (!links.classList.contains("open")) return;
      if (!links.contains(e.target) && !toggle.contains(e.target)) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  const navLinks = $$(".nav-links a[href^='#']");
  const map = new Map();
  navLinks.forEach((a) => {
    const id = a.getAttribute("href").slice(1);
    const el = document.getElementById(id);
    if (el) map.set(el, a);
  });
  if (!map.size || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => a.classList.remove("active"));
      const a = map.get(entry.target);
      if (a) a.classList.add("active");
    });
  }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
  map.forEach((_, el) => io.observe(el));
}

/* --------------------------------------------------------------------------
   Scroll reveal
   -------------------------------------------------------------------------- */

function initReveal() {
  const items = $$(".reveal");
  if (!items.length) return;
  if (reducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -8% 0px" });
  items.forEach((el) => io.observe(el));
}

/* --------------------------------------------------------------------------
   Install tabs + copy buttons
   -------------------------------------------------------------------------- */

function initTabs() {
  $$("[data-tabs]").forEach((wrap) => {
    const btns = $$("[data-tab]", wrap);
    const panels = $$("[data-panel]", wrap);
    const select = (id) => {
      btns.forEach((b) => {
        const on = b.dataset.tab === id;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
        b.tabIndex = on ? 0 : -1;
      });
      panels.forEach((p) => { p.hidden = p.dataset.panel !== id; });
    };
    btns.forEach((b) => {
      b.addEventListener("click", () => select(b.dataset.tab));
      b.addEventListener("keydown", (e) => {
        const idx = btns.indexOf(b);
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const next = btns[(idx + (e.key === "ArrowRight" ? 1 : btns.length - 1)) % btns.length];
          next.focus();
          select(next.dataset.tab);
        }
      });
    });
    const initial = btns.find((b) => b.getAttribute("aria-selected") === "true") || btns[0];
    if (initial) select(initial.dataset.tab);
  });
}

function initCopy() {
  $$(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const block = btn.closest(".codeblock");
      const code = block ? $("code", block) : null;
      if (!code) return;
      const text = code.innerText;
      let ok = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          ok = true;
        }
      } catch (e) {}
      if (!ok) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { ok = document.execCommand("copy"); } catch (e) {}
        ta.remove();
      }
      const old = btn.textContent;
      btn.textContent = ok ? "Copied ✓" : "Press Ctrl+C";
      btn.classList.toggle("copied", ok);
      setTimeout(() => {
        btn.textContent = old;
        btn.classList.remove("copied");
      }, 1600);
    });
  });
}

/* --------------------------------------------------------------------------
   Recall playground — a compact JS port of the ranking ideas
   (BM25-ish term credit + typo tolerance + forgetting curve + importance).
   Runs on the 14 sample notes above, entirely in the browser.
   -------------------------------------------------------------------------- */

function normalizeText(s) {
  return String(s ?? "")
    .toLowerCase()
    .normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627")
    .replace(/\u0629/g, "\u0647")
    .replace(/\u0649/g, "\u064a")
    .replace(/\u0624/g, "\u0648")
    .replace(/\u0626/g, "\u064a")
    .replace(/[\u0660-\u0669]/g, (ch) => String(ch.charCodeAt(0) - 0x660));
}

const STOP_WORDS = new Set([
  "the", "a", "an", "to", "of", "in", "on", "for", "and", "or", "is", "are", "was", "be",
  "with", "my", "me", "i", "it", "this", "that", "do", "does", "did", "how", "what", "when",
  "where", "why", "can", "cant", "could", "would", "should", "about", "from", "at", "by",
  "as", "has", "have", "had", "you", "your", "we", "our", "they", "them", "so", "if",
  "\u0641\u064a", "\u0645\u0646", "\u0639\u0644\u0649", "\u0639\u0646", "\u0627\u0644\u0649",
  "\u0647\u0648", "\u0647\u064a", "\u0627\u0646\u0627", "\u0627\u0646"
]);

function tokenize(s) {
  return normalizeText(s)
    .split(/[^\p{L}\p{N}]+/u)
    .filter((t) => t && !STOP_WORDS.has(t));
}

function editDistance(a, b, max) {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = new Array(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      const v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      cur[j] = v;
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

function tokenValue(qt, nt) {
  if (!qt || !nt) return 0;
  if (qt === nt) return 1;
  if (/\d/.test(qt) || /\d/.test(nt)) return 0; // numbers must match exactly
  if (qt.length >= 3 && nt.startsWith(qt)) return 0.85;
  if (nt.length >= 3 && qt.startsWith(nt)) return 0.72;
  const max = qt.length >= 6 && nt.length >= 6 ? 2 : 1;
  const d = editDistance(qt, nt, max);
  return d <= max ? 0.7 : 0;
}

function retentionOf(m) {
  return 0.7 + 0.3 * Math.exp(-m.daysAgo / (45 * m.strength));
}

function scoreNote(m, qTokens) {
  if (!qTokens.length) return null;
  const allTokens = Array.from(new Set([
    ...tokenize(m.title), ...tokenize(m.body), ...tokenize(m.tags.join(" "))
  ]));
  const tagTokens = Array.from(new Set(tokenize(m.tags.join(" "))));
  let sum = 0;
  let matched = 0;
  for (const qt of qTokens) {
    let best = 0;
    for (const nt of allTokens) best = Math.max(best, tokenValue(qt, nt));
    if (best > 0) {
      matched++;
      sum += best;
    }
    let tagBest = 0;
    for (const tt of tagTokens) tagBest = Math.max(tagBest, tokenValue(qt, tt));
    if (tagBest >= 0.7) sum += tagBest * 0.25;
  }
  if (!matched) return null;
  const coverage = matched / qTokens.length;
  const retention = retentionOf(m);
  const score = (sum * (0.55 + 0.45 * coverage) + 0.06 * m.importance) * (0.62 + 0.38 * retention);
  return { score, retention, coverage };
}

function highlightInto(el, text, qTokens) {
  const parts = String(text).split(/([\p{L}\p{N}]+)/u);
  for (const part of parts) {
    if (!part) continue;
    const isWord = /[\p{L}\p{N}]/u.test(part);
    const norm = isWord ? normalizeText(part) : "";
    const hit = isWord && qTokens.length && qTokens.some((qt) => tokenValue(qt, norm) >= 0.7);
    if (hit) {
      const mark = document.createElement("mark");
      mark.className = "hl";
      mark.textContent = part;
      el.appendChild(mark);
    } else {
      el.appendChild(document.createTextNode(part));
    }
  }
}

function initPlayground() {
  const input = $("#recallInput");
  const resultsEl = $("#recallResults");
  const summaryEl = $("#recallSummary");
  if (!input || !resultsEl) return;

  const render = () => {
    const raw = input.value.trim();
    const qTokens = tokenize(raw);
    resultsEl.textContent = "";

    if (!raw) {
      const items = MEMORIES
        .map((m) => ({ m, retention: retentionOf(m) }))
        .sort((a, b) => (b.retention * (0.8 + 0.05 * b.m.importance)) - (a.retention * (0.8 + 0.05 * a.m.importance)))
        .slice(0, 5);
      if (summaryEl) summaryEl.textContent = "Top 5 notes by retention × importance · type to search all " + MEMORIES.length;
      items.forEach(({ m, retention }) => resultsEl.appendChild(buildResult(m, qTokens, {
        scoreLabel: "retention " + Math.round(retention * 100) + "%",
        bar: retention * 100
      })));
      return;
    }

    const scored = MEMORIES.map((m) => ({ m, r: scoreNote(m, qTokens) })).filter((x) => x.r)
      .sort((a, b) => b.r.score - a.r.score);
    if (summaryEl) {
      summaryEl.textContent = scored.length
        ? scored.length + " of " + MEMORIES.length + " notes match “" + raw + "”"
        : "No matches for “" + raw + "”";
    }
    if (!scored.length) {
      const empty = document.createElement("div");
      empty.className = "results-empty";
      empty.textContent = "Nothing matched. Try “release”, “postgres”, “cache”, or a typo like “memry” — fuzzy matching still earns 0.7 credit.";
      resultsEl.appendChild(empty);
      return;
    }
    const top = scored[0].r.score;
    scored.slice(0, 5).forEach(({ m, r }) => resultsEl.appendChild(buildResult(m, qTokens, {
      scoreLabel: "match " + r.score.toFixed(2),
      bar: (r.score / top) * 100
    })));
  };

  input.addEventListener("input", render);
  $$(".chip[data-query]", document).forEach((chip) => {
    chip.addEventListener("click", () => {
      input.value = chip.dataset.query || chip.textContent;
      render();
      input.focus();
    });
  });
  render();
}

function buildResult(m, qTokens, opts) {
  const card = document.createElement("article");
  card.className = "result";

  const top = document.createElement("div");
  top.className = "result-top";
  const title = document.createElement("div");
  title.className = "result-title";
  highlightInto(title, m.title, qTokens);
  const score = document.createElement("div");
  score.className = "result-score";
  score.textContent = opts.scoreLabel;
  top.appendChild(title);
  top.appendChild(score);

  const body = document.createElement("div");
  body.className = "result-body";
  highlightInto(body, m.body, qTokens);

  const meta = document.createElement("div");
  meta.className = "result-meta";
  const pills = [
    ["t-" + m.type, m.type],
    ["", m.scope],
    ["", "imp " + m.importance + "/4"],
    ["", "strength " + m.strength],
    ["", "used " + m.daysAgo + "d ago"]
  ];
  m.tags.slice(0, 2).forEach((tag) => pills.push(["", "#" + tag]));
  pills.forEach(([cls, text]) => {
    const pill = document.createElement("span");
    pill.className = "pill" + (cls ? " " + cls : "");
    pill.textContent = text;
    meta.appendChild(pill);
  });

  const bar = document.createElement("div");
  bar.className = "result-bar";
  const fill = document.createElement("i");
  fill.style.width = clamp(opts.bar, 0, 100).toFixed(1) + "%";
  bar.appendChild(fill);

  card.appendChild(top);
  card.appendChild(body);
  card.appendChild(meta);
  card.appendChild(bar);
  return card;
}

/* --------------------------------------------------------------------------
   Forgetting curve explorer
   -------------------------------------------------------------------------- */

function initCurve() {
  const svg = $("#curveChart");
  if (!svg) return;
  const daysEl = $("#curveDays");
  const strengthEl = $("#curveStrength");
  const daysOut = $("#curveDaysOut");
  const strengthOut = $("#curveStrengthOut");
  const percentEl = $("#curvePercent");
  const formulaEl = $("#curveFormula");
  if (!daysEl || !strengthEl) return;

  const W = 520, H = 236, L = 44, R = 14, T = 14, B = 30;
  const D_MAX = 120, R_MIN = 0.65, R_MAX = 1.0;
  const x = (d) => L + (d / D_MAX) * (W - L - R);
  const y = (r) => T + (1 - (r - R_MIN) / (R_MAX - R_MIN)) * (H - T - B);
  const retention = (d, s) => 0.7 + 0.3 * Math.exp(-d / (45 * s));

  let markup = "";
  for (const p of [0.7, 0.8, 0.9, 1.0]) {
    const yy = y(p).toFixed(1);
    markup += '<line class="grid" x1="' + L + '" y1="' + yy + '" x2="' + (W - R) + '" y2="' + yy + '"/>';
    markup += '<text x="' + (L - 8) + '" y="' + (Number(yy) + 3.5) + '" text-anchor="end">' + Math.round(p * 100) + '%</text>';
  }
  for (const d of [0, 30, 60, 90, 120]) {
    const xx = x(d).toFixed(1);
    markup += '<line class="grid" x1="' + xx + '" y1="' + T + '" x2="' + xx + '" y2="' + (H - B) + '" opacity=".45"/>';
    markup += '<text x="' + xx + '" y="' + (H - B + 17) + '" text-anchor="middle">' + (d === D_MAX ? d + "d" : d) + '</text>';
  }
  const curves = [[1, "c1"], [2, "c2"], [4, "c4"], [8, "c8"]];
  for (const [s, cls] of curves) {
    const pts = [];
    for (let d = 0; d <= D_MAX; d += 3) {
      pts.push(x(d).toFixed(1) + "," + y(retention(d, s)).toFixed(1));
    }
    markup += '<polyline class="' + cls + '" fill="none" points="' + pts.join(" ") + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  markup += '<line class="vline" id="curveVLine" x1="0" y1="' + T + '" x2="0" y2="' + (H - B) + '"/>';
  markup += '<circle class="dot-halo" id="curveHalo" r="9" cx="0" cy="0"/>';
  markup += '<circle class="dot" id="curveDot" r="4.5" cx="0" cy="0"/>';
  svg.setAttribute("viewBox", "0 0 " + W + " " + H);
  svg.innerHTML = markup;

  const vline = $("#curveVLine", svg);
  const halo = $("#curveHalo", svg);
  const dot = $("#curveDot", svg);

  const update = () => {
    const d = Number(daysEl.value);
    const s = Number(strengthEl.value);
    const r = retention(d, s);
    if (daysOut) daysOut.textContent = d + "d";
    if (strengthOut) strengthOut.textContent = "×" + s;
    if (percentEl) percentEl.textContent = (r * 100).toFixed(1) + "%";
    if (formulaEl) formulaEl.textContent = "0.7 + 0.3 · e^(−" + d + " / (45 · " + s + "))";
    const cx = x(d).toFixed(1);
    const cy = y(r).toFixed(1);
    vline.setAttribute("x1", cx);
    vline.setAttribute("x2", cx);
    halo.setAttribute("cx", cx);
    halo.setAttribute("cy", cy);
    dot.setAttribute("cx", cx);
    dot.setAttribute("cy", cy);
  };
  daysEl.addEventListener("input", update);
  strengthEl.addEventListener("input", update);
  update();
}

/* --------------------------------------------------------------------------
   3D memory constellation (Three.js, vendored locally at ./three.module.min.js)
   -------------------------------------------------------------------------- */

async function initStage() {
  const stage = $("#stage");
  const canvas = $("#memory-canvas");
  if (!stage || !canvas) return;

  let THREE;
  try {
    THREE = await import("./three.module.min.js");
  } catch (e) {
    stage.classList.add("no-webgl");
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (e) {
    stage.classList.add("no-webgl");
    return;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
  const BASE_DIST = 16.4;
  camera.position.set(0, 0.35, BASE_DIST);
  camera.lookAt(0, 0, 0);

  const world = new THREE.Group();
  world.rotation.order = "YXZ";
  scene.add(world);

  const reduced = reducedMotion();
  let paused = reduced;
  let active = true;
  let contextLost = false;

  /* Seeded RNG so the constellation is stable across visits */
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const rng = mulberry32(20270101);

  /* Soft radial glow texture for sprites */
  function glowTexture() {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.16, "rgba(255,255,255,0.95)");
    g.addColorStop(0.42, "rgba(255,255,255,0.34)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
  const glow = glowTexture();

  const TYPE_COLORS = {
    rule: 0xf3c690,
    preference: 0xf0b27d,
    fact: 0xf7e3c2,
    decision: 0xe09355,
    lesson: 0x8fd1ad,
    procedure: 0x84c7c0,
    project: 0xb9a6ea
  };

  /* ---- Core: glow + wireframe icosahedron + gyroscope rings ---- */
  const coreGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glow, color: 0xf4ca97, transparent: true, opacity: 0.5,
    blending: THREE.AdditiveBlending, depthWrite: false
  }));
  coreGlow.scale.setScalar(3.4);
  world.add(coreGlow);

  const coreInner = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glow, color: 0xfff1dc, transparent: true, opacity: 0.95,
    blending: THREE.AdditiveBlending, depthWrite: false
  }));
  coreInner.scale.setScalar(0.9);
  world.add(coreInner);

  const ico = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.12, 1),
    new THREE.MeshBasicMaterial({ color: 0xe7aa70, wireframe: true, transparent: true, opacity: 0.13, depthWrite: false })
  );
  world.add(ico);

  const rings = [];
  const ringDefs = [
    { r: 2.15, tube: 0.012, op: 0.5, rot: [1.15, 0, 0.2] },
    { r: 2.72, tube: 0.009, op: 0.3, rot: [-0.55, 0, 0.5] },
    { r: 3.3, tube: 0.007, op: 0.16, rot: [0.4, 0.6, 0] }
  ];
  ringDefs.forEach((d) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(d.r, d.tube, 8, 180),
      new THREE.MeshBasicMaterial({ color: 0xe7aa70, transparent: true, opacity: d.op, depthWrite: false })
    );
    ring.rotation.set(d.rot[0], d.rot[1], d.rot[2]);
    world.add(ring);
    rings.push(ring);
  });

  /* ---- Memory nodes ---- */
  const N = 68;
  const anchors = [
    [3.35, 1.55, 0.55],
    [-3.55, 1.25, -0.65],
    [0.95, -2.75, 1.35],
    [-1.9, -2.3, 1.8],
    [4.35, -1.25, -1.35],
    [-4.25, -1.35, 0.95]
  ];
  const nodes = [];
  const tmp = new THREE.Vector3();

  for (let i = 0; i < N; i++) {
    let bx, by, bz;
    if (i < 6) {
      [bx, by, bz] = anchors[i];
    } else {
      let placed = false;
      for (let attempt = 0; attempt < 40 && !placed; attempt++) {
        const a = anchors[Math.floor(rng() * anchors.length)];
        const theta = rng() * Math.PI * 2;
        const phi = Math.acos(2 * rng() - 1);
        const rad = 0.95 + rng() * 1.45;
        bx = a[0] + Math.sin(phi) * Math.cos(theta) * rad;
        by = a[1] + Math.cos(phi) * rad * 0.85;
        bz = a[2] + Math.sin(phi) * Math.sin(theta) * rad;
        const len = Math.hypot(bx, by, bz);
        if (len > 5.85) {
          bx *= 5.85 / len; by *= 5.85 / len; bz *= 5.85 / len;
        }
        placed = true;
        for (const n of nodes) {
          if (n.base.distanceTo(tmp.set(bx, by, bz)) < 0.55) { placed = false; break; }
        }
      }
    }
    const memIndex = i < 6 ? i : 6 + ((i - 6) % (MEMORIES.length - 6));
    const mem = MEMORIES[memIndex];
    const featured = i < 6;
    const baseSize = featured ? 0.86 : 0.3 + rng() * 0.34;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glow,
      color: TYPE_COLORS[mem.type] || 0xf0b27d,
      transparent: true,
      opacity: featured ? 0.98 : 0.82,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    }));
    sprite.scale.setScalar(baseSize);
    world.add(sprite);
    nodes.push({
      base: new THREE.Vector3(bx, by, bz),
      cur: new THREE.Vector3(bx, by, bz),
      phase: rng() * Math.PI * 2,
      speed: 0.5 + rng() * 0.7,
      amp: featured ? 0.1 : 0.07 + rng() * 0.1,
      baseSize,
      scaleCur: baseSize,
      sprite,
      featured,
      memIndex: memIndex,
      pulse: 0,
      sx: 0, sy: 0, visible: false
    });
  }

  /* ---- Connection lines (nearest neighbours, updated each frame) ---- */
  const pairSet = new Set();
  const pairs = [];
  for (let i = 0; i < N; i++) {
    const near = [];
    for (let j = 0; j < N; j++) {
      if (i === j) continue;
      near.push([j, nodes[i].base.distanceToSquared(nodes[j].base)]);
    }
    near.sort((a, b) => a[1] - b[1]);
    for (let k = 0; k < 2; k++) {
      const j = near[k][0];
      const lo = Math.min(i, j), hi = Math.max(i, j);
      const key = lo + ":" + hi;
      if (!pairSet.has(key)) {
        pairSet.add(key);
        pairs.push([lo, hi]);
      }
    }
  }
  const linePositions = new Float32Array(pairs.length * 6);
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
  const lines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({
    color: 0xe7aa70, transparent: true, opacity: 0.15, depthWrite: false, blending: THREE.AdditiveBlending
  }));
  world.add(lines);

  /* ---- Ambient dust ---- */
  const DUST = 1100;
  const dustPositions = new Float32Array(DUST * 3);
  const dustColors = new Float32Array(DUST * 3);
  const dustColor = new THREE.Color();
  for (let i = 0; i < DUST; i++) {
    const theta = rng() * Math.PI * 2;
    const phi = Math.acos(2 * rng() - 1);
    const rad = 5.2 + rng() * 10.5;
    dustPositions[i * 3] = Math.sin(phi) * Math.cos(theta) * rad;
    dustPositions[i * 3 + 1] = Math.cos(phi) * rad * 0.8;
    dustPositions[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * rad - 1.5;
    dustColor.setHSL(0.065 + rng() * 0.055, 0.65, 0.5 + rng() * 0.28);
    dustColors[i * 3] = dustColor.r;
    dustColors[i * 3 + 1] = dustColor.g;
    dustColors[i * 3 + 2] = dustColor.b;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
  dustGeo.setAttribute("color", new THREE.BufferAttribute(dustColors, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
    size: 0.075, vertexColors: true, transparent: true, opacity: 0.55,
    depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
  }));
  scene.add(dust);

  /* ---- Nested layer: child notes orbiting each featured orb ----
     Only revealed when the camera zooms in past DETAIL_START. The child
     sprites, orbit rings and link lines fade and scale with `detail`. */
  const ZOOM_MIN = 0.5, ZOOM_MAX = 1.42, ZOOM_STEP = 0.085;
  const DETAIL_START = 0.98, DETAIL_FULL = 0.56;
  const ORB_AX = [1.22, 0.96, 1.34, 1.08, 1.28, 0.9];
  const ORB_TILT = [0.3, -0.45, 0.6, 0.15, -0.2, 0.5];
  const childNodes = [];
  const orbitRings = [];
  const clusters = [];

  for (let p = 0; p < 6; p++) {
    const parent = nodes[p];
    const ax = ORB_AX[p];
    const tilt = ORB_TILT[p];
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.12, 0.011, 6, 96),
      new THREE.MeshBasicMaterial({ color: 0xe7aa70, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    ring.position.copy(parent.cur);
    ring.rotation.set(ax, 0, tilt);
    world.add(ring);
    orbitRings.push(ring);
    clusters.push({
      cosA: Math.cos(ax), sinA: Math.sin(ax),
      cosT: Math.cos(tilt), sinT: Math.sin(tilt),
      ring
    });

    for (let j = 0; j < CHILDREN_PER; j++) {
      const noteIndex = MEMORIES.length + p * CHILDREN_PER + j;
      const note = ALL_NOTES[noteIndex];
      const baseSize = 0.3 + rng() * 0.1;
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glow,
        color: TYPE_COLORS[note.type] || 0xf0b27d,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }));
      sprite.scale.setScalar(0.001);
      world.add(sprite);
      childNodes.push({
        parent,
        cluster: p,
        memIndex: noteIndex,
        isChild: true,
        featured: false,
        sprite,
        baseSize,
        scaleCur: 0,
        angle: (j / CHILDREN_PER) * Math.PI * 2 + p * 0.7 + rng() * 0.2,
        speed: 0.34 + rng() * 0.26,
        radius: 0.8 + (j % 2) * 0.2 + rng() * 0.05,
        phase: rng() * Math.PI * 2,
        cur: new THREE.Vector3(),
        sx: 0, sy: 0, visible: false,
        pulse: 0
      });
    }
  }

  const childLinkPositions = new Float32Array(childNodes.length * 6);
  const childLinkGeo = new THREE.BufferGeometry();
  childLinkGeo.setAttribute("position", new THREE.BufferAttribute(childLinkPositions, 3));
  const childLinks = new THREE.LineSegments(childLinkGeo, new THREE.LineBasicMaterial({
    color: 0xf0c48e, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending
  }));
  childLinks.frustumCulled = false;
  world.add(childLinks);
  lines.frustumCulled = false;

  /* ---- Labels for the featured nodes ---- */
  const labelEls = $$(".node-label", stage);
  if (labelEls.length) {
    for (let i = 0; i < labelEls.length && i < nodes.length; i++) {
      labelEls[i].textContent = ALL_NOTES[nodes[i].memIndex].title;
    }
  }

  /* ---- Interaction state ---- */
  const pointer = { x: 0, y: 0, inside: false, type: "mouse" };
  let dragging = false;
  let dragMoved = 0;
  let lastX = 0, lastY = 0;
  let targetYaw = -0.42, targetPitch = -0.12;
  let yaw = targetYaw, pitch = targetPitch;
  let velYaw = 0, velPitch = 0;
  let zoom = 1, targetZoom = 1;
  let hovered = null;
  let activeNode = null;
  let time = 0;
  let lastFrame = performance.now();

  const tooltip = $("#stageTooltip");
  const inspector = $("#inspector");
  const insEyebrow = $("#insEyebrow");
  const insTitle = $("#insTitle");
  const insBody = $("#insBody");
  const insMeta = $("#insMeta");

  function updatePauseUI() {
    const btn = $("#stagePause");
    if (!btn) return;
    btn.classList.toggle("is-paused", paused);
    btn.setAttribute("aria-label", paused ? "Resume motion" : "Pause motion");
    btn.title = paused ? "Resume motion" : "Pause motion";
  }
  updatePauseUI();

  function closeInspector() {
    if (inspector) inspector.classList.remove("open");
    stage.classList.remove("has-inspector");
    activeNode = null;
  }

  function openInspector(node) {
    if (!inspector) return;
    const m = ALL_NOTES[node.memIndex];
    activeNode = node;
    node.pulse = 1;
    if (insEyebrow) insEyebrow.textContent = (node.parent ? "Nested memory · " : "Memory orb · ") + m.type;
    if (insTitle) insTitle.textContent = m.title;
    if (insBody) insBody.textContent = m.body;
    if (insMeta) {
      insMeta.textContent = "";
      const pills = [
        m.scope,
        "importance " + m.importance + "/4",
        "strength " + m.strength,
        "last used " + m.daysAgo + "d ago"
      ].concat(m.tags.map((t) => "#" + t));
      if (node.parent) pills.unshift("inside " + ALL_NOTES[node.parent.memIndex].title);
      pills.forEach((text) => {
        const pill = document.createElement("span");
        pill.className = "pill";
        pill.textContent = text;
        insMeta.appendChild(pill);
      });
    }
    inspector.classList.add("open");
    stage.classList.add("has-inspector");
  }

  function nodeAt(px, py) {
    let best = null;
    let bestD = Infinity;
    // Nested child notes win when the pointer is right on them.
    for (const c of childNodes) {
      if (!c.visible) continue;
      const d = Math.hypot(c.sx - px, c.sy - py);
      if (d < 22 && d < bestD) { best = c; bestD = d; }
    }
    if (best) return best;
    for (const n of nodes) {
      if (!n.visible) continue;
      const d = Math.hypot(n.sx - px, n.sy - py);
      const radius = n.featured ? 34 : 24;
      if (d < radius && d < bestD) { best = n; bestD = d; }
    }
    return best;
  }

  function setPointerFromEvent(e) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.type = e.pointerType || "mouse";
  }

  canvas.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    setPointerFromEvent(e);
    dragging = true;
    dragMoved = 0;
    lastX = e.clientX;
    lastY = e.clientY;
    velYaw = 0;
    velPitch = 0;
    canvas.classList.add("dragging");
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    if (tooltip) tooltip.classList.remove("show");
  });

  canvas.addEventListener("pointermove", (e) => {
    setPointerFromEvent(e);
    pointer.inside = true;
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    dragMoved += Math.abs(dx) + Math.abs(dy);
    targetYaw += dx * 0.0055;
    targetPitch = clamp(targetPitch + dy * 0.0045, -1.05, 1.05);
    velYaw = dx * 0.0055;
    velPitch = dy * 0.0045;
  });

  const endDrag = (e, cancelled) => {
    if (!dragging) return;
    dragging = false;
    canvas.classList.remove("dragging");
    if (typeof e.pointerId === "number") {
      try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}
    }
    if (!cancelled && dragMoved < 6) {
      setPointerFromEvent(e);
      const hit = nodeAt(pointer.x, pointer.y);
      if (hit) openInspector(hit);
      else closeInspector();
    }
    if (pointer.type === "touch" && tooltip) tooltip.classList.remove("show");
  };
  canvas.addEventListener("pointerup", (e) => endDrag(e, false));
  canvas.addEventListener("pointercancel", (e) => endDrag(e, true));
  canvas.addEventListener("pointerleave", () => {
    pointer.inside = false;
    if (tooltip) tooltip.classList.remove("show");
  });

  const setZoom = (z) => { targetZoom = clamp(z, ZOOM_MIN, ZOOM_MAX); };

  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    const direction = Math.sign(e.deltaY);
    setZoom(targetZoom * (1 + direction * ZOOM_STEP));
  }, { passive: false });

  const zoomInBtn = $("#stageZoomIn");
  if (zoomInBtn) zoomInBtn.addEventListener("click", () => setZoom(targetZoom * 0.82));
  const zoomOutBtn = $("#stageZoomOut");
  if (zoomOutBtn) zoomOutBtn.addEventListener("click", () => setZoom(targetZoom / 0.82));

  const resetBtn = $("#stageReset");
  if (resetBtn) resetBtn.addEventListener("click", () => {
    targetYaw = -0.42;
    targetPitch = -0.12;
    targetZoom = 1;
    velYaw = 0;
    velPitch = 0;
    closeInspector();
  });
  const pauseBtn = $("#stagePause");
  if (pauseBtn) pauseBtn.addEventListener("click", () => {
    paused = !paused;
    updatePauseUI();
  });
  const closeBtn = $("#inspectorClose");
  if (closeBtn) closeBtn.addEventListener("click", closeInspector);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeInspector();
  });

  /* ---- Sizing ---- */
  function resize() {
    const w = stage.clientWidth || 1;
    const h = stage.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const aspect = w / h;
    const fit = aspect >= 1 ? 1 : Math.max(0.58, aspect * 0.86);
    world.scale.setScalar(fit);
  }
  resize();
  if ("ResizeObserver" in window) {
    new ResizeObserver(resize).observe(stage);
  } else {
    window.addEventListener("resize", resize);
  }

  /* ---- Pause rendering when off screen or tab hidden ---- */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      active = entries[0] ? entries[0].isIntersecting : true;
    }, { threshold: 0.04 }).observe(stage);
  }
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    contextLost = true;
    stage.classList.add("no-webgl");
  });

  /* ---- Frame loop ---- */
  const v = new THREE.Vector3();
  const cameraPos = new THREE.Vector3(0, 0.35, BASE_DIST);

  function frame(now) {
    if (contextLost) return;
    requestAnimationFrame(frame);
    if (!active || document.hidden) {
      lastFrame = now;
      return;
    }
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
    lastFrame = now;

    /* Rotation damping + inertia + slow auto-spin */
    if (!dragging) {
      targetYaw += velYaw;
      targetPitch = clamp(targetPitch + velPitch, -1.05, 1.05);
      velYaw *= 0.94;
      velPitch *= 0.94;
      if (!paused) targetYaw += 0.06 * dt;
    }
    yaw += (targetYaw - yaw) * Math.min(1, dt * 8);
    pitch += (targetPitch - pitch) * Math.min(1, dt * 8);
    world.rotation.y = yaw;
    world.rotation.x = pitch;

    if (!paused) {
      time += dt;
      rings[0].rotation.z += dt * 0.18;
      rings[1].rotation.z -= dt * 0.12;
      rings[2].rotation.y += dt * 0.1;
      ico.rotation.y += dt * 0.22;
      ico.rotation.x += dt * 0.1;
      dust.rotation.y += dt * 0.012;
      dust.rotation.x = Math.sin(time * 0.05) * 0.04;
    }

    /* Zoom, camera distance and the nested detail factor */
    zoom += (targetZoom - zoom) * Math.min(1, dt * 8);
    const detail = clamp((DETAIL_START - zoom) / (DETAIL_START - DETAIL_FULL), 0, 1);
    stage.classList.toggle("is-deep", detail > 0.25);

    /* Node bobbing + scales (featured orbs grow as the nested layer opens) */
    for (let i = 0; i < N; i++) {
      const n = nodes[i];
      if (!paused) {
        const s = n.speed;
        const ph = n.phase;
        n.cur.set(
          n.base.x + Math.sin(time * s + ph) * n.amp,
          n.base.y + Math.cos(time * s * 0.8 + ph) * n.amp * 0.8,
          n.base.z + Math.sin(time * s * 0.6 + ph * 1.3) * n.amp * 0.6
        );
      } else {
        n.cur.copy(n.base);
      }
      n.sprite.position.copy(n.cur);
      let targetScale = n.baseSize * (n.featured ? 1 + detail * 0.32 : 1);
      if (n === activeNode) targetScale *= 1.3;
      else if (n === hovered) targetScale *= 1.22;
      if (n.pulse > 0) {
        n.pulse = Math.max(0, n.pulse - dt * 2.2);
        targetScale += n.pulse * 0.5;
      }
      n.scaleCur += (targetScale - n.scaleCur) * Math.min(1, dt * 11);
      n.sprite.scale.setScalar(n.scaleCur);
    }

    /* Nested layer: orbit rings + child notes revealed by zoom */
    for (let p = 0; p < 6; p++) {
      const cl = clusters[p];
      cl.ring.position.copy(nodes[p].cur);
      cl.ring.scale.setScalar(0.78 + 0.22 * detail);
      cl.ring.material.opacity = detail * 0.3;
    }
    const reveal = clamp((detail - 0.05) / 0.95, 0, 1);
    for (let k = 0; k < childNodes.length; k++) {
      const ch = childNodes[k];
      const cl = clusters[ch.cluster];
      const a = ch.angle + time * ch.speed;
      const x0 = Math.cos(a) * ch.radius;
      const y0 = Math.sin(a) * ch.radius;
      const rx = x0 * cl.cosT - y0 * cl.sinT;
      const ry = x0 * cl.sinT + y0 * cl.cosT;
      const pr = ch.parent.cur;
      ch.cur.set(pr.x + rx, pr.y + ry * cl.cosA, pr.z + ry * cl.sinA);
      ch.sprite.position.copy(ch.cur);
      let targetScale = ch.baseSize * reveal;
      if (ch === activeNode) targetScale *= 1.35;
      else if (ch === hovered) targetScale *= 1.25;
      if (ch.pulse > 0) {
        ch.pulse = Math.max(0, ch.pulse - dt * 2.2);
        targetScale += ch.pulse * 0.25 * reveal;
      }
      ch.scaleCur += (targetScale - ch.scaleCur) * Math.min(1, dt * 11);
      ch.sprite.scale.setScalar(Math.max(0.001, ch.scaleCur));
      ch.sprite.material.opacity = clamp(detail * 1.15, 0, 1) * 0.95;

      const o = k * 6;
      childLinkPositions[o] = pr.x; childLinkPositions[o + 1] = pr.y; childLinkPositions[o + 2] = pr.z;
      childLinkPositions[o + 3] = ch.cur.x; childLinkPositions[o + 4] = ch.cur.y; childLinkPositions[o + 5] = ch.cur.z;
    }
    childLinkGeo.attributes.position.needsUpdate = true;
    childLinks.material.opacity = detail * 0.24;

    /* Update connection line endpoints */
    for (let k = 0; k < pairs.length; k++) {
      const a = nodes[pairs[k][0]].cur;
      const b = nodes[pairs[k][1]].cur;
      const o = k * 6;
      linePositions[o] = a.x; linePositions[o + 1] = a.y; linePositions[o + 2] = a.z;
      linePositions[o + 3] = b.x; linePositions[o + 4] = b.y; linePositions[o + 5] = b.z;
    }
    lineGeo.attributes.position.needsUpdate = true;

    /* Camera */
    cameraPos.set(0, 0.35, BASE_DIST * zoom);
    camera.position.copy(cameraPos);
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);

    /* Project nodes to screen for labels, hover and picking */
    const w = stage.clientWidth || 1;
    const h = stage.clientHeight || 1;
    for (let i = 0; i < N; i++) {
      const n = nodes[i];
      v.copy(n.cur).applyMatrix4(world.matrixWorld).project(camera);
      n.sx = (v.x * 0.5 + 0.5) * w;
      n.sy = (-v.y * 0.5 + 0.5) * h;
      n.visible = v.z > -1 && v.z < 1;
      if (n.featured && labelEls[i]) {
        const el = labelEls[i];
        const onScreen = n.visible && n.sx > 24 && n.sx < w - 24 && n.sy > 30 && n.sy < h - 30;
        el.style.left = n.sx.toFixed(1) + "px";
        el.style.top = n.sy.toFixed(1) + "px";
        const isActive = n === activeNode;
        const isHover = n === hovered;
        el.style.opacity = onScreen ? (isActive || isHover ? "1" : "0.82") : "0";
      }
    }
    for (const c of childNodes) {
      v.copy(c.cur).applyMatrix4(world.matrixWorld).project(camera);
      c.sx = (v.x * 0.5 + 0.5) * w;
      c.sy = (-v.y * 0.5 + 0.5) * h;
      c.visible = detail > 0.32 && v.z > -1 && v.z < 1 &&
        c.sx > -16 && c.sx < w + 16 && c.sy > -16 && c.sy < h + 16;
    }

    /* Hover tooltip */
    if (!dragging && pointer.inside && pointer.type !== "touch") {
      hovered = nodeAt(pointer.x, pointer.y);
      if (hovered) {
        canvas.style.cursor = "pointer";
        if (tooltip) {
          tooltip.textContent = ALL_NOTES[hovered.memIndex].title;
          const tx = clamp(pointer.x, 80, Math.max(80, w - 80));
          const ty = Math.max(34, pointer.y - 14);
          tooltip.style.left = tx.toFixed(1) + "px";
          tooltip.style.top = ty.toFixed(1) + "px";
          tooltip.classList.add("show");
        }
      } else {
        canvas.style.cursor = "";
        if (tooltip) tooltip.classList.remove("show");
      }
    } else if (dragging && tooltip) {
      hovered = null;
      tooltip.classList.remove("show");
    }
  }

  requestAnimationFrame(frame);
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */

initTheme();
initNav();
initReveal();
initTabs();
initCopy();
initPlayground();
initCurve();
initStage().catch(() => {
  const stage = $("#stage");
  if (stage) stage.classList.add("no-webgl");
});
