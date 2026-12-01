# Migration to GitHub Pages

> **Temporary document: this file can be deleted after the replacement website is live.** It tracks the capture and hosting cutover of the old site, not the long-term website workflow.

## Purpose

Preserve the existing indfabco.com website, move that static copy from the original host to GitHub Pages, and then replace it with the new website. Moving hosting first keeps the hosting cutover separate from launching the redesign. See [README.md](README.md) for local development and publishing instructions.

## Current status

Checked November 30, 2026 (Pacific time). Route 53 serves DNS, and the original site is live on GitHub Pages with HTTPS enforced. The refresh deploys with the existing Pages workflow. After publishing it, check the five main pages, the older HTML and PHP URLs, the Shopify links, and a quote request from the live domain. Then submit the new sitemap in Google Search Console.

Checked November 27, 2026 (Pacific time):

- The repository is public, and the captured site has deployed successfully through GitHub Actions.
- Published files are under `site/`; the current workflow checks links with Lychee and uploads that directory directly.
- The Pages custom domain is set to `indfabco.com`.
- The DNS resolver used for this check still returned `45.42.212.133` for both `indfabco.com` and `www.indfabco.com`. No apex AAAA record or `www` CNAME was returned.
- GitHub reported no custom-domain certificate and `https_enforced: false`.
- Organization-level verification has been requested, and GitHub has supplied the TXT record below. DNS publication and completed verification have not been confirmed; the last DNS check returned no TXT answer.

This is a dated snapshot. Recheck DNS and Pages settings before marking the remaining items complete.

## Remaining cutover checklist

### Domain ownership verification

- [x] Request verification for `indfabco.com` in **IndustrialFabricationCompany organization settings → Pages**. GitHub has supplied the TXT record below. This is separate from the custom-domain field in repository settings.
- [ ] Create the DNS TXT record below using the exact hostname and value.
- [ ] Wait for DNS propagation (up to 24 hours) and confirm the TXT record resolves.
- [ ] Click **Verify** in organization settings and confirm verification succeeds. Retain the TXT record afterward.
- [x] Set the repository's Pages custom domain to `indfabco.com`, before pointing DNS at Pages.

| Type | Full hostname | Value |
| --- | --- | --- |
| TXT | `_github-pages-challenge-IndustrialFabricationCompany.indfabco.com` | `ddf5be2174e0202ca4471d635739b1` |

If the DNS editor automatically appends `indfabco.com`, enter only `_github-pages-challenge-IndustrialFabricationCompany` in its Host/Name field.

Check propagation with:

```sh
dig +short TXT _github-pages-challenge-IndustrialFabricationCompany.indfabco.com
```

The answer should contain `ddf5be2174e0202ca4471d635739b1` before completing verification in GitHub.

[GitHub domain verification instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages).

### DNS cutover

- [ ] Save the current DNS records for rollback, including the original website IP `45.42.212.133`.
- [ ] Replace the apex website A record with the four GitHub Pages A records below.
- [ ] Replace the `www` website record with the CNAME below. Its value excludes the repository path.
- [ ] Preserve email records (MX and related TXT records), the verification TXT record, and the Shopify `shop` records.
- [ ] If using IPv6, publish GitHub's four AAAA records below; remove conflicting website AAAA records.
- [ ] Confirm the new records resolve through the authoritative DNS servers and public resolvers, and that the Pages DNS check succeeds. Propagation can take up to 24 hours.

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `industrialfabricationcompany.github.io` |
| AAAA (optional) | `@` | `2606:50c0:8000::153` |
| AAAA (optional) | `@` | `2606:50c0:8001::153` |
| AAAA (optional) | `@` | `2606:50c0:8002::153` |
| AAAA (optional) | `@` | `2606:50c0:8003::153` |

