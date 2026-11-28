# Industrial Fabrication Company website

The static website for [Industrial Fabrication Company](https://indfabco.com/), hosted on GitHub Pages. All published HTML, styles, scripts, images, fonts, downloads, and metadata live in `site/`.

## Run locally

Requires Python 3.9 or newer. No package installation or JavaScript build tools are needed.

From the repository root:

```sh
python3 scripts/build.py
python3 -m http.server 8000 --directory _site
```

Open <http://localhost:8000>. The build checks local HTML and CSS references, then copies `site/` into the ignored `_site/` directory. After editing files under `site/`, run the build again and refresh the browser. `_site/` is generated output; edit the source files in `site/`.

## GitHub Pages setup

In [repository Settings → Pages](https://github.com/IndustrialFabricationCompany/website/settings/pages), select **GitHub Actions** as the publishing source and set the custom domain to `indfabco.com`. The `github-pages` environment is used for deployment.

The intended public address is <https://indfabco.com/>. The repository's default Pages address is <https://industrialfabricationcompany.github.io/website/>; GitHub redirects it to the configured custom domain. Domain verification, DNS, and HTTPS are configured separately from the repository files. This Actions-based setup does not require a `CNAME` file. See [GitHub's custom-domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Publishing

The [Pages workflow](.github/workflows/pages.yml) handles validation and deployment:

- **Pull requests:** run `python3 scripts/build.py` to validate and stage the site; do not publish.
- **Pushes to `main`:** validate, upload `_site/` as a Pages artifact, and deploy it through the `github-pages` environment.
- **Manual publishing:** run **Validate and deploy GitHub Pages** from the repository's Actions tab using **Run workflow** on `main`.

To publish a change, edit `site/`, run the build locally, review the changes, and commit and push to `main` (or merge a pull request into `main`). Check the [Actions run](https://github.com/IndustrialFabricationCompany/website/actions/workflows/pages.yml) for deployment success. Only the contents of `site/` are published; documentation and build scripts remain outside the deployed site.

Keep links and asset references relative so local previews and Pages hosting both work. Update absolute URLs in `site/sitemap.xml` if the public domain changes.

## Temporary migration notes

The existing site is being captured and moved to GitHub Pages before a replacement website is launched. See [MIGRATION.md](MIGRATION.md) for the capture details and remaining domain verification, DNS, and HTTPS checklist. That document can be deleted after the replacement site is live.
