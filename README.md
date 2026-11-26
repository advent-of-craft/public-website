# Advent of Craft Public Website

This repository hosts the Advent of Craft public website as a static GitHub Pages hub.

GitHub Pages should serve the `docs/` directory. The root `CNAME` points the site to `adventofcraft.com`.

## Structure

```text
docs/
  index.html
  craft-monthly/
    index.html
  2024/
  2025/
  2026/                    # generated from admin-2026/publish/docs/
  assets/
    css/
      style.css
```

The `2024/` and `2025/` folders under `docs/` are local archive copies served as `/2024/` and `/2025/`.

## 2026 website updates

`docs/2026/` is generated from the separate `admin-2026` repository; edit `publish/docs/` there,
not the generated copy here. The edition is served at `/2026/`; its exercise links target
`https://github.com/advent-of-craft/2026`.

From the admin repository, run `node tooling/site-sync.js --repo C:/git/public-website --check`
to preview/test, then use `--apply` to test and copy. Review and commit the generated files,
including `.aoc-2026-sync.json`, together. The tool never commits or pushes and does not own
the homepage, archives, Craft Monthly or CNAME. Direct edits inside the generated subtree are
refused on the next sync. See admin's `tooling/WEBSITE-SYNC.md` for recovery and regression tests.

## Local Preview

Open `docs/index.html` directly in a browser, or run:

```powershell
python -m http.server 8000 -d docs
```

Then visit `http://localhost:8000`.

## Visible Test

Before publishing, verify these routes in a browser:

- `/`
- `/craft-monthly/`
- `/craft-monthly/#may-2026`
- `/2024/`
- `/2025/`
- `/2026/`
- `/2026/my.html`

Check desktop and mobile widths, keyboard focus, image loading, and internal links.
