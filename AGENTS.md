# Working on this repository

This repository contains Industrial Fabrication Company's static website. Start with [README.md](README.md) for local development, GitHub Pages configuration, and publishing. The deployment implementation is [.github/workflows/pages.yml](.github/workflows/pages.yml).

For Route 53, AWS access, or changes involving another IFC repository, see the private [IFC infrastructure repository](https://github.com/IndustrialFabricationCompany/infrastructure). If it is checked out next to this repo, read `../infrastructure/README.md` and `../infrastructure/AGENTS.md`.

## Make a change

- Edit published content under `site/`: HTML pages, `css/`, `js/`, `images/`, fonts, downloads, and metadata.
- The workflow publishes `site/` directly. No generated output directory or custom build script is used.
- Keep documentation and workflow configuration outside `site/` so they are not published.
- Follow the existing static HTML/CSS/JavaScript structure. Use Lychee for local link checking; no JavaScript build tools are required.
- Keep internal links and asset references relative. If pages or the public domain change, update `site/sitemap.xml` too.
- Keep changes within the requested scope. Preserve existing content and appearance during maintenance unless the user requests a redesign or replacement.
- Keep the README current when changing development or publishing behavior. While present, [MIGRATION.md](MIGRATION.md) records temporary migration details and remaining cutover steps.

## Validate and preview locally

Install Lychee as described in the README (`brew install lychee` on macOS). From the repository root:

```sh
lychee --offline --no-progress 'site/**/*.html' 'site/**/*.css'
python3 -m http.server 8000 --directory site
```

Open <http://localhost:8000>. Edit `site/` directly, refresh the browser, and rerun Lychee after changes. There is no build step. Stop the preview server with Ctrl+C when finished.

Fix local link errors before publishing. Keep the check in offline mode: remote URLs are excluded and no network requests are made. Lychee does not validate HTML structure, external services, or message delivery. For website changes, inspect affected pages and interactions in a browser when available; check relevant narrow and wide layouts. Report any verification limits accurately.

Review the diff and run `git diff --check`. Documentation-only changes need document link and whitespace checks rather than a site check.

## Publish a change

Follow the publishing workflow in [README.md](README.md#publishing):

1. Validate and review the source changes, then commit them.
2. Push to `main`, or merge a pull request into `main`, to publish. Every push to `main` triggers deployment; pull requests validate without publishing.
3. Check **Validate and deploy GitHub Pages** in the repository's Actions tab. When publishing, follow the run to completion and resolve failures before reporting success. With GitHub CLI, use `gh run list --workflow pages.yml --branch main` and `gh run watch RUN_ID --exit-status`.
4. Verify the affected public pages or assets after a successful deployment. The public domain and Pages setup are documented in the README.

A manual run on `main` is also available through **Actions → Validate and deploy GitHub Pages → Run workflow**. Upload `site/` as the Pages artifact and deploy it through the existing Pages workflow; no separate hosting service or `CNAME` file is needed for this Actions-based setup.
