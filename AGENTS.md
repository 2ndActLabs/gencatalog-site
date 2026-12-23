# GenCatalog Site Guidelines

## Scope and source

- Start with current `main` and a full Git history. Keep changes within the assigned files and purpose. Preserve unrelated content, formatting and assets.
- Root HTML files are authoritative. For example, `comfyui-workflow-viewer.html` serves `/comfyui-workflow-viewer`. Its copy, metadata, JSON-LD and device script live in that file. Pages can share CSS such as `problem-intent.css`. There is no generated page or shared copy template to rebuild.
- `index.html` owns the homepage and pricing. `faq.html` and `support.html` explain product behavior. `get.html` handles desktop downloads and mobile visitors. `mobile.html` describes the companion. Verify factual changes against the current distributed product with the maintainer.
- Align affected visible text, title, description, social metadata and inline `application/ld+json` blocks. Keep structured answers supported by visible content. Preserve canonical routes, breadcrumb order, published dates and unrelated schema. Update an existing article’s `dateModified` for a material revision.
- Keep `llms.txt` and `llms-full.txt` aligned with pricing, access, supported platforms, privacy and canonical links. Link to `/get` for desktop downloads. Keep `/get` noindex and outside the sitemap.

## Commercial contributions

- Read-only contributors return the ticket, base SHA, a narrow patch and test results to the maintainer. This guide grants no additional access. If a fork workflow is separately approved, use `gc-growth/<ticket>` in the approved fork and open a draft PR. Commercial contributors must not push a branch to this repository.
- Edit only assigned text and explicitly approved metadata or JSON-LD strings. Preserve HTML structure, link destinations, IDs, classes, scripts, styling, tracking attributes, `.smart-dl-btn`, `.dl-label`, `data-mac` and `data-win`. Flag dependencies outside the assignment. The maintainer handles paired freshness edits and the development log.
- Do not change prices, offers, billing or license terms, checkout URLs, installers, redirects, device detection, analytics, storage, Functions, workflows, secrets or settings. Do not add tracking, pixels, identifiers, query parameters or referral history. Keep raw URLs, campaign text and personal data out of event labels and installer or checkout links.
- Do not access application repositories or credentials, initiate purchases, send test analytics, merge, publish, deploy, dispatch workflows or purge caches. Use local fixtures and intercept external requests in browser tests.

## Crawl freshness

- For each changed indexable page match its canonical URL in `sitemap.xml`. Change only that URL’s `<lastmod>` and the same route’s date in `LAST_MODIFIED_BY_PATH` in `functions/_middleware.js`. Leave unrelated dates and middleware logic alone. Keep all indexable canonical URLs in the sitemap and the canonical sitemap reference in `robots.txt`.
- The checker uses today’s **UTC** date for a dirty page. For a committed page it uses `git log --no-merges -1 --format=%cs -- <file>`. Use the content commit date, even if deployment happens later. Committing with `TZ=UTC` avoids a local midnight mismatch. Recheck after committing, rebasing or squashing.
- A contributor without permission to edit the date pair should report both required dates. The maintainer applies them and reruns the checks on the final commit. Never skip a failing freshness check.

## Validate from the repository root

Use a current Node.js release, Git, Bash and curl. The version check sends HEAD requests to the public installers. It does not start checkout or download a build.

```sh
git diff --check
node scripts/check-crawl-freshness.mjs
node scripts/test-html-validator.mjs
node scripts/check-subscription-draft.mjs
node --check analytics.js
node scripts/test-checkout-click.mjs
if [ -f scripts/test-download-privacy.mjs ]; then node scripts/test-download-privacy.mjs; fi
bash scripts/update-version.sh --check
```

- The HTML validator tests response headers, conditional requests and redirects. Its `/grok` fixture depends on that page’s actual date. It does not validate layout or copy. The full subscription check parses JSON-LD and checks offers, checkout links, customer claims and footers. The narrower `--checkout-only` check is included in the version check.
- Keep each priced `SoftwareApplication` offer and nested `UnitPriceSpecification` aligned with the approved annual price, currency and `P1Y` duration. The offer URL, homepage Subscribe button and `llms.txt` must use the same approved Stripe destination. Never decorate that link or substitute a test checkout.
- Inspect the final diff against the base, including inline scripts and links. Check desktop and narrow layouts, keyboard access, affected states, anchor targets and mobile download behavior locally. Compare visible claims to the parsed schema. Report skipped checks and failures explicitly.
- Maintainers record decisions, affected paths, checks and remaining work in `DEVLOG.md`. Exclude credentials, customer data and sensitive logs.

## Release updates for maintainers

- Keep the public desktop version aligned across `index.html` (including `softwareVersion`), `get.html` (check both `VERSION` and `MAC_VERSION`) and `release-notes.html`. Verify both approved installers return HTTP 200.
- For an authorized release, use `TZ=UTC bash scripts/update-version.sh <new-version>` on macOS after both artifacts are live. The helper checks the downloads, updates version text and sets two sitemap dates. Write release notes by hand, align the middleware dates and run the full checklist including `bash scripts/update-version.sh --check` before pushing.
- Write public copy for customers. Describe only what people can see, do or rely on. Keep branch names, `origin/main`, PRs, cherry-picks, worktrees, cleanup, build provenance, R2 mechanics, notarization, CI and internal regression causes in development records. Reread the release notes as a customer before publishing.

## Review and deployment

- The `pull_request` workflow in `.github/workflows/checkout-links.yml` uses read-only repository contents and runs on opening, reopening or updating PR code, including drafts, subject to GitHub’s fork approval rules. Inspect the workflow on the target and proposed revisions. A green check does not cover the full checklist or authorize release.
- Cloudflare Pages is separate from GitHub Actions. Same-repository branch pushes and PR updates can publish public previews before review. Draft status does not prevent this. [Cloudflare’s GitHub integration](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/) excludes fork PRs from automatic preview URLs. Verify current branch controls before any push. Never put secrets or private material in this public repository.
- A push to `main`, including a merge, triggers production deployment. Separately, `.github/workflows/cloudflare-cache-purge.yml` runs on main pushes or manual dispatch. It checks freshness, middleware and version, waits for Pages success on the exact commit and then uses a repository secret to purge the zone cache. This happens after the push and cannot prevent publication. The maintainer keeps the `CLOUDFLARE_CACHE_API_TOKEN` secret current.
- For an approved release, the maintainer should preserve content commit dates with a merge commit, check that its subject does not start with a Pages skip flag, then verify the deployed pages and cache workflow. Contributor instructions alone do not enforce repository permissions.
