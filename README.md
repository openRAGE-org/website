# OpenRAGE website

Source of <https://openrage.dev>, built with [Zola](https://www.getzola.org) (one binary, no other tools).

| What | Where |
|---|---|
| Landing page text, highlights, screenshots, supported games | `content/_index.md` (front matter + Markdown) |
| Getting started, user guide, command line, development | `content/getting-started.md`, `guide.md`, `cli.md`, `development.md` (the user documentation lives here, not in the main README) |
| New page | add `content/<name>.md` with `title` and `description` in the front matter |
| Layout | `templates/` |
| CSS, theme toggle, release links | `static/` |
| Feedback form | `content/feedback.md`, `templates/feedback.html`, `static/feedback.js`; the Cloudflare Worker that receives it is in [`worker/`](worker/README.md) |
| Screenshots | `static/images/` (the main repository keeps its own copies for its README) |
| Licence data | `crates/openrage-app/src/third_party_licenses.json` in the main repository (copied to `data/` at build time) |

Markdown supports GitHub-style alerts (`> [!NOTE]`, `> [!WARNING]`) and `{{ <downloads /> }}` for the
download buttons of the latest release. `{{ <shot image="name.png" alt="What it shows" /> }}` puts a picture from
`static/images/` into a page; a click enlarges it.

## Preview locally

Install Zola (the version is pinned in [`.github/workflows/pages.yml`](.github/workflows/pages.yml)), e.g. the
release binary from <https://github.com/getzola/zola/releases>, then:

```sh
# OPENRAGE = your checkout of https://github.com/Two-Play/openrage
mkdir -p data && cp "$OPENRAGE"/crates/openrage-app/src/third_party_licenses.json data/
zola serve          # http://127.0.0.1:1111, reloads on save
```

## Checks and deployment

The *Website* workflow runs on every pull request: `zola check` (content, internal links; external links only
warn), `zola build`, and `check_site.py` (links, anchors, alt texts, titles in the built HTML). Pushes to `main`
also deploy the site to GitHub Pages at <https://openrage.dev> (`static/CNAME`). The licence data
comes from the main repository's `develop` branch; after it changes there, run the workflow by hand
(*Actions → Website → Run workflow*).
