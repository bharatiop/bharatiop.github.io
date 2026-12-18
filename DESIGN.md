# NAP Lab site — design and content

Visual system and how to add a paper, person, or news item without touching layout CSS.

The site is Jekyll on GitHub Pages. Routes, YAML in `_data/`, and scientific copy stay in those files. Do not invent papers, metrics, people, emails, or vacancies.

## Two surfaces, one identity

| Surface | Where | Tokens |
|---|---|---|
| **Night** | Sticky nav, homepage hero, join band, footer | `--void #04060c`, `--deep #070b16`, `--panel #101828` |
| **Paper** | Inner pages and reading sections | `--paper #fbfcfe`, `--paper-2 #f3f6fb`, `--ink #0a1020` |

- **Accent on night: cyan** `--cyan #45d8ec` (logo dot, hero eyebrow, Vacancies button, focus rings, primary buttons on dark).
- **Accent on paper: deep teal** `--plasma #0a5c6e` (= `--link`). Cyan is never used on paper: it fails contrast. Body text is never an accent colour.
- **Fusion** `#e8a03a` (`--fusion-deep #8f5300` for small text on paper) — one highlight per viewport: hero emphasis, calendar "today", join-band eyebrow. Level badges and card rules on paper use ink/teal/slate, not amber.
- Type: **DM Serif Display** (single weight, 400) for H1–H3; **Inter** variable, 17px / 1.65 for body. Both are **self-hosted** in `/fonts` (`@font-face` at the top of `css/main.css`) so pages make no third-party font requests. Never set `font-weight: 700` on a `--display` element: the face has one weight and the browser would fake-bold it.
- Radii 4 / 6 / 10 / 14 / 20 px (`--r-xs` … `--r-xl`). Buttons are sentence case, 10px radius.
- Contrast (WCAG AA, checked): ink-3 on paper 6.1:1, link on paper 7.4:1, on-dark-3 on void 7.3:1, void on cyan 11.8:1.
- No purple gradients, particle-JS, or stock galaxy heroes. The hero background is two faint radial glows only.

Tokens live in `css/main.css` under `:root`. Inner pages still use older names (`--text-muted`, `--accent-mid`, `--border`, `--serif`); those are aliases of the new tokens. Prefer the new names in new markup. `/research/`, `/publications/` and `/resources/` use scoped `--bg/--card/--accent…` tokens in `css/live.css` (`.pr-r`, `.pr-p`); they are set to the same palette, change them together.

**Header gotcha:** the header's blur is on `.site-header::before`, not on the header. A `backdrop-filter` on the header would trap the fixed-position mobile menu inside the 64px bar.

## File map

```
_config.yml            Jekyll config (pretty permalinks, collections)
_data/                 YAML — the content CMS
  publist.yml          Publication records
  paper_figures.yml    Homepage “selected results” figures
  research_rows.yml    Four research questions
  home_team.yml        Homepage people grid
  team_members.yml     PI record
  PhD.yml              Doctoral researchers
  news.yml             News archive items
  codes.yml            Homepage codes / tools
  alumni_*.yml         Alumni lists (team page)
_includes/
  header.html          Sticky night nav
  footer.html          Night footer
  datetime-widget.html IST clock + mini calendar
  field-news-widget.html  Field Intelligence (restyle only)
_layouts/default.html  Shell: fonts, nav, footer, menu JS
_pages/                All public routes
  home.md              /  — homepage
  research.md          /research/
  team.md              /team/
  publications.md      /publications/
  events.md            /events/
  teaching.md          /teaching/
  vacancies.md         /vacancies/
  allnews.md           /allnews/
css/main.css           Design system (do not compile css/main.scss over this)
css/live.css           Live widgets + research/publications/resources page styles
fonts/                 Self-hosted Inter (variable) + DM Serif Display woff2
```

Homepage order: night hero (H1 + latest papers) → what we do → people → news → live Field Intelligence (INSPIRE) → conferences → positions → **night join band** → resources → codes → contact → night footer. Bands alternate paper / paper-2 so sections read as separate blocks.

Selected paper figures live on `/publications/`, not the homepage. Field Intelligence is fetched in the browser from INSPIRE HEP (`js/field-intel.js`); it is not a hand-edited list.

Nav (one bar): Research · People · Publications · Events · Teaching · Resources · Contact · **Vacancies** (outlined button). Collapses to a full-screen menu below 980px.

## Add a paper

Two places, depending on what you want to show.

