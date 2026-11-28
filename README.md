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

All local links are relative, so the site works under `/website/` or a future custom domain. There is deliberately no `CNAME` file; the existing `indfabco.com` domain has not been moved. Private repository hosting requires an eligible GitHub plan. See [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Site metadata audit

On November 27, 2026 (Pacific time), the original home page at `www.indfabco.com/index.php` was retrieved again. It declares charset, viewport, and compatibility metadata, but no favicon, touch icon, web manifest, canonical URL, description, or social preview tags.

Direct checks for `favicon.ico`, `favicon.png`, `apple-touch-icon.png`, `apple-touch-icon-precomposed.png`, `site.webmanifest`, `manifest.json`, `browserconfig.xml`, `robots.txt`, `sitemap.xml`, `sitemap_index.xml`, `humans.txt`, and `.well-known/security.txt` could not establish whether those files exist: the original host returned HTTP 406 or connection timeouts. These requests also failed through the web fetch service. The original `.ico` file and other metadata files could not be retrieved directly.

The IFC favicon was subsequently recovered as a 16×16 PNG from [Google’s favicon cache](https://www.google.com/s2/favicons?domain=indfabco.com&sz=128) and saved unchanged as `site/favicon.png`. All HTML pages link to it using a relative URL, supporting both project hosting and a custom domain. The cache date is unknown; this PNG is not verified as a byte-for-byte copy of the original `.ico`. DuckDuckGo returned no cached favicon.

Place any other recovered metadata files at the appropriate paths under `site/`; the build includes them automatically.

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
