# Industrial Fabrication Company website

The static website for [Industrial Fabrication Company](https://indfabco.com/), hosted on GitHub Pages. All published HTML, styles, scripts, images, fonts, downloads, and metadata live in `site/`.

## Check and run locally

Install [Lychee](https://github.com/lycheeverse/lychee) for link checking. On macOS:

```sh
brew install lychee
```

From the repository root, check the HTML and CSS links and start a local server:

```sh
lychee --offline --no-progress 'site/**/*.html' 'site/**/*.css'
python3 -m http.server 8000 --directory site
```

Open <http://localhost:8000>. Python 3 is only needed for the preview server. Edit files under `site/` and refresh the browser; no build step or JavaScript tooling is required. Rerun Lychee after changes.

The offline check validates local link and asset targets without making network requests. It does not check remote services, HTML structure, browser behavior, or message delivery. Browser-check affected pages and interactions before publishing.

## GitHub Pages setup

In [repository Settings → Pages](https://github.com/IndustrialFabricationCompany/website/settings/pages), select **GitHub Actions** as the publishing source and set the custom domain to `indfabco.com`. The `github-pages` environment is used for deployment.

The intended public address is <https://indfabco.com/>. The repository's default Pages address is <https://industrialfabricationcompany.github.io/website/>; GitHub redirects it to the configured custom domain. Domain verification, DNS, and HTTPS are configured separately from the repository files. This Actions-based setup does not require a `CNAME` file. See [GitHub's custom-domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Publishing

The [Pages workflow](.github/workflows/pages.yml) handles validation and deployment:

- **Pull requests:** check local HTML and CSS links with Lychee in offline mode; do not publish.
- **Pushes to `main`:** check links, upload `site/` directly as a Pages artifact, and deploy it through the `github-pages` environment.
- **Manual publishing:** run **Validate and deploy GitHub Pages** from the repository's Actions tab using **Run workflow** on `main`.

To publish a change, edit `site/`, run Lychee locally, review the changes, and commit and push to `main` (or merge a pull request into `main`). Check the [Actions run](https://github.com/IndustrialFabricationCompany/website/actions/workflows/pages.yml) for deployment success. Only the contents of `site/` are published; documentation and workflow configuration remain outside the deployed site.

Keep links and asset references relative so local previews and Pages hosting both work. Update absolute URLs in `site/sitemap.xml` if the public domain changes.

## Search indexing and older URLs

The sitemap lists the canonical URLs for pages intended to appear in search. Keep the sitemap and canonical links up to date when moving or adding those pages. The public `robots.txt` allows search crawlers and points to the sitemap.

The QuickBooks policy and connection help pages under `site/erp/` stay publicly reachable for Intuit and IFC staff. They use `noindex` and belong outside the sitemap. Crawlers need access to read the `noindex` tag.

Older contact and gallery URLs lead to the quote form and relevant Our Work categories. Coupon Bender and accessory pages lead to Shopify. The old PHP paths use static directory indexes with immediate redirects.

## Temporary migration notes

See [MIGRATION.md](MIGRATION.md) for the original site capture and the checks to run after publishing the refresh.