### 1. Publications page (the full list)

Edit `_pages/publications.md`. Copy an existing `.pub-item` block. Keep the year, title, authors, and DOI/arXiv as they appear on the paper. Set `data-year` and `data-tags` so the filter buttons still work (`dm`, `osc`, `eos`, `emsg`, `delta`, `highlight`, or a year).

Optional: also append a record to `_data/publist.yml`:

```yaml
- title: "Exact title from the journal or arXiv"
  authors: Author One, Author Two, Bharat Kumar
  link:
    url: https://doi.org/10.xxxx/xxxxx
    display: Journal vol, page (year)
  highlight: 0
```

Do not add a paper that is not submitted, posted, or published.

### 2. Homepage “selected results” figure

1. Put the figure file in `images/papers/` (PNG/JPEG from the paper, not a screenshot of a slide).
2. Append a block to `_data/paper_figures.yml`:

```yaml
- image: /images/papers/your_figure.png
  alt: "One sentence describing the axes / result"
  title: "Short caption"
  citation: "Journal vol, page (year)"
  url: "https://doi.org/10.xxxx/xxxxx"
```

Order in the YAML is display order. Rebuild; the grid updates itself.

## Add a person

### Homepage snapshot

Edit `_data/home_team.yml`. Photo goes in `images/teampic/`.

```yaml
- name: "Given Family"
  photo: /images/teampic/given_pic.jpg
  initials: "GF"
  role: "Ph.D. Researcher · since Mon YYYY<br>M.Sc., Institution"
  tag: "Topic tag"
  links:
    - label: "Scholar ↗"
      url: "https://scholar.google.com/citations?user=..."
```

If the photo is missing, `initials` is shown. Use `tag_class: tag-amber` for alumni.

### Team page

The team page cards currently live in `_pages/team.md` (PI, PhD, masters, alumni). Duplicate the markup of an existing card; do not invent emails. Alumni lists can also be extended in `_data/alumni_members.yml`, `_data/alumni_msc.yml`, `_data/alumni_bsc.yml`, `_data/alumni_visitors.yml`. Doctoral records: `_data/PhD.yml`.

## Add a news item

1. **Archive / All news** — `_pages/allnews.md` (grouped by year) and, for the YAML feed, `_data/news.yml`:

```yaml
- date: 7 September 2026
  headline: Short factual sentence with optional [Markdown link](https://doi.org/...).
```

2. **Homepage news column** — the four featured items are in `_pages/home.md` in the News section. Replace the oldest item with the new one. Do not add rumours or unannounced results.

Upcoming conferences belong on `_pages/events.md` and, if they fall in the current quarter, as a line in `_includes/datetime-widget.html`.

## Add a code card

Edit `_data/codes.yml`. Only link repositories that already exist (the lab GitHub is `https://github.com/bharatiop` unless a dedicated repo URL is public).

## Local build

```bash
bundle install
bundle exec jekyll serve
```

`css/main.scss` (Bootstrap leftover) is excluded so it cannot overwrite `css/main.css`. The standalone `index.html` is also excluded; the homepage is `_pages/home.md`.

## What not to do

- Do not migrate to React, Next, or Webflow.
- Do not invent citation counts, vacancies, or ORCID/emails.
- Do not set body copy to `--plasma`.
- Do not add a second fusion highlight in the same viewport.

## Live feeds (conferences, positions, journal papers)

| Feature | Where | How it updates |
|---|---|---|
| Upcoming conferences & schools | `_includes/conferences-widget.html`, `/events/`, homepage | Curated seeds in `_data/conferences.yml` + live INSPIRE HEP; past meetings are hidden by date |
| PhD / postdoc positions worldwide | `_includes/positions-widget.html`, `/vacancies/`, homepage | Curated seeds in `_data/positions.yml` + live INSPIRE jobs; passed deadlines hidden |
| Journal papers (APS, AAS, MNRAS/JCAP/PDU) | `field-news-widget.html` tabs | Live Crossref query by ISSN (`js/live-feeds.js`, `JOURNALS`) |
| Weekly snapshot fallback | `_data/live_feeds.json` | `.github/workflows/update-feeds.yml` runs `scripts/update_feeds.py` Mondays |
| Open problems | `_data/open_problems.yml` -> `_includes/open-problems.html` | Hand-edited |

A page that uses a widget needs `feeds: true` in its front matter. To pin a meeting or post, add it to the YAML seed file (ISO dates). Styles live in `css/live.css`.
