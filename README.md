# Industrial Fabrication Company website

Static migration of the public [indfabco.com](https://indfabco.com/) website, captured November 27, 2026 (Pacific time). The existing content, branding, photos, specification PDFs, and page layout are preserved.

## Run locally

Requires Python 3.9 or newer; no packages or JavaScript build tools are needed.

```sh
python3 scripts/build.py
python3 -m http.server 8000 --directory _site
```

Open <http://localhost:8000>. The build validates local HTML and CSS references and copies `site/` into `_site/` (ignored by Git).

## GitHub Pages

The workflow in `.github/workflows/pages.yml` validates pull requests and publishes pushes to `main` using the official GitHub Pages actions. In repository **Settings → Pages**, the publishing source must be **GitHub Actions**. The default website address is:

<https://industrialfabricationcompany.github.io/website/>

All local links are relative, so the site works under `/website/` or a custom domain. GitHub Pages is now configured for `indfabco.com`; DNS propagation and certificate provisioning are managed separately. The Actions publishing source does not require a `CNAME` file. Private repository hosting requires an eligible GitHub plan. See [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Site metadata audit

Checked November 27, 2026 (Pacific time). After the original host blocked earlier batch requests, the follow-up check used one request at a time, with 15-second pauses, no retries, and a stop condition for errors or security rejections. All nine checks completed with HTTP 200 or 404.

| Original path | Response | Migration |
| --- | --- | --- |
| `/favicon.ico` | 200 | Exact response bytes saved as `site/favicon.ico`; all 11 pages link to it. |
| `/sitemap.xml` | 200 | Original retained in `docs/original-sitemap.xml`; published version adapted to the static site. |
| `/robots.txt` | 404 | No file to copy. |
| `/apple-touch-icon.png` | 404 | No file to copy. |
| `/apple-touch-icon-precomposed.png` | 404 | No file to copy. |
| `/site.webmanifest` | 404 | No file to copy. |
| `/manifest.json` | 404 | No file to copy. |
| `/browserconfig.xml` | 404 | No file to copy. |
| `/sitemap_index.xml` | 404 | No file to copy. |

The original favicon is a 16×16 PNG payload served under the `.ico` filename. It replaces the temporary Google-cached PNG; its contents are preserved unchanged. Relative icon links support both the GitHub Pages project URL and a custom domain.

The original sitemap was last updated in 2019. The published `site/sitemap.xml` lists the 11 migrated pages and two specification PDFs using the configured custom domain, `https://indfabco.com/`, and `.html` paths. The duplicate homepage entry and legacy `platform-fabrication.php` and `architectural.php` entries have no counterparts in the migrated site and are omitted from the published sitemap; they remain in the reference copy. No request was made to those legacy pages in this audit. Update the URL prefix in `site/sitemap.xml` if the custom domain changes.

The retrieved home page declares charset, viewport, and compatibility metadata, but no favicon link, touch icon, web manifest, canonical URL, description, or social preview tags. This audit covers the paths above, not an exhaustive server file listing.

Additional metadata files placed under `site/` are included by the build automatically.

## Content and migration details

- Eleven pages are included: Home, About, Facility, Capabilities, Ducting, Stacks, Tanks/Piping, Structural, Weld Test Bender, Optional Plungers and Accessories, and Contact.
- Public `.php` URLs were fetched as rendered HTML and saved as `.html`; links between pages and to downloads now resolve locally. The original server-side PHP source was not available, so this repository does not reproduce or make claims about unseen server-side behavior.
- Bootstrap, jQuery, Font Awesome, fonts, images, and both specification PDFs are stored locally. Existing library license headers remain intact; bundled library license text is in `site/licenses/`. Original business content and images belong to their respective owners; no new license is assigned to them.
- The contact form remains with the existing CoffeeCup provider. Its provider embed is loaded directly over HTTPS, with the original visible content preserved. The hosted form loads, but submitting a real inquiry has not been tested.
- The Shopify shop remains at `https://shop.indfabco.com/`; commerce is not hosted by GitHub Pages.
- The existing accessiBe widget still loads from its provider; availability or domain licensing is managed there.
- Duplicate `<head>` elements emitted by the original editor were consolidated, page titles were made descriptive, and the document language was set to English. Three CSS references already returning 404 on the original site (unused legacy navigation icons and an SVG font fallback) were removed. Working font formats remain.
- Footer copyright text is a snapshot of the original rendered page and should be updated as needed.

All publishable content lives in `site/`. Edit `site/*.html` for content, `site/css/style.css` for styling, and `site/images/` for photos and downloads. Repository documentation, build scripts, and workflow configuration stay outside `site/`. Run the build before pushing changes.