[GitHub DNS configuration instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

### HTTPS and acceptance checks

- [ ] Wait for GitHub to provision the custom-domain certificate after DNS passes its check.
- [ ] Enable **Enforce HTTPS** in repository **Settings → Pages** when available.
- [ ] Check valid HTTPS for both `indfabco.com` and `www.indfabco.com`; confirm `www` redirects to the apex domain and HTTP redirects to HTTPS.
- [ ] Check pages, navigation, images, fonts, favicon, PDFs, and sitemap on the custom domain; check for mixed-content errors.
- [ ] Confirm the CoffeeCup form loads and arrange an authorized end-to-end inquiry test, including receipt. Confirm the Shopify shop link and accessiBe widget work on the domain.
- [ ] Decide how to handle existing `.php` links and search results. The static copy uses `.html`; legacy `.php` redirects have not been implemented.
- [ ] Review the two legacy sitemap entries, `platform-fabrication.php` and `architectural.php`, before retiring the original host; they are not part of the captured pages.
- [ ] Keep the original hosting available until the cutover is accepted and rollback is no longer needed.

[GitHub HTTPS instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).

### Replacement website launch

- [ ] Replace the captured content in `site/` with the new website, keeping the published domain and deployment workflow.
- [ ] Review URLs, redirects, metadata, sitemap, and contact handling for the replacement site; validate and publish it through `main`.
- [ ] Once the replacement is live and accepted, delete this document and its temporary link in the README.

## Capture and implementation notes

The original public site was captured November 27, 2026 (Pacific time). The static copy preserves its business content, branding, photos, specification PDFs, and page layout.

- Eleven pages are included: Home, About, Facility, Capabilities, Ducting, Stacks, Tanks/Piping, Structural, Weld Test Bender, Optional Plungers and Accessories, and Contact.
- Public `.php` URLs were fetched as rendered HTML and saved as `.html`; links between pages and to downloads now resolve locally. The original server-side PHP source was not available, so this repository does not reproduce or make claims about unseen server-side behavior.
- Bootstrap, jQuery, Font Awesome, fonts, images, and both specification PDFs are stored locally. Existing library license headers remain intact; bundled library license text is in `site/licenses/`. Original business content and images belong to their respective owners; no new license is assigned to them.
- The contact form remains with the existing CoffeeCup provider. Its provider embed is loaded directly over HTTPS, with the original visible content preserved. The hosted form loads, but submitting a real inquiry has not been tested.
- The Shopify shop remains at `https://shop.indfabco.com/`; commerce is not hosted by GitHub Pages.
- The existing accessiBe widget still loads from its provider; availability or domain licensing is managed there.
- Duplicate `<head>` elements emitted by the original editor were consolidated, page titles were made descriptive, and the document language was set to English. Three CSS references already returning 404 on the original site (unused legacy navigation icons and an SVG font fallback) were removed. Working font formats remain.
- Footer copyright text is a snapshot of the original rendered page and should be updated as needed.


## Site metadata audit

Checked November 27, 2026 (Pacific time). After the original host blocked earlier batch requests, the follow-up check used one request at a time, with 15-second pauses, no retries, and a stop condition for errors or security rejections. All nine checks completed with HTTP 200 or 404.

| Original path | Response | Migration |
| --- | --- | --- |
| `/favicon.ico` | 200 | Original icon captured and later replaced with the higher-resolution version. |
| `/sitemap.xml` | 200 | Published version adapted to the static site. |
| `/robots.txt` | 404 | No file to copy. |
| `/apple-touch-icon.png` | 404 | No file to copy. |
| `/apple-touch-icon-precomposed.png` | 404 | No file to copy. |
| `/site.webmanifest` | 404 | No file to copy. |
| `/manifest.json` | 404 | No file to copy. |
| `/browserconfig.xml` | 404 | No file to copy. |
| `/sitemap_index.xml` | 404 | No file to copy. |

The original favicon was a 16×16 PNG served as `favicon.ico`. The current favicon traces the existing logo mark in the original icon’s blue. All pages reference the SVG, a multi-resolution ICO, and a 180×180 Apple touch icon using relative links.

The original sitemap was last updated in 2019. The published `site/sitemap.xml` lists the 11 migrated pages and two specification PDFs using the configured custom domain, `https://indfabco.com/`, and `.html` paths. The duplicate homepage entry and legacy `platform-fabrication.php` and `architectural.php` entries have no counterparts in the migrated site and are omitted from the published sitemap. The temporary source sitemap archive has been removed. No request was made to those legacy pages in this audit. Update the URL prefix in `site/sitemap.xml` if the custom domain changes.

The retrieved home page declares charset, viewport, and compatibility metadata, but no favicon link, touch icon, web manifest, canonical URL, description, or social preview tags. This audit covers the paths above, not an exhaustive server file listing.

Additional metadata files placed under `site/` are published automatically.
