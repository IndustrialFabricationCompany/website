# Working on this repository

This repository contains Industrial Fabrication Company's static website. Start with [README.md](README.md) for local development, GitHub Pages configuration, and publishing. The deployment implementation is [.github/workflows/pages.yml](.github/workflows/pages.yml).

## Make a change

- Edit published content under `site/`: HTML pages, `css/`, `js/`, `images/`, fonts, downloads, and metadata.
- Treat `_site/` as generated output. Do not edit or commit it; `scripts/build.py` recreates it from `site/`.
- Keep documentation, build scripts, and workflow configuration outside `site/` so they are not published.
- Follow the existing static HTML/CSS/JavaScript structure. No package installation or JavaScript build tools are currently required.
- Keep internal links and asset references relative. If pages or the public domain change, update `site/sitemap.xml` too.
- Keep changes within the requested scope. Preserve existing content and appearance during maintenance unless the user requests a redesign or replacement.
- Keep the README current when changing development or publishing behavior. While present, [MIGRATION.md](MIGRATION.md) records temporary migration details and remaining cutover steps.

## Validate and preview locally

From the repository root, using Python 3.9 or newer:

```sh
python3 scripts/build.py
python3 -m http.server 8000 --directory _site
```

Open <http://localhost:8000>. Rebuild after each source change and refresh the browser; this server does not rebuild automatically. Stop the server with Ctrl+C when finished.

The build checks HTML doctypes and local HTML/CSS references, then stages the site. Fix build errors before publishing. For website changes, inspect the affected pages and interactions in a browser when available; check relevant narrow and wide layouts. The build does not verify external services or message delivery. Report any verification limits accurately.

Review the diff and run `git diff --check`. Documentation-only changes need link and whitespace checks rather than a website rebuild.

## Publish a change

Follow the publishing workflow in [README.md](README.md#publishing):

1. Validate and review the source changes, then commit them.
2. Push to `main`, or merge a pull request into `main`, to publish. Every push to `main` triggers deployment; pull requests validate without publishing.
3. Check **Validate and deploy GitHub Pages** in the repository's Actions tab. When publishing, follow the run to completion and resolve failures before reporting success. With GitHub CLI, use `gh run list --workflow pages.yml --branch main` and `gh run watch RUN_ID --exit-status`.
4. Verify the affected public pages or assets after a successful deployment. The public domain and Pages setup are documented in the README.

A manual run on `main` is also available through **Actions → Validate and deploy GitHub Pages → Run workflow**. Deploy the `_site/` artifact through the existing Pages workflow; no separate hosting service or `CNAME` file is needed for this Actions-based setup.

## Accessing the original host

Earlier batch downloads triggered the original host's IP protections. If further checks against that host are needed, make one request at a time with at least 15 seconds between requests. Stop on security rejections, connection resets, or timeouts; do not retry in batches. Prefer already captured files under `site/` and `docs/` when they answer the question.
