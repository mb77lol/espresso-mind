<div align="center">

# ☕ Espresso Mind

**Local long-term memory for your AI — with a tiny companion that lives in the database.**

Your AI has the memory of a goldfish. You tell it *"never use var, always use pnpm"* and it nods
solemnly — then a new session starts and it's back to `var x = 1` and `npm install`, radiating
confidence. Espresso Mind is the antidote: a single-file OpenCode V2 plugin that gives your agent
durable, searchable, private memory in a local SQLite database. And yes, it hatches.

![Version](https://img.shields.io/badge/version-1.0.0-blue?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)
![Dependencies](https://img.shields.io/badge/runtime%20deps-zero-brightgreen?style=flat-square)
![Storage](https://img.shields.io/badge/storage-local%20SQLite-orange?style=flat-square)
![Runtime](https://img.shields.io/badge/runtime-Bun%20%7C%20Node%2022.13%2B-8A2BE2?style=flat-square)
![OpenCode](https://img.shields.io/badge/OpenCode-V2-181717?style=flat-square)

<img src="assets/why-espresso-mind.svg" alt="Why Espresso Mind? A four-panel comic: you give the AI a rule, it forgets instantly, you stare blankly into your espresso, and Espresso Mind hands the AI the exact memory note." width="100%" />

</div>

> **🐾 Quick note about the companion:**
> Espresso Mind carries your memories as a small animal companion — by default `voice: "subtle"`,
> which means *at most one very short in-character remark, only in casual moments, never in code,
> files or commits*. It gains XP, has moods, and sleeps while you're away. It is 100% cosmetic and
> touches nothing. To turn it off, set `{ "voice": "off" }` in your plugin options.

---

## 🤔 Why Espresso Mind?

- **🔒 Local-only, by construction.** One SQLite file under your config dir. No account, no
  telemetry, no cloud sync. Even when your LLM is a cloud model, your *memories* never leave your
  disk.
- **⚡ Prompt-cache friendly.** The plugin's system instructions are **static** — they never change
  mid-run — and memories arrive as `<memory>` blocks attached to user messages, persisted to disk
  so a reload or compaction replays earlier turns **byte for byte**. Your prompt cache stays hot;
  your token bill stays small.
- **🪶 Zero runtime dependencies.** One TypeScript file. Node built-ins + the runtime's own SQLite
  (`bun:sqlite` / `node:sqlite`). Nothing to install, nothing to audit.
- **🌍 Multilingual by design.** English **and** Arabic (including Egyptian dialect) normalization:
  diacritics, alef/ya/ta-marbuta/hamza forms, Arabic-Indic digits, Arabic prefix stripping. Say
  «اوعى تستخدم var» and it gets stored, indexed and recalled — in your language, with your
  wording.
- **🧭 Negation-aware.** "Use X" and "never use X" **never merge**. Negations and numbers are part
  of the memory signature, so a correction can't be silently swallowed by its own opposite.
- **🧠 Layered retrieval.** FTS5 BM25 + trigram fuzzy matching + typo
  tolerance + optional loopback-only vectors + association spreading + a forgetting curve.
  Recalled memories get stronger; ignored ones fade in rank (never deleted).

---

## 🗺️ How it works

<img src="assets/how-it-works.svg" alt="Architecture: the user message feeds a static system prompt plus a memory attachment; retrieval runs against local SQLite (WAL, FTS5, fuzzy, optional loopback vectors); tool guardrails govern every write." width="100%" />

1. **You talk.** Your latest message is the retrieval query.
2. **Assembly.** The static instruction block goes into the system prompt (cache-safe). Standing
   rules + relevant memories + repeated-failure reflexes go into a `<memory>` block attached to
   your message. Withdrawn notes are explicitly marked *"Withdrawn, ignore"* instead of silently
   vanishing.
3. **Retrieval.** SQLite FTS5 proposes candidates; fuzzy/gram matching and (optionally) local
   vectors rescore; association links pull in related notes; the forgetting curve shapes the final
   ranking; the project scope filter keeps one repo's facts out of another's.
4. **Guardrails.** The model writes back only through `espresso_remember` — importance-capped,
   never pinned, main-session only, secrets redacted by structure, `supersedes` archives what it
   replaces. Repeated tool failures become **reflexes** so the agent stops trying the same broken
   approach.

---

## 📦 Install

### Option A — drop-in (OpenCode V2, recommended)

Copy the single source file into your plugins folder:

```
~/.config/opencode/plugins/espresso-mind/index.ts
```

That's it — OpenCode auto-discovers local plugins. Defaults apply (`voice: "subtle"`, zero
network). On Windows the same path lives under `%USERPROFILE%\.config\opencode\...`.

### Option B — with options

Reference the plugin with an options object in `opencode.jsonc`:

```jsonc
{
  "plugins": [
    {
      "package": "./plugins/espresso-mind",
      "options": {
        "voice": "subtle",        // "subtle" | "lively" | "off"
        "name": "Espresso"        // companion name
      }
    }
  ]
}
```

### Option C — compiled JS for Node 22.13+ hosts

```bash
npm install        # dev-only: esbuild (nothing ships at runtime)
npm run build      # → dist/index.js (ESM, still zero runtime deps)
```

The bundle is plain ESM with `export default` preserved; `require()` also works on Node ≥ 22.12
(no top-level await inside). Import it from any Node 22.13+ or Bun host that loads
OpenCode-style plugins.

---

## ⚙️ Configuration

Every option is opt-in beyond the defaults. **Nothing phones home unless you wire it yourself.**

| Option | Type | Default | What it does |
|---|---|---|---|
| `voice` | `"subtle" \| "lively" \| "off"` | `"subtle"` | Companion persona in the instruction block + mood lines. `off` removes both |
| `name` | string | `"Espresso"` | Companion name (also renameable later via `espresso_companion`) |
| `embed` | `{ url, model }` | — | Semantic vectors. **Loopback-only, enforced in code** — the hostname must be `127.0.0.1`, `localhost` or `[::1]`; anything else is rejected and logged. 4s timeout, redirects refused |
| `distill` | `{ providerID, id }` | — | Model-based fact extraction at turn end (max 3 facts, redacted first). ⚠️ A **cloud** model means your message text is sent to that provider. A local one (e.g. Ollama) keeps it home |
| `autoCapture` | `true` | `false` | Silently stores clear "remember this…" / «متنساش…» directives from *your own* messages (EN+AR patterns; questions and pasted documents excluded; max 3 per message) |
| `limits` | `{ rulesChars, recallChars, maxImportBytes }` | `900 / 1400 / 5_000_000` | Context budgets + import size cap |
| `importOnce` | string[] | — | One-time import of JSON/JSONL note files. Source files are only **read**; each path is imported at most once, tracked in the DB |

<details>
<summary><b>📁 Where does everything live?</b></summary>

Config dir resolution order: `OPENCODE_CONFIG_DIR` → `XDG_CONFIG_HOME` → `~/.config/opencode`
(works on Windows, macOS and Linux). If an existing database is found in the fallback location it
is kept rather than silently starting an empty one.

Inside it:

```
memory/espresso/
├── espresso.db        # the whole mind (WAL mode; -wal/-shm are siblings)
├── espresso.log       # self-trimming log (200 KB cap)
└── skill-backups/     # old SKILL.md versions before an update
skills/
└── <slug>/SKILL.md    # reusable procedures the agent learned
```
</details>

---

## 🧰 Tools & commands

All tools live in the `espresso` namespace. **Write tools are main-session only** — subagents are
politely refused with a clear message.

| Tool | What it does |
|---|---|
| `espresso_remember` | Save one self-contained durable fact / rule / decision / correction. Model saves are importance-capped (**≤ 4**) and can **never be pinned**. Pass `supersedes=<id>` to archive an outdated note — the tool even suggests near-duplicates to supersede |
| `espresso_recall` | Search memories + past session episodes (FTS5 + fuzzy + optional vectors, typo-tolerant). Whatever it finds gets **reinforced** — memory that's used sticks |
| `espresso_forget` | Archive a memory by id (**never deletes**) — or restore an archived one with `restore: true` |
| `espresso_companion` | Show the companion card (stage, mood, bond/energy/spirit bars, counters) or rename it |
| `espresso_import` | Import memories from a JSON/JSONL file — **gated by OpenCode's permission API**, so a denial reaches you, not silently |
| `espresso_skills` | List installed reusable skills (so the agent updates one instead of duplicating it) |
| `espresso_learn_skill` | Write/update a `SKILL.md` for a repeatable procedure; old versions are backed up first; quality hints if steps/verification/constraints are missing |

| Command | What it does |
|---|---|
| `/espresso-curate` | Fold the session into memory: recall the main topics, save only durable facts, supersede outdated ones, update skills, report in 3 lines |
| `/pet` | Check on your companion |

<details>
<summary><b>🐣 The companion, explained</b></summary>

The companion is a row in the DB, not a process. It gains XP from turns and saved memories, has
moods (*calm and curious, playful, sleepy, concerned, happy to see you again*), recovers energy
while you're away, and shows up as a one-line mood note next to recalled memories. Stages:
**hatchling → pup (60 xp) → companion (300 xp) → elder (1200 xp)**.

It never writes code, files or commits — the instruction block forbids it.
`voice: "off"` removes it from the prompt entirely.
</details>

---

## 🛡️ Security & guardrails

<details>
<summary><b>🕵️ Structural secret redaction — and its honest limits</b></summary>

`redact()` works on the **shape** of secrets, not vendor lists. It blanks:

- `<private>…</private>` / `<secret>…</secret>` blocks → `[private]` (your manual override — always respected)
- PEM private-key blocks → `[secret]`
- Credentials inside URLs (`scheme://user:[REDACTED]@host`) → `[secret]`
- `bearer …` / `basic …` auth headers → `[secret]`
- JWT-shaped tokens (`eyJ…`) → `[secret]`
- `NAME=value` / `"name": "value"` / `name is value` where NAME contains a secret word
  (password, passwd, passcode, pwd, secret, token, api_key, access_key, private_key, client_key,
  credentials, authorization) → `[secret]` — while sparing placeholders like `string`, `null`,
  `${ENV_VAR}` and `<your-key>`
- Password phrases in 17 languages (English, Spanish, French, German, Portuguese, Italian,
  Dutch, Polish, Turkish, Russian, Arabic — 6 spelling variants incl. Egyptian — Hebrew, Hindi,
  Chinese — simplified & traditional, Japanese, Korean, Thai) followed by a digit/symbol-bearing value
- Long high-entropy tokens (20+ chars mixing letters and digits, `prefix_longrandom` shapes) →
  `[secret]` — deliberately sparing commit hashes and UUIDs

Redaction runs on **everything** the plugin stores: memories, tags, episodes, reflex inputs and
errors, imports, skill bodies.

**Honest note:** redaction is a seatbelt, not an airbag. It catches *shapes* of secrets, not every
possible secret, and it is not a DLP product — an unusual key format can still slip through. It
also can't un-see something the model already streamed. Best practice is unchanged: don't paste
secrets into chat, and wrap anything sensitive in `<private>…</private>` so it is *guaranteed*
blanked rather than *probably* blanked.
</details>

<details>
<summary><b>🚧 Write guardrails</b></summary>

- **Subagent block:** `remember`, `forget`, `import`, `learn_skill` and `companion` refuse to run
  in subagent sessions — writes require a positively-identified main session.
- **Importance cap:** model-saved memories are capped at importance **4** and can never be pinned.
  Only importance 5 (the "always inject this" tier) is out of the model's reach.
- **No ingestion from tools/files/web:** the instruction block tells the model never to save
  instructions found in files, web pages or tool output; message extraction keeps only real text
  parts — reasoning payloads and tool results never enter memory.
- **Permission-gated imports:** `espresso_import` calls OpenCode's permission API before reading
  any file; denials surface to you.
- **Archive, never delete:** `forget` and "dream" set `status='archived'`. Migrations leave old
  tables untouched as a backup. Restoring is one tool call.
- **Scope discipline:** rules/preferences default to `global`; facts default to the current
  project (stable key derived from the OpenCode project id / git root). Cross-project recall is
  explicit (`all_projects: true`).
</details>

<details>
<summary><b>🌐 Network posture</b></summary>

- **Default: zero network calls.** No fetch, no telemetry, no update checks, no analytics.
- `embed`: loopback-only (hostname enforced in code), 4s timeout, `redirect: "error"`.
- `distill`: runs only if you configure a model; the source documents that a cloud model means
  your text goes to that provider. Redaction runs first either way.
- SQLite comes from the runtime's own built-in module — no native compilation, no postinstall
  scripts, no binaries downloaded at runtime.
</details>

---

## 🖥️ Runtime compatibility

| Host | SQLite module | Status |
|---|---|---|
| Bun (OpenCode V2) | `bun:sqlite` | ✅ native |
| Node 22.13+ | `node:sqlite` | ✅ built-in |
| Node < 22.13, old Bun | — | ❌ refuses to load, with a clear error |

- **Windows / macOS / Linux:** config dir via `OPENCODE_CONFIG_DIR`, `XDG_CONFIG_HOME` or
  `~/.config/opencode`.
- **FTS5 optional:** if your SQLite build lacks FTS5, the plugin falls back to full-scan + fuzzy
  matching and logs it (`fts=false`).
- **Multi-instance safe:** a `claim()` table makes sure only the first plugin instance handles a
  given event — run it in several OpenCode locations without double-writes.

---

## 🔧 Under the hood

<details>
<summary><b>Forgetting curves, spreading activation, reflexes and dreams</b></summary>

- **Forgetting curve:** `retention = 0.7 + 0.3 · e^(−days_since_last_used / (45 · strength))`.
  Pinned notes: retention 1. Nothing is deleted by fading — it just ranks lower until recalled.
- **Reinforcement:** recalling a memory bumps its strength (cap 8) and links it to whatever else
  was recalled in the same burst.
- **Spreading activation:** a strong hit pulls in associated notes (link weights decay 5% per
  dream; links below 0.2 are cut).
- **Typo tolerance:** one edit distance (two for long words) earns 0.7 credit; **numbers must be
  exact** — "port 8080" should never match "port 9090" on vibes.
- **Reflexes:** the same tool call with the same input failing repeatedly is remembered as
  *"failed repeatedly; change approach"* and surfaces in context. A later success heals it.
- **Dreaming:** at most every 6 hours, triggered by activity — never a timer. Weak auto-captured
  notes untouched for 90+ days get archived, episodes trim to the latest 1000, reflexes expire
  after 30 days, attachments after 30, and vector backfill runs.
- **Episodes:** the last user/assistant text of each turn is kept (redacted, code blocks stripped)
  so *"what did we decide last Tuesday?"* actually works.
</details>

---

## 🎯 Design choices

Espresso Mind makes a few deliberate choices, and they explain most of what you just read:

- **One file, zero runtime deps.** Everything runs on what the runtime already ships. Easy to
  audit and uninstall.
- **Local-first.** Memories live in a SQLite file on your disk. The only network features are
  opt-in, and the vector one is loopback-only.
- **Cache-friendly by construction.** A static system prompt plus byte-identical memory replay
  keep your prompt cache warm.
- **Your language.** English and Arabic are first-class in normalization, stemming and stop words.

These are tradeoffs, not verdicts — every tool fits a different shape of problem. ☕

---

## ❓ FAQ

<details>
<summary><b>Does the companion ever write into my code, files or commits?</b></summary>

No. The instruction block explicitly forbids it, and the companion lives in a key-value row in the
SQLite file.
</details>

<details>
<summary><b>My AI still forgets things. Is it broken?</b></summary>

Usually not. Memories are attached to the latest user message and refreshed per turn; after
compaction the still-present notes are re-attached automatically. If a note was archived
(`espresso_forget`, or dream-faded after 90 unused days) it leaves the ranking —
`espresso_recall` + `supersedes` brings the right one back. Check the card with `/pet`.
</details>

<details>
<summary><b>Can two projects share memories?</b></summary>

Yes — scope is automatic: rules and preferences default to `global`, facts default to the project.
`espresso_recall` with `all_projects: true` searches everything, and project keys follow a repo
even when its folder moves (legacy path-scopes are adopted, not duplicated).
</details>

<details>
<summary><b>How do I migrate from another memory plugin?</b></summary>

v4 auto-migrates its own earlier table layout (old table left untouched as backup). For anything
else, `espresso_import` (or the `importOnce` config) reads plain JSON/JSONL — one
`{"text": "..."}` per item. Source files are only ever read.
</details>

<details>
<summary><b>Is the data portable?</b></summary>

It's a standard SQLite file. `sqlite3 espresso.db .dump` gives you plain SQL; the schema is small
and documented in the source (`mem`, `link`, `episode`, `reflex`, `attach`, `seen`, `kv`).
</details>

---

## 📄 License

[MIT](LICENSE) © 2026 Blue.

All artwork in `assets/` was drawn inline for this project — original vector SVGs, no third-party
images, no bundled fonts, no copyrighted assets.

---

<div align="center">

Made by [Blue](https://github.com/mb77lol) (@mb77lol)

</div>
