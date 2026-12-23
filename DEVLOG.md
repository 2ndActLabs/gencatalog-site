## 2026-12-23 09:46 EST — Published Venice Support and FAQ verified

Site PR #138 passed checkout and Pages checks, then merged as
772e78c5ba5ca15bc16c9d4bf1d6caae59743691. Verified both parents and
the reviewed tree. Actions run 51359524319 confirmed production Pages and
the cache purge for that commit. Retired the exact merged task branch.

Checked /support#venice and /faq#venice on gencatalog.app. Both returned
the approved visible copy and JSON-LD, including the five Venice answers,
the Support section and the original breadcrumbs. Both Last-Modified dates
and the matching entries in the 27-page sitemap are December 23. A first
probe assumed the public GET would have an ETag. It did not, including on
the unchanged release notes. Used the exposed Last-Modified validator.
The previous dates returned 200 with updated content and the new dates
returned 304. One compressed response briefly showed the old Support date.
Plain and gzip responses and both .html and www redirects subsequently
matched the published guidance and structured data for each page.

Live Chromium and WebKit at 1280, 390 and 320 passed Support search,
keyboard focus, release links, all five FAQ toggles, exact answer parity,
the /support#venice-originals link, layout and page error checks. Reviewed
the public mobile renders. No private profile or catalog was needed.
Search engine recrawl timing is external. No product packages changed.
Evidence in GenCatalog-artifacts/2026-12-23/venice-help/ includes
help-deploy.json, live-http.log, live-variants.log, browser-live.log and
screenshots. This verification entry changes DEVLOG.md only.

## 2026-12-23 09:40 EST — Venice guides and search data tested locally

Compared shipped/extension/5.152.14 with the current extension sources.
Verified Library includes Studio and Chat, Studio scans across projects,
scanning precedes Save New, original media checks, exclusions, stopping,
the older Chat badge case and the actual Storage / Allow access message.
Direct public baselines matched the two old pages and their JSON-LD.

Updated only the Venice section and a WebPage / WebPageElement description
in support.html. The guide now covers setup, the scan and save steps,
single saves, personal edits, exclusions and original-file recovery. The
FAQ has five visible Venice answers mirrored in FAQPage JSON-LD, corrected
platform and setup copy and a link straight to /support#venice-originals.
Kept the existing #venice targets, both breadcrumbs and old release links.
Only /support and /faq dates changed in sitemap.xml and functions/_middleware.js.
Used the existing numbered steps, question buttons and heading offsets.
The creator-facing copy follows brand/BRAND-VOICE.md and separates the
count shown before saving from the action that writes files.

The initial offline browser dependency command resolved a parent manifest
and stopped on an unrelated cache miss. A private test directory with its
own package manifest and an explicit prefix used cached Playwright 1.61.1.
The first browser check flagged a five-pixel difference from the open FAQ
icon rotation. Confirmed the same effect on the prior page, retained its
styling and measured label clearance, screen bounds and icon size separately.
All six Chromium and WebKit runs at 1280, 390 and 320 passed five question
toggles, keyboard controls, direct links, support search and layout checks.
Reviewed narrow and wide renders. Exact answer parity, 25 unique structured
FAQ entries, prior breadcrumbs, other FAQ questions, two dates, checkout
clicks, both public installers, 27-page crawl freshness, HTML validator
and git diff checks passed. Run the final checks and verify both pages
after the matching production deployment and cache purge.

## 2026-12-23 09:35 EST — Venice support and FAQ publication

Daniel approved updating and publishing the Venice instructions on both
pages, including structured data for search. Started from clean site main
44422c8fd1128fa71f00d3a31593b6b79a7b9f5c in /private/tmp/gencatalog-venice-help-20261223.
The existing checkout has unrelated edits and a local commit. Leave it
alone. The baseline is the prior Venice-support-review.md and the shipped
Chrome 5.152.14 tag at 824501e with desktop 5.16.124.

Scope is support.html, faq.html, their two dates in sitemap.xml and
functions/_middleware.js, and this log. Keep both #venice anchors.
The old text promises only Chat, denies bulk scan and requires video
playback. Verify actual actions, original-only behavior, exclusions and
recovery against shipped code. Include clear scan steps, one-off saves,
available details and folder access. Mirror the visible Venice FAQ in
FAQPage JSON-LD, update the general platform references and describe
the Support section while preserving breadcrumbs. No other product or
marketing changes. Existing llms.txt and llms-full.txt link to /faq#venice.

Check the actual controls and published versions, schema parity, other
platforms, links, Support search and FAQ interactions on narrow and wide
screens. Verify versions, checkout, crawl freshness, HTML validator, PR
checks, exact production deployment, cache purge and live pages. Use
isolated browser sessions with public site content only. Evidence in
/Users/danieldavis/Dev/GenCatalog-artifacts/2026-12-23/venice-help/.

## 2026-12-23 09:04 EST — Public Chrome and desktop notes verified

Website PR #136 merged as 6df5053ba3e635f9f5833c3045e171799519d13e.
Production Pages and cache purge succeeded in Actions run 51350751052.
A first response and one subsequent HTML check still saw inconsistent
availability language while the public site updated. The final checks
confirmed the December 23 date, exact store link and current instructions
at the canonical release page, its .html redirect, www and a query URL.
Live WebKit at 1280, 390 and 320 matched the edited copy and controls,
with both anchor headings below navigation and no page errors or overflow.
Checked the homepage, /get, sitemap, all four desktop feeds and the public
Chrome listing again. Chrome 5.152.14 and desktop 5.16.124 are public.
Merged site branches through #136 were removed after exact tip checks.
See published-notes-live.log, published-notes-deploy.json and RELEASE.md in
the paired GenCatalog-artifacts/2026-12-23/desktop-5.16.124/ directory.
This record changes no customer-facing files. Preserve the separate
pre-existing site checkout and other work.

## 2026-12-23 09:01 EST — Published Chrome listing reflected in site draft

Replaced the upcoming marker with December 23, 2026, linked GenCatalog
extension to the official listing, and updated the two remaining availability
sentences. Rechecked wording, the actual link and phone layout. WebKit at
1280/390/320 passed exact text, visible fragment targets, link, controls and
overflow checks. Previous release entries remain byte-identical. Version and
checkout checks, both 200 installer links, 27-page crawl freshness, HTML
validator and git diff --check passed. The public extension tag now points
to the exact accepted archive commit, with zero differences in 67 files.
Pair post-merge checks with published-notes-live.log and RELEASE.md in
/Users/danieldavis/Dev/GenCatalog-artifacts/2026-12-23/desktop-5.16.124/.
These notes do not change support guides, installation or extension code.

## 2026-12-23 09:00 EST — Chrome 5.152.14 now public, update the release note

Release notes PR #135 merged as 61587a6183910ed4b998c61254252dda2e00f889.
The exact production deployment and cache purge succeeded in run 51349883848.
The first WebKit response still showed the previous desktop-first page.
After the canonical and fresh URLs both showed the revised page, a fresh
WebKit run passed at 1280, 390 and 320. Both links clear the navigation,
the copy matched and the homepage, installers, sitemap and feeds still agree.

During verification, the Chrome Web Store changed from 5.152.13 to 5.152.14.
At 13:59:37 UTC, the default, English and US English public listings all
returned 5.152.14 dated December 23, 2026. Daniel uploaded the ZIP himself.
See store-publication-check.log and notes-live.log in the paired release
evidence. Replace the preview status with the published date, link to the
store directly, and use current language in the desktop and Higgsfield
instructions. Retain the verified navigation offset and previous history.

## 2026-12-23 08:57 EST — Venice and Higgsfield notes verified locally

The upcoming 5.152.14 entry leads with the effort of saving 20 takes and the
payoff of finding take 17 with the prompt and model. It explains Library vs.
Studio, checking before saving, skipping saved entries, plus the All Assets
scan fix for Higgsfield. Desktop 5.16.124 explains separate entries and edits
and links back to the extension preview. Customer wording reread. Both the
availability line and the desktop link distinguish the upcoming extension
from the shipping app. The public store page returned 5.152.13 directly.

First WebKit copy and width checks passed, but a separate anchor-position
check found the 73 px sticky navigation overlapped the target heading by
10 px at 1280 and 24 px at 390/320. A 76 px scroll margin within the
existing release page stylesheet leaves both titles visible at all widths.
Verified exact article copy and controls, extension and desktop fragment
links, unchanged prior entries, no overflow or page errors, phone and desktop
appearance, version helper with checkout tests and HTTP 200 for both downloads,
27-page crawl freshness, HTML validator and diff checks. See notes-draft.log
and notes-check.cjs in the paired 5.16.124 evidence. Verify the matching
production deployment, final wording, anchors and links after merge.

## 2026-12-23 08:54 EST — Put Venice bulk scan and Higgsfield in the release notes

Daniel requested a more engaging, approachable explanation of the new Chrome
extension, Venice bulk scan and compatibility with the latest Higgsfield changes.
Starting from verified main 581b59e1fe0066e2271505ecb4ff6bbcdff52638 in the same
isolated site clone. Production run 51348587797 passed for that documentation
merge. The first run lookup was too early and the next found the deployment.

Read brand/BRAND-VOICE.md, the current notes and the actual 5.152.14 popup
and Venice worker. The public store page still displays 5.152.13. Daniel has
uploaded 5.152.14, so identify it as upcoming with no release date claim.
Give the preview its own anchor and explain what the desktop release does
for separate generations and manual edits. Cover both scan locations and
the All Assets symptom. Keep prior releases, downloads and layout intact.
The release page already carries today's date in the sitemap and middleware.
Verify version, customer wording, existing anchors, responsive layout and
live deployment. Limit changes to release-notes.html and this log.

## 2026-12-23 08:50 EST — Desktop 5.16.124 website published and verified

Release PR #133 merged as cbf257e9ca9e3cf3e9f932149d5884472a9bc1c5.
The checkout and Cloudflare Pages checks passed. A pre-merge fetch with an
abbreviated refspec had removed the local origin/main pointer in this
single-branch temporary clone. An explicit full heads/main fetch restored it.
The exact remote base, PR tip, tree and both merge parents were verified.
Production Pages and cache purge succeeded for that merge in Actions run
51348044935. The corresponding local and remote release branch was retired
after proving its exact merged tip. Unrelated work and branches are intact.

WebKit on the public site at 1280 and 390 confirmed the Venice desktop note
and the expected download order for Mac and Windows. The homepage version,
structured data and footer agree with both installers, and both links returned
HTTP 200. The live sitemap matches the source. The four public feeds and both
updater clients have already passed. See site-published.log and site-deploy.json
in the paired desktop release evidence. This follow-up changes only DEVLOG.
Check its matching deployment and final production version before removing the
temporary checkout. The shared site checkout was left unchanged.

## 2026-12-23 08:47 EST — Desktop 5.16.124 site release verified locally

All 12 versioned public files and maps matched the signed release folder.
After comparing all prior rollback feeds, the four new public feeds matched
and the 16-URL check passed at 13:47:03 UTC. Isolated macOS and Windows
updater downloads from 5.16.123 matched 5.16.124 using full-file fallback
on HTTP 200 for range requests. No installation on Daniel's machine.

After both public installer links returned 200, ran scripts/update-version.sh
5.16.124 and --check. index.html and get.html contain only the six version
replacements. Updated the homepage and release notes dates in sitemap.xml
and functions/_middleware.js. Added the Venice entry in release-notes.html.
Removing that one new article reproduces the previous file exactly. Checked
customer wording and held the Chrome release note for confirmed publication.
Checkout and click tests, 27-page crawl freshness, HTML validator, git diff
--check and local WebKit 1280/390 passed. Visually checked both widths.
No changes to pricing, checkout code or other copy. Publish this site change,
verify the matching deployment, cache purge and live links. Evidence in the
paired GenCatalog-artifacts/2026-12-23/desktop-5.16.124/ directory.

## 2026-12-23 08:37 EST — Desktop 5.16.124 release preparation

Daniel authorized the Mac and Windows release. Prepare the download links,
homepage version, a customer-facing Venice save note and crawl dates in a
clean temporary clone at /private/tmp/gencatalog-site-release-5-16-124.
Started at 98a1aa28e6ef37b9f1fa8eccf6a9b6de576b01e0 on origin/main.
The separate local site checkout has existing changes and stays untouched.
Keep earlier release notes byte-for-byte and leave Chrome at its published
version until Daniel submits the new package and confirms publication.

Draft the release note first. Check the new artifact links, use the official
version helper only after they are live, then check versions, checkout,
crawl dates, validators and WebKit at desktop and narrow widths. Verify the
exact Pages deployment and public downloads before closing out.

## 2026-12-20 EST — 5.16.123 website published and verified

Release PR #130 merged as 533914b137cea56bc187ba7383e5afbf3202e4e4.
Its exact production deployment and cache purge passed in Actions run
50662769711. Actual live WebKit at 1280/390 widths confirmed homepage hero,
footer/structured version, /get Mac and Windows URLs, App polish note and no
page errors. Version 5.16.123 agrees with all four public updater feeds and
verified artifacts. Earlier release entries and remaining notes-page bytes
are unchanged. No pricing/checkout/support/privacy behavior changed. Detailed
public download/update proof is in the paired desktop release evidence folder.
This is a documentation-only completion record over the already verified live
payload; Git closeout remains. Preserve the original dirty/stale canonical
checkout and unrelated branches. Retire only this task's clean temporary clone
after proving the merged source is on origin/main.

## 2026-12-20 EST — Desktop 5.16.123 site verified locally; publication next

Final installers, ZIP, blockmaps and four feeds are public and verified at both
download layouts. Official release verification passed all 16 URLs. Independent
Mac/Windows updater downloads passed from isolated 5.16.122 caches and matched
the final archives; no installed user app was changed. Only then ran the official
update-version.sh 5.16.123 and --check. Checkout links/clicks, crawl freshness
(27 URLs/pages), HTML validator and isolated WebKit at 1280/390 widths passed.
The new note is only App polish / General improvements and refinements throughout
the app. Earlier release entries are unchanged. Files: index.html, get.html,
release-notes.html, sitemap.xml, functions/_middleware.js (freshness dates for
the homepage/release notes), and DEVLOG.md. No pricing or payment changes.
Next: merge tested release PR, verify exact Pages deployment/cache purge and
live homepage/downloads/notes; preserve all pre-existing canonical edits.
Evidence: /Users/danieldavis/Dev/GenCatalog-artifacts/2026-12-19/desktop-5.16.123/.

## 2026-12-20 EST — Desktop 5.16.123 release surfaces prepared; not published

Daniel approved receiver-first deployment followed by desktop release. Prepared
an isolated clone at origin/main b3910b0 after linked checkout repeatedly stalled
on the old local object store. Interrupted only the task-created restore and
removed only its partial checkout with no unique commits; existing dirty main,
other worktrees and changes remain untouched. Its no-commit reserved branch may
remain until final closeout. Added App polish release note only. Hold all version
and download changes until verified installers are public, then use the official
version script, update crawl freshness, run release/HTML/checkout checks and
inspect desktop/mobile pages. No pricing, checkout, support or telemetry copy
changes are authorized here. Preserve earlier notes byte for byte.

## 2026-12-18 09:10 EST — Desktop 5.16.122 | corrected downloads and release note verified

Verified the 5.16.122 files and feeds publicly before using scripts/update-version.sh. Its only changes are the two download targets and displayed version in get.html and the structured data, hero and footer in index.html. release-notes.html now points people who saw the import error in either 5.16.120 or 5.16.121 to the tested fix. The deployed 5.16.120 text and all earlier entries are unchanged. December 18 freshness metadata remains current.

The version and link checks, both checkout checks, crawl dates, HTML validator and isolated desktop and phone WebKit tests passed. Use the reviewed commit on PR #129 and verify the exact production deployment, cache purge, notes, direct downloads and previous help link. [Release report and final deployment record](/Users/danieldavis/Dev/GenCatalog-artifacts/2026-12-18/Release-5.16.122.md).

## 2026-12-18 08:57 EST — Desktop 5.16.122 | hold the previous unpublished site update

The previous note and links in 07cb651 did not merge. The checkout tracks main alone, so the original identity check stopped before merging PR #129. The exact pushed site commit was subsequently fetched explicitly. Daniel reproduced the failure after updating to 5.16.121. The physical drive, unlike the original disk image, deferred file allocation until flush or close. Confirmed this with synthetic files away from the live catalog. Daniel approved 5.16.122 after testing on that drive, APFS and the packaged apps. Supersede the unpublished note in this same branch. Preserve every deployed entry including 5.16.120 and keep index.html and get.html pending until the versioned files are verified. The production site still links 5.16.120.

## 2026-12-18 08:49 EST — Desktop 5.16.121 | downloads and release note ready

Verified the public Mac and Windows downloads, blockmaps and updater feeds against the final builds at both public paths. The updater test fetched the two expected 5.16.121 payloads with matching hashes. The official update-version.sh 5.16.121 script changed only the three desktop version references each in index.html and get.html. The homepage, release notes and Last-Modified metadata already had the December 18 date. release-notes.html adds only the new entry and preserves the shorter 5.16.120 text and link.

Version check, checkout and click tests, crawl freshness, HTML validation and WebKit passed. Desktop and mobile widths fit, the support link and search work and the Mac and Windows buttons and automatic requests target the verified installers. Check the exact Pages merge and cache purge, then verify production bytes, response dates and rendered pages. [Release evidence and final status](/Users/danieldavis/Dev/GenCatalog-artifacts/2026-12-18/Release-5.16.121.md).

## 2026-12-18 08:40 EST — Desktop 5.16.121 | release note preview

Checked the 5.16.121 note at 1280 and 390 pixels in isolated WebKit. It names the error, explains when to retry and makes clear that earlier extra copies stay on disk. No overflow or page errors. Confirmed the preceding 5.16.120 link opens the import instructions and that the help search still finds Keep originals. Compared the previous note and all earlier entries against 2420bb2 byte for byte. [Screenshots and results](/Users/danieldavis/Dev/GenCatalog-artifacts/2026-12-18/desktop-5.16.121/site-draft.log) are stored with the release evidence. The production version is still 5.16.120. Hold site links until installer verification.

## 2026-12-18 08:30 EST — Desktop 5.16.121 | exFAT import correction

Daniel approved the desktop hotfix and accompanying website changes. Started from 2420bb2 with the revised 5.16.120 entry intact. Drafted just the 5.16.121 note in release-notes.html. Explain the exFAT error, how retries handle files already cataloged, and that earlier extras are left in place. Do not change the import help, pricing or other releases. Both indexable pages already have the December 18 date in sitemap.xml and functions/_middleware.js. Hold index.html and get.html for the official version script after both downloads are live. Run version, checkout, freshness, HTML and WebKit checks before publication and check the public site after deployment.

## 2026-12-18 00:42 EST — Desktop 5.16.120 | simplify the release note

The desktop release and website PR #127 were published and verified on December 18. Daniel found the new release note awkward and approved the shorter draft. The live entry matched c1f9b7f. The previous wording described the import controls before explaining the new option. Change only the 5.16.120 block in release-notes.html and this log. Lead with moving original files to the Trash or Recycle Bin from GenCatalog, preserve the confirmation and matching-copy safeguards, and leave the instructions in /support#local-import. Retain the existing version, December 18 dates, anchor and earlier entries. No change to downloads or app behavior.

The draft rendered at 390 and 1280 pixels in isolated WebKit. The help link opened the local import instructions. Verify the exact diff, site checks, deployment, public wording and link. Retain the results in [release-note](/Users/danieldavis/Dev/GenCatalog-artifacts/2026-12-18/desktop-5.16.120/release-note).

00:42 EST — Verified exactly three customer-facing lines changed. All previous entries remain byte-identical. Both installer URLs, version consistency, checkout links and clicks, all 27 crawl dates and the HTML validator passed. WebKit verified the approved text, help link, date, heading, following release and page width on the edited source at both sizes. The release page already carries today’s date in the sitemap and middleware. [Deployment receipt and live checks](/Users/danieldavis/Dev/GenCatalog-artifacts/2026-12-18/desktop-5.16.120/release-note/verification.md) record the result after merge.

## 2026-12-18 00:28 EST — Desktop 5.16.120 | desktop downloads live and site checks complete

Both installers returned HTTP 200 and their public SHA-256 digests match the release archive. The uploader verified all 12 versioned files and four feeds in both locations. Both updater paths successfully downloaded the full packages after range requests received HTTP 200. No change to delivery configuration. Ran scripts/update-version.sh 5.16.120 to update index.html (hero, structured version and footer), get.html (both downloads and label) and the remaining sitemap dates. Together with the support page, the three changed indexable pages have December 18 sitemap and Last-Modified dates. The download handoff remains noindex. Reread release-notes.html and support.html for customer actions, confirmation and Undo.

The version check passed, including checkout links, click tests and both live installers. Crawl freshness passed for all 27 pages, the HTML validator passed, and isolated WebKit verified both desktop download paths, iPhone routing, the release note, the help link and support search at 1280 and 390 pixels. No Chrome session or live purchase was used. Publish via the normal main deployment and verify the cache purge, production pages, headers and links. The [5.16.120 release record](/Users/danieldavis/Dev/GenCatalog-artifacts/2026-12-18/Release-5.16.120.md) holds the exact deployment and final live results after merge.

## 2026-12-18 00:06 EST — Desktop 5.16.120 | website verification in progress

Draft checks passed offline in WebKit at 1280 and 390 pixels, including the link to /support#local-import and the “Keep originals” search result. The first check expected a mixed-case date. The site's existing CSS converts dates to uppercase, confirmed by the passing corrected check and screenshots. No site change was needed for this test. See [draft results](/Users/danieldavis/Dev/GenCatalog-artifacts/2026-12-18/desktop-5.16.120/site-draft-fixed.log). Both download links remain on 5.16.119 while the desktop installers are being verified.

## 2026-12-18 00:01 EST — Desktop 5.16.120 | draft instructions

Drafted release-notes.html and the Local Media Import section of support.html. Keep originals is selected on each batch. Explained explicit review and confirmation, eligible size and paths, changed files, watched folders, syncing and safe Undo. The HTML validator passed. The December 18 support sitemap date and the three Last-Modified entries are staged locally for the release. The updater script will set the homepage and release-notes sitemap dates after both verified installers are downloadable. No website publication yet.

## 2026-12-17 23:56 EST — Desktop 5.16.120 | release preparation

Preparing the approved Mac and Windows release pages from site revision 903f608. The current 5.16.119 download archive and all four feed objects match. The desktop feature is merged in 2ndActLabs/GrokCatalog#306. No website publication until both new installers, integrity checks and update feeds pass. The desktop release branch is temporarily gated by concurrent iOS work. No changes to that checkout.

Plan to update the local import and Undo instructions in support.html, add a customer-facing release note in release-notes.html, and use scripts/update-version.sh for index.html, get.html and sitemap.xml only after versioned downloads are live. Align the three indexable page dates with functions/_middleware.js. Verify version consistency, checkout, HTML, crawl metadata, the published pages, desktop/mobile layouts and both public links. No Chrome or user catalog interaction.

## 2026-12-17 — Chrome extension 5.152.13

Daniel submitted 5.152.13. The public Web Store listing showed this version at 03:56 UTC on December 18, still December 17 in New York. The remote shipped/extension/5.152.13 tag points at 3ce6a6a. The tested ZIP matched all 65 source files. Published guidance covers reloading Gemini Library, scrolling to load images, scanning, downloading ready items and backfilling prompts. Desktop 5.16.119 supports the full-size JPEG and PNG files. The sitemap and Last-Modified values already reflect the same local release date.

## 2026-12-17 — Desktop 5.16.119

Updated the Mac and Windows downloads, homepage, structured version, release notes, sitemap and Last-Modified dates. The Gemini note gives the required Chrome version for JPEGs. Hold the Chrome release announcement for a confirmed public listing. Both public installers returned 200. The version, checkout and HTML checks passed. Isolated Chromium confirmed both download targets, homepage versions and the release note at widths 390 and 1280.

## 2026-12-15 — Desktop 5.16.118 release notes correction

Removed the anonymous analytics section from the 5.16.118 entry. The duplicate review and watched folder guidance remain unchanged.

## 2026-12-15 — Desktop 5.16.118

Updated Mac and Windows links, the homepage version, release notes, sitemap and Last-Modified dates. The support guide distinguishes 5.16.118 from earlier versions for watched originals, Vault copies, Trash and duplicate review. The Chrome release notes stay at 5.152.11 until the next store publication is confirmed.

Version check verified both installers over HTTPS. Crawl and HTML checks passed. Local Chromium checked release notes, support search and section links at 390 and 1280 pixels.

## 2026-12-15 — Desktop and companion support guide

Updated support.html for desktop 5.16.117 and the iPhone and iPad 1.0 listing. Grouped navigation by task, kept existing fragments and ranked support search by topic and terms. Corrected Mac, trial, pairing, Trash and maintenance guidance. Added watched folders, recipe and library workflows, backups, mobile sync, sharing, storage and App Lock. Watched-original removal and duplicate cleanup remain separate desktop issues. Updated both llms references and the support date in sitemap.xml and functions/_middleware.js.

Checked release source, package and listing. Simulated file operations and duplicate and trial checks used no customer data. Local Chromium and WebKit checks covered eight layouts from 320 to 1360 px, 19 search queries, keyboard and pointer navigation, old fragments, mobile cold open and reload. The direct jump fixes an intermittent WebKit reload position with long smooth scrolling. Site crawl, HTML middleware, subscription, checkout, version and download checks passed.

## 2026-12-10 — Desktop 5.16.117

Updated desktop downloads and release notes for the Catalog overview filter fix. Refreshed homepage and release notes dates.

## 2026-12-08 — Chrome extension 5.152.11

Added the approved Grok chat prompt and button placement notes to release-notes.html and refreshed its sitemap.xml and functions/_middleware.js dates. The Chrome Web Store lists 5.152.11. Desktop downloads are unchanged.

## 2026-12-04 — Homepage recipe wording

Simplified “a clean PNG” to “a PNG” in Share the recipe. Version, checkout, subscription, HTML and crawl checks passed.

## 2026-12-04 — Clarify who handles billing

Stripe identifies itself as Merchant of Record for Managed Payments at https://stripe.com/privacy. Updated privacy, terms, refunds, FAQ and homepage structured data to distinguish Stripe from the Link receipt customers receive. Linked both providers’ privacy policies and explained existing Lemon Squeezy billing. Strengthened the subscription copy check to catch the previous misidentification.

## 2026-12-04 — Clarify the checkout change in the 5.16.116 release notes

Named Stripe and Lemon Squeezy, reassured existing buyers that their licenses still work, and kept activation instructions for new subscribers. The sitemap and middleware already use today’s publication date.

## 2026-12-04 — Release desktop 5.16.116 and Stripe checkout for new annual sales

Updated the download and version references, release notes, checkout destinations, billing help, policies, sitemap dates and HTTP validator tests. Existing subscriptions continue with their current provider. Windows remains unsigned.

The private live purchase produced a receipt and a license email confirmed by the buyer. The packaged Mac licensing service accepted the matching key and revalidated after process restart with OS storage. The full refund succeeded and the test subscription was canceled. Stripe delivered the original and replayed paid invoice with HTTP 204. Replay after refund left one revoked key and zero seats. The desktop denied acquisition on revalidation. No existing customers were transferred.

## 2026-12-03 — Prepare new annual purchases through Stripe

Private checkout changes cover the purchase button, structured offers, billing help, privacy, terms, refunds and crawl metadata. Existing buyers can find their current billing provider and request their original key before buying again. The draft check pins the intended production destination, rejects sandbox and retired checkout links and checks billing help. Full draft, middleware, crawl freshness and checkout click checks passed locally. Hold publication for the production purchase and desktop activation test. Refresh release dates and public version surfaces at publication.

## 2026-12-02 — Rehearse a Stripe Payment Link click

The existing site click handler emitted no checkout event for a Stripe Payment Link. The new branch in analytics.js recognizes the HTTPS buy.stripe.com origin, leaves the purchase URL intact, and emits a single checkout_click with a fixed label and the website page without its query or fragment. It omits the destination, buyer data, referrer and campaign values. The published Subscribe button still points to Lemon. The release check and checkout PR workflow both run scripts/test-checkout-click.mjs against the site script. Coverage includes nested click targets, synthetic email and reference parameters, a download-like fragment, unrelated domains, and existing Lemon attribution and download clicks. The release, crawl and HTML middleware checks passed. This checks the site's explicit event with a local gtag stub. Before cutover, inspect the GA4 property's enhanced-measurement outbound clicks and verify actual tag traffic on an isolated preview. If site PR #83 lands, reconcile its replacement analytics implementation and rerun these checks.

## 2026-12-02 — Check the website checkout before release

At site main `3b8918e1`, the version and download check passed in an unpublished copy after the homepage Subscribe button was changed to a Stripe sandbox link. The existing subscription draft checker looked for the annual URL anywhere in the homepage, including structured data.

`scripts/check-subscription-draft.mjs --checkout-only` checks the actual Subscribe anchor, the subscription link in llms.txt and the priced annual offers on all eleven offer pages. It looks for Stripe test Payment Links, test Checkout Session URLs and the known Lemon staging checkout in the public HTML, both LLM text files, top-level JavaScript and Pages redirects. `scripts/update-version.sh --check` runs it before release artifact checks. The pull-request workflow runs the same checkout check with read-only repository permissions.

Eighteen isolated wrong-destination cases failed as expected, including the button alone and each structured offer separately. The unmodified site passed checkout, crawl freshness, HTML middleware and release checks. Both 5.16.115 installer URLs returned 200. The broader historical subscription draft check still reports the pre-existing mobile footer wording discrepancy. No customer-facing files, purchase settings or destinations changed.

## 2026-11-24 — App Store launch website update

Daniel approved the ten-file scope, checks, and publication. Prepared from current origin/main in /private/tmp/gencatalog-site-app-store-20261124; the unrelated dirty canonical website checkout is untouched. Files: index.html (launch banner), mobile.html (release copy, metadata and direct App Store actions), get.html (iPhone/iPad App Store handoff including desktop-mode iPad detection), support.html (installation/update/support instructions), release-notes.html (November 24 launch), llms.txt and llms-full.txt (current distribution and prerequisites), sitemap.xml and functions/_middleware.js (matching freshness), and this log. Historical beta release entries remain historical. No desktop or extension version changes.

The public Apple listing returned HTTP 200 and confirms a free iPhone/iPad companion, iOS/iPadOS 18 minimum, and sample-library exploration. Interface Craft's expectation-setting and truthful-state principles guide direct App Store links with the desktop-library prerequisite beside them, and coherent iOS download-page instructions. Preserve the existing page design and keyboard-accessible device tabs. No new design dependencies or assets.

Page freshness uses November 25 UTC, the actual verification/deployment day, while the customer launch date is November 24 in Daniel's America/New_York timezone. Use UTC commit dates so the required crawl check agrees after commit. Required verification: site crawl and middleware validators, version/download guard, scoped diff and sitemap review, browser layout/link/keyboard checks including iPad desktop mode and non-target desktop/Android flows, then matching Pages deployment/cache workflow and canonical live readback. Validation passed: crawl freshness (27 pages), HTML middleware validators, version/artifact guard (all desktop surfaces 5.16.112; both installers HTTP 200), diff whitespace and XML parsing. Browser checks passed in Chromium at 320/390/820/1440px for mobile layout, image loading, keyboard device tabs, visible focus, and App Store navigation; homepage banners at desktop/mobile sizes; download behavior for iPhone, desktop-mode iPad, Mac, Windows, and Android; no-JavaScript mobile links; and WebKit iPhone layouts/links. Screenshots reviewed for mobile overview and download handoff. External analytics and installer requests were stubbed in local browser checks; this is browser emulation, not a physical-device test. Receipts and screenshots: /private/tmp/gencatalog-app-store-verification. The first browser assertion counted intentionally unloaded lazy images; corrected the harness and reran successfully. This site repository has no repo-hygiene-audit.sh; task scope/status checks show only the ten approved files. Production deployment and canonical live readback follow merge.

## 2026-11-23 — Native iPhone/iPad privacy coverage

Daniel approved this four-file privacy update and public deployment as part of App Store submission. Describe build 20 direct desktop connections, local storage and Keychain, pairing permissions, system biometrics, optional Tailscale and user-directed sharing. Scope existing analytics disclosures to desktop/extension or website. Only privacy.html, privacy freshness in sitemap.xml/functions/_middleware.js and this log change. Preserve unrelated canonical checkout work; this clean publication clone starts from current origin/main.

Validation passed: crawl freshness (27 pages), HTML middleware validators, version/artifact guard (both 5.16.112 installers HTTP 200), sitemap XML, scoped whitespace/diff review. The first network-sandbox artifact probe returned 000; the network-enabled rerun passed. Verify rendered policy and matching production deployment/cache workflow with canonical mobile-policy readback after merge. App Store submission and expedited-review request are separate outcomes.

## 2026-11-15 — Desktop 5.16.111 paired release preparation

Authorized by Daniel's desktop shipment request. Scope: release notes, guarded index/get version surfaces, and this log. November15 freshness dates remain current. Copy describes compact overview counts/activity, selected Favorites, and desktop support for the matching mobile update still in testing. Version helper waits for public artifacts. Required checks: version/artifact guard, crawl freshness, HTML validators, sitemap, Pages/cache workflow and canonical readback. Primary dirty checkout untouched.

Both public installers return200; guarded version update/check, crawl freshness27pages, HTML middleware and sitemap/whitespace checks passed. Deployment and canonical readback remain after merge.

## 2026-11-15 — Desktop 5.16.110 overview restoration release

Daniel approved the restored collapsible overview and authorized desktop packaging/publication. Paired site scope: release-notes.html, guarded index.html/get.html version updates after public installers are available, and this log. Existing November 15 sitemap/middleware freshness dates are still correct. Preserve the primary checkout's unrelated work; reuse this clean publication clone. Required checks: installer availability, guarded version consistency, crawl freshness, HTML middleware, sitemap XML, production Pages/cache workflow and canonical page readback.

Both public installers return HTTP 200. Guarded version update and consistency/download check, crawl freshness (27 pages), HTML middleware tests, sitemap XML and diff checks passed. Production deployment and canonical readback follow merge.

## 2026-11-15 — Desktop 5.16.109 sidebar tag contrast correction

Corrective release after Daniel reported black unselected tag labels in 5.16.108. Customer copy describes readable tag names; change only release-notes.html, version/download surfaces in index.html/get.html through the guarded helper, and this log. Existing November 15 sitemap/middleware dates remain correct. Verify public installers before version bump, then version consistency, crawl freshness, HTML middleware, sitemap XML, matching production deployment/cache refresh and canonical readback. No other sidebar behavior, mobile or extension release.

Both public installers return HTTP 200. Guarded version update, all version surfaces/download checks, crawl freshness (27 pages), HTML middleware tests, sitemap XML and diff checks passed. Matching production deployment and canonical readback remain post-merge checks.

## 2026-11-15 — Desktop 5.16.108 compact sidebar release

Daniel approved the compact sidebar and requested shipment with customization deferred. Update only index.html/get.html desktop version/download surfaces, release-notes.html with the customer-facing sidebar benefits, sitemap.xml and functions/_middleware.js freshness dates, and this log. Preserve the unrelated dirty primary checkout; this clean release clone comes from current main.

Desktop packages passed final platform/startup/installer checks, exact Mac zoom and keyboard review, and read-only real-catalog filter/sort parity. Site version bump must follow public desktop artifact availability. Required site validation: version/artifact guard, crawl freshness, HTML middleware validators, sitemap XML and diff checks; then matching production Pages/cache-refresh deployment and canonical homepage/get/release-note readback. No customization or Dzine extension release is included.

Prepared site validation passed: all five version surfaces at 5.16.108; both public installers return 200; crawl freshness checks passed for all 27 sitemap/indexable pages; HTML middleware, sitemap XML and whitespace checks passed. Production deployment and public page readback remain the final publication steps.

## 2026-11-08 — Match crawl metadata to merged release date

The production freshness check uses the merged page commit date (November8), while the pre-merge dirty-file check used current UTC (November9). Align only homepage/release-note sitemap and middleware dates with the actual merged page commit. No customer copy/version changes. Re-run normal validators and production deployment/cache refresh; first run42556632653 failed before cache purge and is not counted as successful.

## 2026-11-08 — Desktop5.16.106 publication

Daniel approved the release copy with a smoother final sentence, and authorized desktop publication. Release notes describe lower desktop memory usage for extension uploads, serialized incoming uploads and support for future phone/tablet sync improvements. Matching mobile update remains upcoming; no claim of crash resolution or extension5.149 availability. Existing5.148 Web Store review untouched.

Only index.html/get.html version surfaces, release-notes.html, sitemap.xml freshness, functions/_middleware.js Last-Modified entries and this log change. Use version helper after exact desktop artifacts are public; validate crawl freshness, HTML validators, artifact/version guard and live production copy via the normal main-branch Pages/cache-refresh workflow. Download artifacts/feed hashes independently verified by desktop publication workflow.

## 2026-11-01 — Explain desktop 5.16.105 in customer language

Rewrote only the 5.16.105 release entry after Daniel flagged “native” and
“companion” as unexplained jargon. The entry now explains what the iPhone/iPad
app does, how keeping library filenames helps when sharing originals or saving
to Files, which versions are required on each device, and why the desktop-only
workflow is unchanged. The October 30 phone/tablet distribution limitation is
explicitly historical; this correction makes no claim about current TestFlight
availability. Product scope was checked against the released desktop filename
field, the original-file share exporter, and the recorded build-14 release proof.

Changed release-notes.html, its sitemap date, its Last-Modified map entry, and
this log. Existing layout and all other release entries are preserved. The dirty
primary site checkout is untouched; work uses a clean clone of current main.
Crawl freshness, HTML middleware validation, sitemap XML, version consistency
and both public installer URLs passed. Whitespace and production readback are
checked before closeout. Codex owns publication and verification through the
existing main-branch deployment/cache-refresh flow.

## 2026-10-30 — Correct extension-dependent release wording

The 5.16.103 desktop notes now describe only the available cross-platform badges
and logo filter reset. Removed the same-quality Grok re-save reference-repair claim:
that workflow requires extension 5.146, uploaded as a publisher draft but not yet
submitted/published. Desktop 5.16.103 and its updater feeds are published; the
fresh-save fix remains separate PR257. No product code or version changes.

Changed only release-notes.html and this log. Current same-day sitemap/middleware
dates remain accurate. Version/artifact guard, crawl freshness, HTML validator and
diff checks passed. Next: merge, verify matching production deployment and canonical
release-notes readback, then close this isolated worktree. Codex owns verification.

## 2026-10-30 — Desktop 5.16.103 release surfaces

Updated index.html and get.html to desktop 5.16.103 only after both final installers
were public and byte-verified. release-notes.html describes cross-platform grid
resolution badges, the logo filter reset, and missing-only Grok re-save reference
repair. It does not announce extension 5.146 as available: the ZIP is uploaded to
the publisher draft; review submission/publication are separate states. The fresh-save
reference-loss fix is separate and is not claimed as released.

All 16 desktop artifact/feed URLs passed final readback, including final stapled
Mac DMG/ZIP and Windows installer. Evidence: /Users/danieldavis/Dev/builds/release-5-16-103.
Version/artifact guard, crawl freshness (27 pages), HTML validator, diff checks and
isolated 390px/1440px release-note layout passed. Existing same-day sitemap and
Last-Modified dates already match; no unrelated dates or content changed.
This isolated linked worktree preserves the primary checkout's unrelated edits.
Next: merge, verify the matching Pages deployment and canonical homepage/get/
release-notes, and close this release worktree. Codex owns deployment verification.

## 2026-10-15 — Approved extension release notes

Daniel confirmed extension 5.143 is live and approved publishing the reviewed
5.143 entry and September–October retrospective. Added the exact approved copy
to release-notes.html using existing page styles and updated only that page's
sitemap lastmod and matching Last-Modified response date. Retrospective describes cumulative versions 5.133–5.142 without
invented per-version publication dates. No desktop version change. Source prepared
from fresh origin/main in a temporary clone because the dirty primary checkout's
pack file failed during linked-worktree creation; primary edits are preserved.
Checks pass: HTML middleware validator, crawl freshness (26 indexable pages),
version/artifact check (both desktop downloads HTTP 200), sitemap XML and diff
whitespace. Isolated Chromium at 390px and 1440px confirms both entries and no
horizontal overflow. Mobile inspection caught unstyled list markers; use existing
paragraph styling for the approved wording. Cloudflare OAuth identity verified.
Publication uses the existing main-branch Pages deployment and cache-purge flow;
canonical verification follows the push.

## 2026-10-07 — Grok 5.140 availability and customer closeout

Live Chrome Web Store HTML independently shows version 5.140, updated October 5; the search-rendered cached page still showed 5.139, so it was not used as current evidence. Updated only the support availability sentence and its sitemap/Last-Modified dates. Existing origin-unknown limitation remains intact.

Steve confirmed installed 5.140 and said the problem seems solved in Gmail message 1a11467bb830a685 (October 7 03:28 UTC). Reply 1a1147437ef2060e was independently SENT verified; acknowledged recurrence concerns, explained regression coverage without promising no future breakage, and discouraged unnecessary catalog deletion/rebuild. This is customer-reported acceptance, not an independent full live Agent scan. No new extension artifact: verified 5.140 ZIP remains /Users/danieldavis/Dev/builds/GenCatalog-Extension-v5.140.zip, SHA256 c5897ea38fc3cf13e3e94df5da14bb477dc16734d06646acb96cfb1f7da4a0e7. Extension PR242 and included PR241 already merged; unrelated ChatGPT badge work is separate.

Validation: crawl freshness, HTML validator, version-surface/artifact check and diff whitespace check passed. Deployment and canonical support readback remain required before monitor closure. This authorized support closeout preserves the dirty primary checkout and all unrelated work.

# GenCatalog Site Development Log

## 2026-10-05 — Grok source and account-check support guidance

Authorized support update: explain the three current source labels by use case, ordinary project chats, regular scans versus account checks, existing-item preservation, recovery limits, and sequential account checks. 5.140 is described as submitted with publication unconfirmed; no live Agent or customer acceptance claim. Labels and behavior checked against extension/popup.js and shared/grok-source-scope.js on GenCatalog main. Reused existing support list and note styles; no layout or dependency changes.

Changed support.html, its sitemap lastmod, and this DEVLOG. Based on current origin/main in an isolated checkout because the primary site checkout contains unrelated changes, including support.html; the older support-grok-settings checkout did not return a status and was left untouched. Validation PASS: crawl freshness (26 pages), HTML cache-validator regression, version alignment and live Mac/Windows download URLs, diff whitespace, and Chromium at 1440px and 390px with no horizontal overflow and both new anchors present. Mobile screenshot reviewed. Publication will follow the normal main-branch Pages deployment; confirm the canonical support URL after merge.


## 2026-10-05 — Weekly Search Console CTR tune

### Evidence
- Google Search Console access succeeded through the GTechAgronomy profile for
  `sc-domain:gencatalog.app`. The latest 3-month Search results window covered
  July 4-October 3, 2026 and showed 1.21K clicks, 80.7K impressions, 1.5% CTR,
  and average position 6.9.
- `/blog-manage-grok-favorites` had 27 clicks, 7.62K impressions, 0.4% CTR, and
  average position 7.6. Page-filtered queries were concentrated around Grok
  favorites, Grok Imagine favorites, access/location, and disappeared-favorites
  wording rather than the older "xAI" title phrasing.

### Changes
- Reworded `/blog-manage-grok-favorites` title, description, social metadata,
  Article JSON-LD, H1, and intro answer toward finding, saving, and clearing
  Grok Imagine favorites safely.
- Aligned internal anchor text from guide/support/related-link surfaces and
  updated sitemap plus middleware `Last-Modified` dates for each touched
  indexable page.

### Validation
- Passed `xmllint --noout sitemap.xml`, `node scripts/test-html-validator.mjs`,
  `node scripts/check-crawl-freshness.mjs`, `scripts/update-version.sh --check`,
  targeted JSON-LD parsing for the touched pages, internal link/asset target
  checks, and `git diff --check`.

### Status
- Ready to commit and push from clean worktree
  `/tmp/gencatalog-site-seo-20261005.mtneZx`; the original checkout remains
  untouched.

---

## 2026-09-22 — Desktop 5.16.95 release surfaces

Updated index.html and get.html using scripts/update-version.sh after both final
installers returned HTTP 200. Added concise customer-facing App polish notes in
release-notes.html; updated sitemap.xml and matching middleware dates for the
homepage and release notes. Daniel additionally approved correcting the existing
/grok header date to September 14 to match its existing sitemap date and unblock
the crawl-freshness check. Updated the two matching Last-Modified test expectations; no /grok content changed.

Desktop 5.16.95 artifacts and updater feeds are published at both download root
and updates/. All 16 public objects passed byte/size comparisons with the tested
local files; release evidence is /Users/danieldavis/Dev/builds/release-5-16-95/.
Mac universal signing/notarization/staples and packaged parity passed. Windows
NSIS installation and real app/server upload checks passed under Wine; physical
Windows 11 acceptance remains pending. Extension 5.137 is prepared separately,
not submitted/published, and is not described as a public extension release here.

Validation: version guard, crawl freshness, HTML validator and diff checks pass.
The original site checkout's unrelated changes are preserved; this release uses
its clean linked worktree. Next: merge this site PR, verify the matching Pages
production deployment and canonical homepage/get/release-notes, then remove the
clean release worktree. Codex owns this publication verification.

---

## 2026-08-03 — Rebuild the Grok page around creative ownership

### Customer-facing change

- Rebuilt the canonical `/grok` page as an editorial guide for serious Grok
  Imagine creators, centered on creative ownership, the emotional peaks and
  valleys of the platform, and the future value of preserved prompts and
  references.
- Added a source-aware preservation table that distinguishes information
  captured from Grok from tags, notes, ratings, collections, and recipes
  created locally in GenCatalog. Availability limits are stated beside every
  platform-derived field.
- Organized the complete Grok feature inventory around preservation,
  organization, search, reuse, multiple accounts, upgrades, and privacy rather
  than presenting a chronological feature dump.
- Kept recent moderation changes to one evergreen reminder that platform
  boundaries change. The page does not claim that canceling a subscription
  deletes work or that GenCatalog can recover media Grok no longer exposes.
- Clarified throughout the page that 1080p Grok video upgrades require a Grok
  Heavy subscription; 720p remains the standard Grok upgrade path.

### Current product evidence

- Captured the current shipping app against a public-safe Grok grid on August
  3, 2026. The new visuals show a 34,799-item catalog, six-account refinement,
  current detail and creative-lineage controls, local reference state, the
  in-app 1080p upgrade selector for Grok Heavy subscribers, current Recipe
  View, and the account-scoped reference browser.
- Replaced private reference previews with clearly illustrative, public-safe
  placeholder imagery while preserving the current reference-browser UI,
  filters, counts, copy states, and repair guidance.
- Added an illustrative moonlit-tree source preview to the current Recipe View
  capture so both source and result stages are visible. The page labels the
  substituted source and reference imagery as illustrative.
- Retained the existing Grok-side Save / Save + Favorite image because it
  documents the browser capture interaction; all desktop-app proof was
  replaced with current captures.

### Files

- `grok.html`
- `sitemap.xml`
- `functions/_middleware.js`
- `scripts/test-html-validator.mjs`
- `uploads_v2/GrokAccounts-20260803.webp`
- `uploads_v2/GrokDetailLineage-20260803.webp`
- `uploads_v2/GrokLibrary-20260803.webp`
- `uploads_v2/GrokRecipeView-20260803.webp`
- `uploads_v2/GrokReferenceBrowser-20260803.webp`
- `uploads_v2/GrokSearchSidebar-20260803.webp`
- `uploads_v2/GrokVideoUpgrade-20260803.webp`
- `DEVLOG.md`

### Validation

- `scripts/update-version.sh --check` — passed at desktop `5.16.88`; both
  public installers returned HTTP 200.
- `xmllint --noout sitemap.xml` — passed.
- `node scripts/check-crawl-freshness.mjs` and
  `node scripts/test-html-validator.mjs` — passed with the `/grok` sitemap,
  Last-Modified header, and conditional-request fixture aligned to August 3.
- Parsed all three JSON-LD blocks and verified all local image references.
- Verified 33 internal, asset, in-page, and external link targets and confirmed
  there are no duplicate IDs.
- Rendered the page at 1440px and 390px. Both layouts have zero horizontal
  overflow; all nine images load at their declared intrinsic dimensions.
- `git diff --check` — passed.

### Lesson

Marketing captures for a fast-moving desktop product must come from the
current shipping interface, not merely from the newest image already present
in the website repository. Existing screenshots can remain only when they
still prove a separate, unchanged interaction.

---

## 2026-08-03 — Document account-matched Grok reference repair

### Customer-facing change

- Added a guided support workflow for storing exact local copies of older Grok
  reference images, including the requirement to use the matching Grok account
  in Chrome and repeat the repair for each historical account.
- Explained the stored, unavailable, and retryable result states without
  implying that a derived generation or video frame replaces the original.
- Documented the References browser's service, account, copy-state, date, and
  sorting controls, plus the complete desktop Go menu destination list.
- Preserved unrelated support, homepage, pricing, download, and release copy.

### Files

- `support.html`
- `sitemap.xml`
- `functions/_middleware.js`
- `DEVLOG.md`

### Validation

- Run HTML, crawl-freshness, version-surface, JavaScript, XML, and whitespace
  checks before publication.
- Verify the canonical `/support` page at desktop and mobile widths, including
  the exact-account guidance, result meanings, reference filters, and Go menu
  destinations.

---

## 2026-08-01 — Publish GenCatalog desktop 5.16.87

### Customer-facing change

- Advanced the homepage and download experience from desktop `5.16.86` to
  `5.16.87` after the owner accepted the packaged Mac build and both public
  installers and updater feeds were verified live.
- Added feature-forward release notes for improved large-library organization,
  visible slideshow preparation and current-item actions, and reliable
  Rediscover actions and tag synchronization.
- Kept Extension `5.129` out of the public release heading because its verified
  ZIP remains a manual Chrome Web Store handoff rather than a published store
  version.
- Corrected the pre-existing `/support` freshness date mismatch left by its
  July 30 content update so the required site-wide freshness gate can pass;
  support-page content is unchanged.
- Preserved all unrelated homepage, pricing, product, support, and historical
  release-note copy.

### Files

- `index.html`
- `get.html`
- `release-notes.html`
- `sitemap.xml`
- `functions/_middleware.js`
- `DEVLOG.md`

### Validation

- Run the version/artifact, crawl-freshness, HTML, JavaScript, XML, release-note
  structure, and repository-whitespace checks before publication.
- Verify the merged deployment on the canonical homepage, `/get`,
  `/release-notes`, and `sitemap.xml`, including version text, download targets,
  customer copy, and response freshness headers.

---

## 2026-07-28 — Aligned pricing-page freshness metadata

### What Changed
- Updated sitemap and response freshness dates for the homepage and the
  pricing surfaces changed by the applicable-tax disclosure.
- Preserved every unrelated route's existing freshness date.

### Verification
- Ran the crawl-freshness, HTML validation, version-consistency,
  subscription-copy, and repository whitespace checks.

### Lesson
Customer-facing pricing changes must update both sitemap and response freshness
metadata so production cache refreshes and crawler signals stay synchronized.

---

## 2026-07-28 — Moved the homepage tax note beside the price

### What Changed
- Moved “Plus applicable taxes” out of the cancellation and ownership line
  and directly beneath “per year • billed annually” in the homepage price
  block.
- Restored the original cancellation copy exactly.
- Added a dedicated muted 10px treatment so the disclosure reads as price
  context without competing with the $99 annual price.

### Verification
- Rendered the homepage price block locally and compared the computed price,
  billing-detail, tax-note, and cancellation-copy styles.
- Ran the subscription-copy checker and repository whitespace validation.

### Lesson
Tax context belongs with the price and billing cadence. Cancellation and
lasting-library copy should remain a separate customer promise.

---

## 2026-07-28 — Clarified tax-exclusive annual pricing

### What Changed
- Added concise “plus applicable taxes” language anywhere the public site
  presents the $99 annual price, including the homepage, download handoff,
  FAQ, focused landing pages, supporting article, structured answers, and
  crawler-facing summaries.
- Reused each surface’s existing small-print or supporting-copy treatment so
  the disclosure is clear without changing the pricing hierarchy or design.
- Left the Terms unchanged because they already state that applicable taxes
  may be added at checkout.

### Verification
- Audited every customer-facing `$99`, `99/year`, and `99 per year`
  occurrence in the current site source.
- Ran the subscription-copy checker and repository whitespace validation.

### Lesson
When checkout prices are tax-exclusive, the base annual price should remain
prominent while applicable-tax language appears consistently at every public
pricing decision point, including structured and crawler-facing copy.

---
## 2026-07-26 — Publish GenCatalog desktop 5.16.86

### Customer-facing change

- Advanced the homepage and download experience from desktop `5.16.85` to
  `5.16.86` after both public installers and updater feeds were verified live.
- Added one concise App Polish note explaining that some Windows customers can
  again activate a valid existing license.
- Preserved Extension `5.126`, the existing homepage and product copy, and
  every earlier release-note entry.
- Corrected the sitemap and HTML `Last-Modified` dates to the source commit date
  so the post-merge crawl-freshness check matches a clean GitHub checkout.

### Files

- `index.html`
- `get.html`
- `release-notes.html`
- `sitemap.xml`
- `functions/_middleware.js`
- `DEVLOG.md`

### Validation

- Run `bash scripts/update-version.sh --check`, crawl-freshness, HTML
  middleware, JavaScript syntax, sitemap XML, and `git diff --check` before
  publication.
- Verify the merged production deployment with cache-busted requests for the
  homepage, `/get`, `/release-notes`, and `sitemap.xml`.

---
## 2026-07-26 — Align 5.16.85 crawler dates with the committed release

### Scope

- Keep the `5.16.85` public content unchanged.
- Align homepage and release-note sitemap and response dates with the actual
  July 26 Git commit date used by the clean main-branch crawler check.

### Files

- `sitemap.xml`
- `functions/_middleware.js`
- `DEVLOG.md`

### Validation

- Run the same crawl-freshness, HTML middleware, version, JavaScript, sitemap,
  and diff checks used by the main-branch deployment workflow.

---
## 2026-07-26 — Publish GenCatalog desktop 5.16.85

### Customer-facing change

- Advanced the homepage and download experience from desktop `5.16.84` to
  `5.16.85` after both public installers returned HTTP `200`.
- Added one concise App Polish note explaining that returning Windows customers
  can regain access reliably after reinstalling or moving to a new device.
- Preserved Extension `5.126`, the existing homepage and product copy, and
  every earlier release-note entry.

### Files

- `index.html`
- `get.html`
- `release-notes.html`
- `sitemap.xml`
- `functions/_middleware.js`
- `DEVLOG.md`

### Validation

- Run `bash scripts/update-version.sh --check`, crawl-freshness, HTML
  middleware, JavaScript syntax, sitemap XML, and `git diff --check` before
  publication.
- Verify the merged production deployment with cache-busted requests for the
  homepage, `/get`, `/release-notes`, and `sitemap.xml`.

---
## 2026-07-26 — Keep the Resin FAL addition out of public notes

### Scope

- Removed the FAL section from the public `5.16.84 + Extension 5.126` release
  note.
- Kept the customer-facing App Polish note and every earlier release entry
  unchanged.
- FAL source classification remains a silent Resin addition.

### Files

- `release-notes.html`
- `DEVLOG.md`

### Validation

- `bash scripts/update-version.sh --check`, crawl-freshness, HTML middleware,
  JavaScript syntax, sitemap XML, and `git diff --check` all passed.
- Release-note assertions prove exactly one Latest marker and one
  `5.16.84 + Extension 5.126` heading, preserve the App Polish and `5.16.83`
  content, and find no public FAL heading or copy.
- Removal PR `#54` passed its Cloudflare Pages check and merged as `094142d4`.
  Main-branch crawl-freshness and cache-purge run `30206335031` passed against
  that exact merge commit.
- A cache-busted production request confirmed the live release note retains the
  `5.16.84 + Extension 5.126` heading, App Polish copy, one Latest marker, and
  the full `5.16.83` entry while exposing no FAL heading or copy.

---
## 2026-07-26 — Publish GenCatalog 5.16.84 and extension 5.126

### Customer-facing change

- Advanced the homepage and download experience from desktop `5.16.83` to
  `5.16.84` after both public installers returned HTTP `200`.
- Added one App Polish note covering reliable Favorite behavior during live
  imports, clear active Compare state, and stronger Higgsfield output/project
  context.
- Kept the new FAL source classification intentionally out of public notes as a
  silent addition for Resin.
- Preserved the existing homepage, product claims, pricing, support content,
  and every earlier release-note entry.

### Files

- `index.html`
- `get.html`
- `release-notes.html`
- `DEVLOG.md`

The homepage and release-notes sitemap dates and response-freshness dates were
already July 26, so the version update correctly produced no `sitemap.xml` or
`functions/_middleware.js` diff.

### Validation

- `bash scripts/update-version.sh --check` — passed with every public version
  surface at `5.16.84` and both installers returning HTTP `200`.
- `node scripts/check-crawl-freshness.mjs` — passed across 26 sitemap URLs and
  26 indexable canonical HTML files.
- `node scripts/test-html-validator.mjs`, `node --check
  functions/_middleware.js`, `xmllint --noout sitemap.xml`, and
  `git diff --check` — passed.
- Release-note assertions prove exactly one Latest marker and one
  `5.16.84 + Extension 5.126` heading, preserve the full `5.16.83` entry, and
  include the approved App Polish customer copy.
- Release PR `#52` passed its Cloudflare Pages check and merged as `4a718296`.
  Main-branch crawl-freshness and cache-purge run `30206176483` passed against
  that exact merge commit.
- Cache-busted production requests returned HTTP `200` for the homepage,
  `/get`, `/release-notes`, and `sitemap.xml`. Structured data, hero, footer,
  and both download variables report `5.16.84`; release notes have one Latest
  marker, the new `5.16.84 + Extension 5.126` entry, and the complete
  `5.16.83` entry.
- Changed homepage and release-note HTML return July 26 `Last-Modified`,
  `Cache-Control: public, max-age=0, must-revalidate`, and
  `CF-Cache-Status: DYNAMIC`.

---
## 2026-07-26 — Publish GenCatalog 5.16.83

### Customer-facing change

- Advanced the homepage and download experience from desktop `5.16.82` to
  `5.16.83` after both public installers returned HTTP `200`.
- Added one customer-facing App Polish note: returning customers can reactivate
  smoothly after reinstalling or resetting a device.
- Preserved the existing homepage, product claims, extension version, pricing,
  support content, and all earlier release notes.

### Files

- `index.html`
- `get.html`
- `release-notes.html`
- `sitemap.xml`
- `functions/_middleware.js`
- `DEVLOG.md`

### Validation

- `bash scripts/update-version.sh --check` — passed with every public version
  surface at `5.16.83` and both installers returning HTTP `200`.
- `node scripts/check-crawl-freshness.mjs` — passed across 26 sitemap URLs and
  26 indexable canonical HTML files.
- `node scripts/test-html-validator.mjs`, `node --check
  functions/_middleware.js`, `xmllint --noout sitemap.xml`, and
  `git diff --check` — passed.
- Release PR `#50` passed its Cloudflare Pages check and merged as `0fd984fe`.
  The matching main-branch crawl-verification and cache-purge workflow passed.
- Cache-busted production requests returned HTTP `200` for the homepage,
  `/get`, `/release-notes`, and `sitemap.xml`. Structured data, hero, footer,
  and both download variables report `5.16.83`; release notes contain exactly
  one Latest marker, the new App Polish note, and the complete `5.16.82` entry.
  The changed HTML routes return July 26 `Last-Modified` values and remain
  dynamically served at the Cloudflare edge.

---
## 2026-07-23 — Publish GenCatalog 5.16.82

### Customer-facing change

- Advanced the homepage and download experience from desktop `5.16.81` to
  `5.16.82` after both public installers returned HTTP `200`.
- Added one customer-facing App Polish note: long-running imports remain
  responsive during slow storage operations.
- Preserved the existing homepage, product claims, extension version, pricing,
  support content, and all earlier release notes.

### Files

- `index.html`
- `get.html`
- `release-notes.html`
- `DEVLOG.md`

The homepage and release-notes sitemap dates were already July 23, so the
version helper correctly produced no `sitemap.xml` diff.

### Validation

- `bash scripts/update-version.sh --check` — passed with every public version
  surface at `5.16.82` and both installers returning HTTP `200`.
- `node scripts/check-crawl-freshness.mjs` — passed across 26 sitemap URLs and
  26 indexable canonical HTML files.
- `node scripts/test-html-validator.mjs`, `xmllint --noout sitemap.xml`, and
  `git diff --check` — passed.

---
## 2026-07-23 — Publish GenCatalog 5.16.81

### Customer-facing change

- Advanced the homepage and download experience from desktop `5.16.80` to
  `5.16.81` after both public installers returned HTTP `200`.
- Added one customer-facing App Polish note: large imports stay responsive when
  external catalog storage is slow or temporarily unavailable.
- Preserved the existing homepage, product claims, extension version, pricing,
  support content, and all unrelated release notes.

### Files

- `index.html`
- `get.html`
- `release-notes.html`
- `DEVLOG.md`

The homepage and release-notes sitemap dates were already July 23, so the
version helper correctly produced no `sitemap.xml` diff.

### Validation

- `bash scripts/update-version.sh --check` — passed with every public version
  surface at `5.16.81` and both installers returning HTTP `200`.
- `node scripts/check-crawl-freshness.mjs` — passed across 26 sitemap URLs and
  26 indexable canonical HTML files.
- `node scripts/test-html-validator.mjs`, `xmllint --noout sitemap.xml`, and
  `git diff --check` — passed.
- The older optional subscription-draft audit still expects an annual checkout
  URL in `llms.txt` that current `origin/main` no longer contains. This release
  does not change `llms.txt`, pricing, or checkout behavior, and the active
  deploy workflow does not run that stale assertion.
- Release PR `#47` passed its Cloudflare Pages check and merged as `9ed7611`.
  The main-branch crawl-verification and cache-purge workflow passed against
  that exact merge commit.
- Cache-busted production requests confirmed the homepage, `/get`,
  `/release-notes`, and `sitemap.xml` at HTTP `200`. The homepage structured
  data, hero, footer, and download handoff all report `5.16.81`; release notes
  contain exactly one Latest marker and one `5.16.81` heading, while preserving
  the complete `5.16.80` entry.

---
## 2026-07-23 — Harden crawler freshness and cache invalidation

### Diagnosis

- Direct custom-domain, Pages-origin, cache-busted, and no-cache requests all
  returned current HTML with `Cache-Control: public, max-age=0,
  must-revalidate`; the custom domain reported `CF-Cache-Status: DYNAMIC` with
  no `Age`.
- The production Pages deployment matched current `main`, so the July crawler
  evidence was not reproducible at the active EWR edge or the Pages hostname.
- HTML responses had neither `ETag` nor `Last-Modified`, 22 sitemap entries
  understated their pages' actual July change dates, and legacy crawlable
  references remained in several otherwise-current pages.

### Changes

- Added content-derived weak ETags plus sitemap-backed `Last-Modified` dates
  for successful HTML responses, with correct conditional-request handling
  through Pages middleware. Browser copies must revalidate, while
  `Cloudflare-CDN-Cache-Control: no-store` keeps HTML out of Cloudflare's
  shared edge cache.
- Changed the zone-wide Browser Cache TTL from four hours to Respect Existing
  Headers so the Pages response policy is not lengthened at Cloudflare.
- Updated `sitemap.xml` dates to match the corresponding page changes and added
  a crawl-freshness guard that checks sitemap coverage, dates, robots,
  canonical/noindex boundaries, current facts, and stale markers.
- Updated `llms.txt`, added `llms-full.txt`, repaired old homepage anchors and
  Grok navigation labels, updated structured-data logo URLs, and removed the
  orphaned legacy PNG.
- Added a main-branch workflow that waits for the matching Pages production
  deployment before purging the zone cache, plus a manual purge script.

### Validation

- `node scripts/check-crawl-freshness.mjs` — passed for 26 sitemap URLs and 26
  indexable canonical HTML files.
- `node scripts/test-html-validator.mjs` — passed.
- Local Pages runtime — all seven audited HTML routes returned unique
  content-derived ETags and `304` for matching `If-None-Match`.
- `xmllint --noout sitemap.xml`, `bash scripts/update-version.sh --check`, and
  `git diff --check` — passed.

---
## 2026-07-21 — Refresh the homepage for Sources and Generation Recipes

### Scope and decisions

- Preserved the homepage headline, problem framing, structure, pacing, pricing
  model, and closing promise. The central customer outcome remains an organized,
  searchable local library; the refresh updates the parts of that story that
  had begun to undersell the product.
- Reframed prompt and metadata preservation as preserving how a result was
  made, then introduced Generation Recipes once as the product name for that
  richer record. Kept familiar prompt, model, setting, and resource language
  everywhere else rather than repeating the term throughout the page.
- Expanded the workflow from browser capture and one-time imports to Sources
  and watched folders. Public copy leads with the customer benefit—new work
  appearing automatically while originals remain in place—and avoids internal
  acquisition terminology.
- Aligned the page title, social descriptions, SoftwareApplication schema, and
  visible FAQ schema with the refreshed Sources and recipe story.
- Kept the closing positioning unchanged. “Searchable library” remains the
  clearest immediate promise; creative history is the value GenCatalog
  preserves inside that library, not a replacement category.

### Visuals

- Replaced the older detail screenshot with a current Generation Recipe view.
- Replaced the simplified Recipe Card with a full export based on a ComfyUI
  workflow: one checkpoint, three LoRAs, two generation stages, settings,
  resources, and original embedded evidence. The fixture artwork is original,
  public-safe, and contains no customer content.
- Replaced the one-time import panel with the current Sources screen showing
  connected watched folders and live status.
- Retained the existing homepage CSS after desktop and mobile review; the new
  assets fit the established layout without responsive changes.

### Files

- `index.html`
- `uploads_v2/GenerationRecipeView-20260721.webp`
- `uploads_v2/GenerationRecipeExport-20260721.webp`
- `uploads_v2/SourcesWatchedFolders-20260721.webp`
- `DEVLOG.md`

### Validation

- Parsed all three JSON-LD blocks in `index.html` — passed.
- `node scripts/check-subscription-draft.mjs` — passed across 30 customer files
  and 53 JSON-LD blocks.
- `bash scripts/update-version.sh --check` — passed with every public version
  surface at 5.16.78 and both release artifacts returning HTTP `200`.
- Desktop review at 1440px and mobile review at 390px — no horizontal overflow;
  all new images load at their declared aspect ratios.
- `git diff --check` — passed.

### Lesson

The product has not outgrown its central story. It has outgrown several
descriptions inside that story: “prompts and metadata” no longer conveys the
workflow knowledge GenCatalog can preserve, and “local import” no longer
conveys the continuing value of Sources and watched folders.

### Browser review refinements

- Added an intentional break before “Not just the file.” in the save heading.
- Added an intentional break before “New work appears automatically.” and
  removed the restrictive heading-width constraint so the sentence can occupy
  its own line when space permits.
- Kept “See what one parameter changes.” on one line at desktop widths while
  preserving normal wrapping on mobile.
- Verified the three headings at the annotated 1784px desktop viewport and a
  390px mobile viewport with no horizontal overflow.
- Replaced the CSS-dependent sentence breaks with explicit HTML line breaks
  after a cached older stylesheet rendered the sentences together. Advanced
  the homepage stylesheet cache key so the associated heading refinements load
  reliably for returning visitors.
- Vertically centered the Find section copy beside its tall sidebar screenshot
  so the text and visual read as one balanced composition instead of leaving
  the explanation pinned to the top of the section.

---
## 2026-07-19 — Publish GenCatalog 5.16.74

- Added customer-facing release notes for the thoughtfully timed, one-time
  Chrome Web Store review request and the privacy-preserving aggregate signals
  used to improve the trial and onboarding experience.
- Advanced the shared Mac and Windows version surfaces only after both final
  artifacts, their blockmaps, and both updater feeds were public at the bucket
  root and `updates/` paths.
- Kept the release note focused on what customers can see and rely on; build,
  repository, receiver, and deployment proof remains in internal logs.

### Files

- `release-notes.html`
- `index.html` and `get.html` through `scripts/update-version.sh 5.16.74`
- `DEVLOG.md`

The sitemap already carried the current July 19 last-modified date, so the
version updater correctly produced no sitemap diff.

### Validation

- `scripts/update-version.sh 5.16.74` — passed the live-artifact gate and
  aligned all public desktop version surfaces.
- `scripts/update-version.sh --check` — passed with both 5.16.74 artifacts
  returning HTTP `200`.
- Parsed all JSON-LD blocks in `index.html` and `faq.html` — passed.
- `git diff --check` — passed.

---
## 2026-07-19 — Disclose anonymous journey analytics

- Updated the privacy policy and FAQ to describe the refreshed notice for older
  former-default-off installations while preserving explicit opt-outs.
- Disclosed the coarse journey milestones, local-only opaque completion
  markers, and the absence of a persistent identifier or person-level journey.
- Added the integrated review-request counts and their broad bucket limits.
- Kept the visible FAQ answer aligned with FAQPage JSON-LD.
- Verified `git diff --check` and parsed every JSON-LD block in both pages.

### Lesson

“Existing choices are preserved” was too broad once ambiguous legacy defaults
and explicit opt-outs required different handling.

---
## 2026-07-19 — Clarify the homepage subscription value

- Replaced only the paragraph beneath “The subscription pays for tomorrow.”
  with the founder-approved explanation of what the subscription funds.
- Preserved the existing markup, emphasized ownership promise, layout,
  typography, spacing, hierarchy, styling, and every other copy surface.

---
## 2026-07-19 — Publish the 5.16.73 completed-trial library repair

### Scope and decision

- Advance the public Mac and Windows desktop surfaces to `5.16.73` only after
  both final artifacts and updater feeds are live at the download host.
- Explain the customer-visible outcome plainly: reaching the seven-day or
  250-save boundary pauses new capture but leaves every saved trial item
  available to browse, organize, compare, export, and manage.
- Include the prompt-navigation and Slideshow shortcut improvements without
  adding pricing or internal release-process details.
- Preserve all subscription, policy, extension, analytics, and unrelated site
  copy exactly as published.

### Files

- `release-notes.html`
- `index.html` and `get.html` through the established
  `scripts/update-version.sh 5.16.73` release gate
- `DEVLOG.md`

The sitemap already carried the current July 19 last-modified date, so the
version updater correctly produced no sitemap diff.

---
## 2026-07-19 — Publish the Windows 5.16.72 trial-startup hotfix

### Scope and decision

- Advance the public latest-desktop surfaces to `5.16.72` only after the
  Windows installer and updater manifest return HTTP `200` from production and
  the public installer matches the approved local SHA-256.
- Point Windows downloads directly to `5.16.72` so a new customer receives the
  repaired trial behavior on first launch.
- Keep the Mac download and updater feed on the already accepted, notarized
  `5.16.71` artifact. The trial-anchor defect is Windows-specific; an attempted
  `5.16.72` Mac build correctly stopped when Apple rejected the saved
  notarization credential, and no unnotarized artifact was published.
- Teach the existing release checker to verify the current Windows and Mac
  artifacts independently. Its normal version-bump command still converges
  both platforms to one version and refuses the bump until both artifacts are
  public.

### Files

- `index.html`
- `get.html`
- `release-notes.html`
- `scripts/update-version.sh`
- `DEVLOG.md`

### Customer-facing boundary

- Release copy says only that new Windows installations now begin the complete
  free trial reliably, including on established Windows accounts.
- No pricing, subscription policy, extension, analytics, Mac download,
  navigation, or unrelated site copy changed.

---
## 2026-07-19 — Prepare the public 5.16.71 subscription launch

### Scope and decision

- Advance the public desktop download surfaces from `5.16.70` to `5.16.71`
  only after the Mac and Windows artifacts return HTTP 200 from the production
  download host.
- Add a customer-facing `5.16.71` / Extension `5.121` release entry limited to
  current platform compatibility and the user-visible reliability fixes in
  this release. Keep pricing and commercial-policy details on the homepage,
  FAQ, support, and policy surfaces rather than the release notes.
- Preserve the founder-approved subscription and policy copy exactly. Do not
  reopen the settled commercial model during release closeout.

### Files

- `release-notes.html`
- `index.html`, `get.html`, and `sitemap.xml` through the established
  `scripts/update-version.sh 5.16.71` release gate
- `DEVLOG.md`

### Launch boundary

- Publish the site only after the desktop artifacts and Extension `5.121` are
  independently confirmed public.
- Keep the legacy perpetual Lemon Squeezy product unchanged. Enable only the
  approved `$99/year` product after the website is live, then verify checkout,
  downloads, update feeds, subscription authority health, and both license
  classes.

---
## 2026-07-19 — Simplify the homepage subscription promise

### Scope and decision

- Replace the homepage pricing card copy with the founder-approved commercial
  message: “The subscription pays for tomorrow. Your library is always yours.”
- Keep the card focused on trial terms, ongoing product value, the individual
  device allowance, and the permanent ownership promise.
- Remove first-payment, paid-period, cancellation-lifecycle, and lapse mechanics
  from the visible homepage. Those operational details remain available where
  customers expect them: FAQ, Terms, refund policy, and trial-complete surfaces.
- Align the Index price FAQ metadata with the same plain-language promise so
  search results do not reintroduce the operational copy removed from the page.
- Preserve the annual checkout URL, free-trial destination, pricing, behavior,
  navigation, and existing visual structure.

### Files

- `index.html`
- `scripts/check-subscription-draft.mjs`
- `DEVLOG.md`

### Validation and boundary

- Update the draft guard to require the new homepage ownership language and
  reject the displaced lifecycle phrases on the Index while continuing to
  require those details on the appropriate policy and support pages.
- Run the complete subscription-draft guard and diff checks locally.
- Keep the branch local. No push, deployment, checkout submission, sales
  activation, or website publication.

---
## 2026-07-18 — Standardize the Second Act Labs copyright notice

### Scope and decision

- Replace the three existing website-footer copyright variants with the exact
  approved notice: “© 2026 Second Act Labs. All rights reserved.”
- Apply it to every one of the 23 existing root HTML footers, including the
  homepage, resource pages, platform pages, guides, and blog pages. Existing
  footer structure, links, spacing, typography, and responsive behavior remain
  unchanged.
- Add a sitewide footer assertion to the existing subscription-draft guard so
  every current or future root HTML page with a footer must carry the canonical
  notice exactly once.

### Files

- Footer copy only in the 23 existing HTML files reported by
  `rg -l '<footer' --glob '*.html'`.
- `scripts/check-subscription-draft.mjs`
- `DEVLOG.md`

### Validation and boundary

- Run the complete subscription-draft guard, public-version check, diff check,
  and desktop/mobile footer visual review.
- Keep the branch local. No push, deployment, checkout submission, or website
  publication.

---
## 2026-07-18 — Clarify the permanent library promise

### Scope

- Founder review identified that “paid library” can sound as though some saved
  items are paid and others are not.
- Change only the ownership promise on the homepage pricing card and the three
  matching FAQ/Support/Terms lifecycle explanations. Do not otherwise polish,
  restructure, or alter the approved subscription copy.

### Files

- `index.html`
- `faq.html`
- `support.html`
- `terms.html`
- `scripts/check-subscription-draft.mjs`
- `DEVLOG.md`

### Copy decision

- The homepage now says: “Everything already in your library remains yours
  after your first payment.”
- Support uses the same ownership language while preserving the operational
  explanation of what pauses after a subscription ends.
- Terms refers to “your existing library,” not an “already-paid library.”
- The draft guard rejects future “paid library” and “already-paid library” copy
  across customer-facing sources.

### Boundary and validation

- Regenerate the affected desktop/mobile pricing and lifecycle screenshots,
  rerun the complete subscription-draft and public-version checks, and keep the
  branch local. No push, deployment, checkout submission, or sales activation.

---
## 2026-07-18 — Prepare the annual-subscription website draft

### Source and exact boundary

- Worktree:
  `/Users/danieldavis/Dev/worktrees/gencatalog-site-subscription-draft`.
- Branch: `codex/subscription-site-draft`, created from exact clean
  `origin/main` commit `daa0d77`.
- The canonical site checkout remains on `main` with its unrelated telemetry
  changes and uncommitted Midjourney testimonial untouched. The clean draft
  changes a separate commercial-copy hunk in `midjourney.html`; reconcile that
  file only after the testimonial work is committed in its own task.
- This is a local founder-review draft. No git push, PR, Cloudflare deployment,
  public checkout change, Lemon product publication, or website publication is
  authorized or performed.

### Commercial message

- New customers see one `$99/year`, billed-annually plan after the familiar
  seven-day-or-250-save trial; no card is required for the trial.
- Lead with the customer promise: “The subscription pays for tomorrow. Your
  library is always yours.” After the first payment, ending or refunding the
  subscription pauses new capture and imports without taking away management
  of work already in the catalog.
- Explain paid-through cancellation, renewal, three device activations,
  verification outages, current release availability, and permanent
  grandfathering without exposing runtime implementation language.
- Trial users who never paid are described honestly: GenCatalog pauses at the
  fork, while the files in their chosen catalog folder stay on their computer
  and are never deleted.

### Customer surfaces

- `index.html`
- `get.html`
- `faq.html`
- `support.html`
- `terms.html`
- `refund.html`
- `privacy.html`
- `llms.txt`
- `ai-generation-backup.html`
- `arcana.html`
- `blog-grok-favorites-disappeared.html`
- `blog-organize-grok-imagine.html`
- `comfyui-workflow-viewer.html`
- `digen.html`
- `grok.html`
- `higgsfield.html`
- `local-ai-media-import.html`
- `midjourney.html`
- `rescue-your-ai-library.html`
- `save-ai-prompts-locally.html`
- `search-grok-favorites.html`
- `brand/BRAND-VOICE.md`

### Validation and safety files

- `scripts/check-subscription-draft.mjs`
- `DEVLOG.md`

### Structured data and attribution

- Every priced `SoftwareApplication` offer now reports `$99 USD`, the approved
  annual checkout, and `UnitPriceSpecification.billingDuration: P1Y`.
- Homepage Open Graph, Twitter, FAQ schema, crawler copy, and visible pricing
  agree with the annual model.
- The existing generic Lemon checkout decorator continues to attach first/last
  source, channel, and surface attribution to the new checkout without code
  changes.

### Deliberate release boundary

- Keep public desktop download/version surfaces at `5.16.70` in this draft.
  The site must not point at `5.16.71` until compatible Mac and Windows
  artifacts actually exist at the public download URLs; the established
  version script enforces that later release gate.
- The draft contains the approved production annual checkout URL so copy and
  attribution can be reviewed exactly, but it exists only in this unpushed
  worktree.

### Validation

- `node scripts/check-subscription-draft.mjs`
- `git diff --check`
- Legacy `$79`, one-time-purchase, all-5.x, and legacy checkout sweep across
  customer HTML/text sources.
- JSON parsing for every JSON-LD block and annual-offer assertions for all
  priced application pages.
- Local Chromium review at desktop and mobile widths for homepage pricing,
  download handoff, subscription FAQ, support, terms, refund, and privacy.
- Review screenshots:
  `/Users/danieldavis/.codex/visualizations/2026/07/17/019f70df-3e35-74a1-b353-7764ae672134/subscription-launch-candidate-5.16.71/website-draft`.

### Parking record

- Keep this branch and worktree local for founder review. Do not push or deploy.
- Next action: incorporate review notes, reconcile the separately owned
  `midjourney.html` testimonial, rerun the draft guard and screenshots, then
  wait for compatible public desktop and extension releases before any site
  cutover.

---
## 2026-07-08 — Published 5.16.51 large-batch smoothness release

### What Changed
- Bumped public desktop download/version surfaces from 5.16.50 to 5.16.51 after
  the Mac and Windows artifacts were live.
- Added the 5.16.51 release note for smoother large-batch catalog saves and
  lighter sidebar refreshes during active imports.

### What I Learned
- Public copy for this release should stay focused on the practical feeling:
  fewer pauses while new items are being added to large catalogs, especially on
  external drives.

### Verification
- `scripts/update-version.sh 5.16.51`
- `scripts/update-version.sh --check`

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-07-04 — Published 5.16.44 desktop polish release

### What Changed
- Bumped public desktop download/version surfaces from 5.16.43 to 5.16.44 after
  the Mac and Windows artifacts were live.
- Added the 5.16.44 release note for more native desktop behavior, right-click
  catalog actions, smoother search typing, and cleaner accessibility/motion
  behavior.

### What I Learned
- This release is best described publicly as desktop polish users can feel:
  expected app menus, remembered windows, useful context menus, and fewer
  rough edges while typing or navigating.

### Verification
- `scripts/update-version.sh 5.16.44`
- `scripts/update-version.sh --check`

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-07-04 — Published 5.16.42 integrated repair release

### What Changed
- Bumped public desktop download/version surfaces from 5.16.41 to 5.16.42 after
  the Mac and Windows artifacts were live.
- Added the 5.16.42 release note for the integrated ComfyUI, Higgsfield,
  Midjourney, Local files color, and Shift+Arrow selection fixes.

### What I Learned
- Public release copy should describe the visible recovery: one build that
  includes the recent fixes users rely on, without exposing branch cleanup or
  release-source mechanics.

### Verification
- `scripts/update-version.sh 5.16.42`
- `scripts/update-version.sh --check`

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-07-04 — Published 5.16.41 Higgsfield video repair

### What Changed
- Bumped public desktop download/version surfaces from 5.16.40 to 5.16.41 after
  the Mac and Windows artifacts were live.
- Added the 5.16.41 release note for Higgsfield video repair sync and safer
  bulk video imports that avoid saving preview thumbnails as videos.

### What I Learned
- Public release copy should state the customer-visible Higgsfield outcome:
  broken thumbnail-only records are repaired by sync, and unavailable video
  media fails clearly instead of creating another bad catalog item.

### Verification
- `scripts/update-version.sh 5.16.41`
- `scripts/update-version.sh --check`

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-07-03 — Updated ComfyUI import website copy

### What Changed
- Updated the homepage metadata, platform strip, source-filter copy, and Local
  Import feature section to describe ComfyUI output imports and embedded
  workflow metadata.
- Expanded FAQ metadata, structured FAQ data, visible platform guidance, and
  local import answers with ComfyUI prompts, checkpoints, settings, and LoRAs.
- Added support-page ComfyUI import guidance under Local Media Import, including
  LoRA strength/model/clip values and the source-versus-checkpoint distinction.
- Reworked the local AI media import SEO page around ComfyUI output folders
  while keeping ordinary downloaded media and API outputs covered.

### What I Learned
- The clearest public framing is that ComfyUI is a creation tool/import source,
  while the checkpoint remains the searchable model. The copy should emphasize
  automatic metadata recovery when embedded data exists, then manual review for
  ordinary local files.

### Verification
- `node` JSON-LD parse check for `index.html`, `faq.html`, `support.html`, and
  `local-ai-media-import.html`
- `git diff --check`
- `xmllint --noout sitemap.xml`
- `scripts/update-version.sh --check`
- Pending: live production polling after push.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-07-03 — Published 5.16.40 ComfyUI LoRA hotfix

### What Changed
- Bumped public desktop download/version surfaces from 5.16.39 to 5.16.40 after
  the Mac and Windows artifacts were live.
- Added the 5.16.40 release note for fuller ComfyUI LoRA metadata capture,
  readable stacked LoRA lists, and compact ComfyUI Recipe Cards.

### What I Learned
- Public ComfyUI copy should separate detail-panel fidelity from shareable
  Recipe Card readability: full LoRA details belong in the app detail view,
  while cards need a concise summary.

### Verification
- `scripts/update-version.sh --check`
- `xmllint --noout sitemap.xml`
- `git diff --check`

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-07-03 — Published 5.16.39 ComfyUI release and SEO page

### What Changed
- Bumped public desktop download/version surfaces from 5.16.38 to 5.16.39 after
  the Mac and Windows artifacts were live.
- Added the 5.16.39 release note for ComfyUI folder imports, searchable ComfyUI
  settings and LoRAs, and clearer ComfyUI/Rogue Studio labels.
- Added `/comfyui-workflow-viewer` as a search-intent page for creators who
  need to browse and search ComfyUI output folders, embedded workflow metadata,
  prompts, checkpoints, seeds, CFG, sampler/scheduler settings, and LoRAs.
- Linked the new page from Guides, local import, AI backup, prompt recovery,
  rescue, `llms.txt`, and `sitemap.xml`.

### What I Learned
- The strongest public framing is "ComfyUI output folder to searchable local
  workflow library." ComfyUI should be described as a creation tool/source, with
  checkpoints and LoRAs presented as searchable generation ingredients.

### Verification
- `scripts/update-version.sh 5.16.39`
- `scripts/update-version.sh --check`

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-07-03 — Strengthened local AI media import narrative

### What Changed
- Reworked `/local-ai-media-import` from a feature-first explanation into a recovery-focused page for creators with existing AI download folders, exported ZIPs, external drives, local tool outputs, and old projects.
- Moved the core insight higher: the files may be saved, but the archive is not usable when creative context is gone.
- Added a Before/After comparison, a Local Import differentiator section for yesterday's work, an anonymous Chrome Web Store proof quote, and an outcome-led CTA.
- Updated meta and structured-data language to include natural search phrases around downloaded AI images, downloaded AI videos, existing AI generations, AI prompt archive, and AI media library.

### What I Learned
- The stronger conversion story is emotional recovery first, file import second: GenCatalog helps users rediscover and reconnect with a library they already spent time building.

### Verification
- `git diff --check`
- `scripts/update-version.sh --check`
- Local `curl` smoke confirmed `/local-ai-media-import.html` and `uploads_v2/LocalImportReview.png` return `200`, and the served page includes the new hero, Before/After section, proof quote, and CTA.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-07-03 — Added prompt recovery intent pages

### What Changed
- Added `/save-grok-prompts` for Grok creators who need to preserve prompts, source context, and saved outputs together.
- Added `/save-ai-prompts-locally` for the broader local AI prompt archive workflow.
- Linked both pages from `/guides` and added them to `sitemap.xml`.

### What I Learned
- The site does not have a separate generator for the problem-intent pages; the existing static guide/article pages provide the reusable problem, workflow, related-links, and CTA structure.
- The prompt-preservation copy should stay focused on creator recovery: find the file, recover the prompt, understand the context, and make the next GenCatalog action explicit.

### Verification
- `git diff --check`
- `xmllint --noout sitemap.xml`
- `scripts/update-version.sh --check`

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-07-03 — Added local AI media import SEO page

### What Changed
- Added `/local-ai-media-import` as a problem-intent SEO page for AI creators with existing folders of downloaded generations.
- Focused the page on the concrete GenCatalog local import workflow: Import button, drag-and-drop, Settings import, duplicate hash checks, batch review, tags, prompts, notes, and search.
- Added the page to the Guides index and sitemap so it is internally linked and discoverable.

### What I Learned
- Local import is already described in support/FAQ as a customer-facing workflow, so the new page mirrors those exact entry points and file-type claims instead of inventing broader import promises.
- The strongest intent is not generic "AI organizer"; it is the folder-to-library transition for people whose media is saved but not retrievable.

### Verification
- `git diff --check`
- `xmllint --noout sitemap.xml`
- `scripts/update-version.sh --check`

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-07-03 — Added Chrome extension 5.64 availability note

### What Changed
- Added a latest-release note that Rogue Studio support and the new Higgsfield bulk sync require Chrome extension 5.64.
- Noted that extension 5.64 has been uploaded to the Chrome Web Store and will be available after approval.

### Verification
- Confirmed the latest release notes include a Chrome extension 5.64 availability note.
- `git diff --check`

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-07-03 — Shortened Grok large-library release copy

### What Changed
- Rewrote the Grok large-library release note to focus on the user-visible reliability improvement instead of connection-recovery details.

### Verification
- Confirmed the release-note paragraph no longer mentions extension connection or tab reconnection details.
- `git diff --check`

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-07-03 — Simplified Higgsfield release-note copy

### What Changed
- Rewrote the Higgsfield bulk-sync release note to describe the customer outcome instead of background-worker implementation details.

### Verification
- Confirmed the release-note paragraph no longer mentions background-worker or service-worker implementation details.
- `git diff --check`

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-07-02 — Removed Higgsfield helper support section

### What Changed
- Removed the support sidebar link and support-page instructions for the old Higgsfield helper script.
- Updated the Higgsfield bulk-save copy to describe the built-in Sync New flow that can open queued detail pages automatically for prompts and metadata.

### Verification
- Confirmed `support.html` no longer references `higgsfield-helper`, `Hit the Griddy`, `hit-the-griddy`, console steps, or `stopSync`.
- Confirmed the Higgsfield sidebar link list and bulk-save section render coherently in the edited HTML.
- `git diff --check`

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-07-02 — Made telemetry dashboard useful

### What Changed
- Expanded `/admin/telemetry` from a basic counter page into an operator view
  with app opens, feature usage, library-size buckets, version adoption, daily
  app-open trend, platform/media/OS/failure breakdowns, recent aggregate rows,
  `?days=` range controls, and `?format=json` export.
- Updated `/api/telemetry` to accept the new allowlisted feature usage and
  bucketed library-size dimensions while keeping blocked content-shaped keys
  fail-closed.
- Kept the dashboard private behind Cloudflare Access headers.
- Added `scripts/telemetry-report.mjs` to generate the same kind of useful
  dashboard from R2 locally without running a Python localhost server.

### Verification
- Local function smoke confirmed HTML and JSON responses render with fake R2
  data and Access-shaped headers, including feature and library-size sections.
- Local function smoke confirmed the route still returns `403` without Access
  headers.
- `npx wrangler pages functions build .`
- Live spoofed Access-header check still returned `403`.
- `scripts/telemetry-report.mjs /tmp/gencatalog-telemetry-dashboard.html`
  generated a local HTML dashboard from the R2 summaries.
- Pending: deploy and live Access-protected dashboard check.

---
## 2026-06-29 — Wired privacy-safe telemetry storage

### What Changed
- Added a Cloudflare Pages R2 binding for dedicated telemetry storage.
- Updated `/api/telemetry` to store only allowlisted aggregate counters in R2
  daily summaries.
- Kept invalid or non-allowlisted telemetry fail-closed: unsupported payloads
  are ignored and no request metadata is stored.
- Updated `/admin/telemetry` into a private read-only dashboard that reads the
  summaries and requires Cloudflare Access headers.
- Added `.wrangler/` to `.gitignore` so local Cloudflare cache files stay out
  of commits.

### Verification
- `wrangler pages functions build .`
- Local module smoke confirmed a valid aggregate payload stores one R2 daily
  summary object.
- Local module smoke confirmed a blocked `prompt` dimension returns `204` and
  stores nothing.
- Local module smoke confirmed `/admin/telemetry` returns `403` without
  Cloudflare Access headers and renders with Access-shaped headers.

### Status
- `gencatalog-telemetry` R2 bucket created; ready to deploy via Cloudflare
  Pages.

---
## 2026-06-29 — Emphasized privacy plain-English promise

### What Changed
- Made the final plain-English privacy promise in `/privacy` bold and accent
  colored.

### Verification
- Confirmed the copy remains unchanged except for presentation.

### Status
- Ready to deploy via Cloudflare Pages on merge/push.

---
## 2026-06-29 — Published 5.16.32 site surfaces

### What Changed
- Added the GenCatalog 5.16.32 release notes entry.
- Updated homepage and download page version surfaces to 5.16.32.
- Kept the opt-in telemetry privacy scaffold and updated privacy-policy copy on
  the same deployment branch.

### Verification
- `scripts/update-version.sh 5.16.32`
- `scripts/update-version.sh --check`
- Confirmed the 5.16.32 macOS DMG and Windows installer returned `200` before
  bumping public version surfaces.

### Status
- Ready to deploy via Cloudflare Pages on merge/push.

---
## 2026-06-29 — Scaffolded opt-in telemetry surfaces

### What Changed
- Updated `/privacy` to describe opt-in aggregate app telemetry while keeping
  the local-library privacy promise explicit.
- Added a fail-closed `/api/telemetry` Cloudflare Pages Function scaffold that
  validates aggregate rows only and does not assume a storage binding.
- Added a disabled `/admin/telemetry` scaffold that requires Cloudflare Access
  headers before returning anything.
- Documented the remaining storage decision in code: Analytics Engine versus
  R2 daily summaries.

### Verification
- Local module smoke confirmed `/api/telemetry` returns `202` with
  `stored:false` for a schema-versioned aggregate payload.
- Local module smoke confirmed `/api/telemetry` returns `204` for a payload
  containing a blocked content key.
- Local module smoke confirmed `/admin/telemetry` returns `403` without
  Cloudflare Access headers and `501` scaffold-only with the Access header.
- `git diff --check`

### Status
- Ready to deploy after the app-side telemetry foundation is reviewed.

---
## 2026-06-29 — Cache-busted Recipe Card landing image

### What Changed
- Added `/recipe-card-demo-2026-06-29.webp` and pointed `/r.html` at it so
  the refreshed Recipe Card example is not blocked by immutable caching of the
  previous `/recipe-card-demo.webp` asset.

### Verification
- Confirmed the live old asset was still serving the previous 107540-byte file
  with `cache-control: public, max-age=31536000, immutable`.
- Confirmed the new asset is a 1040x1440 lossless WebP.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-06-29 — Refreshed Recipe Card landing example

### What Changed
- Replaced the `/r` landing page Recipe Card sample image with the supplied
  exported card.
- Kept the existing `/recipe-card-demo.webp` asset path so `/r.html` markup
  and public copy stayed unchanged.

### Verification
- Converted the supplied 1040x1440 PNG to a lossless WebP at the existing
  asset path.
- Confirmed `/r.html` still references `/recipe-card-demo.webp`.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-06-29 — Fixed live Recipe Card landing route

### What Changed
- Removed the `/r /r.html 200` Cloudflare Pages rewrite because Pages already
  canonicalizes `/r.html` to `/r`, and the rewrite caused a `/r` redirect loop.
- Embedded the small GenCatalog header mark directly in `/r.html` so the top
  left brand icon works in both live and local file previews.

### Verification
- Confirmed live `/r` was returning repeated `308 location: /r` responses
  before the fix.
- Confirmed the page still references the Recipe Card sample image.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-06-29 — Updated Recipe Card landing example

### What Changed
- Replaced the `/r` landing page example image with a real exported Recipe
  Card sample.
- Kept the existing `/recipe-card-demo.webp` asset path so the landing page
  markup did not need to change.

### Verification
- Confirmed the replacement asset is a 1040x1440 WebP.
- Confirmed `/r.html` still references `/recipe-card-demo.webp`.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-06-29 — Added Recipe Card attribution landing page

### What Changed
- Added `/r` as a lightweight Recipe Card landing page for campaign-level
  attribution from shared PNGs.
- Added a Cloudflare Pages rewrite from `/r` to `/r.html`.
- Kept the page generic: it explains that the shared image was made with
  GenCatalog, points visitors to download or learn more, and states that the
  shared image was not uploaded or tied to the exporter.
- Preserved incoming UTM parameters on the page CTAs so `/get` and homepage
  visits can keep the recipe-card campaign context.

### Files
- `r.html`
- `_redirects`
- `DEVLOG.md`

### Verification
- `git diff --check`
- Confirmed `recipe-card-demo.webp` and `GenCatalogLogo-64.webp` exist.
- Focused Node check confirmed inline scripts compile and the page includes
  the expected UTM-preserving links and privacy-safe generic copy.
- Focused Node check confirmed `_redirects` contains `/r /r.html 200`.

### Status
- Ready to review and deploy via Cloudflare Pages on push.

---
## 2026-06-24 — Published desktop 5.16.28 selection release copy

### What Changed
- Updated homepage visible version references and structured-data software version to 5.16.28.
- Updated `/get` desktop download redirect to 5.16.28.
- Added customer-facing release notes for restored Shift+Arrow grid multi-select behavior.

### Verification
- `scripts/update-version.sh 5.16.28` verified the 5.16.28 macOS DMG and Windows installer URLs before changing public version surfaces.
- `scripts/update-version.sh --check` passed with all version surfaces at 5.16.28, release notes present, and desktop artifacts live.
- Release copy stays customer-facing and avoids internal process language.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-06-17 — Added Gemini to homepage platform rotator

### What Changed
- Added Gemini to the homepage hero "Capturing from" platform rotator.
- Added a homepage script cache-bust so visitors receive the updated rotator immediately instead of a stale cached JavaScript asset.

### Verification
- `git diff --check` passed.
- `./scripts/update-version.sh --check` passed with all version surfaces at 5.16.22 and both desktop artifacts live.
- Live check confirmed the unversioned JavaScript asset was still a Cloudflare cache HIT without Gemini, while the cache-busted asset returned the updated Gemini list.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-06-16 — Added Grok local-folder retrieval positioning

### What Changed
- Added Grok retrieval positioning around local folders vs. a searchable, source-aware catalog.
- Added related Grok FAQ copy explaining why downloaded files alone are not enough for reliable retrieval.
- Added a small homepage reinforcement under the core workflow section without changing download links or layout structure.

### Verification
- JSON-LD parse passed for updated pages.
- Structural tag balance check passed for `grok.html`, `index.html`, and `faq.html`.
- `git diff --check` passed.
- `./scripts/update-version.sh --check` passed with all version surfaces still at 5.16.21.
- Local browser review confirmed the new Grok sections use existing feature grid/card classes and collapse cleanly on a narrow viewport.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-06-16 — Published 5.16.21 Private Vault release copy

### What Changed
- Added customer-facing release notes for GenCatalog 5.16.21, leading with Private Vault and explaining encryption at rest in plain language.
- Updated Support with a dedicated Private Vault section covering what it encrypts, how it differs from App Lock, Privacy Mode, and Hidden Items, and the password/recovery-key boundary.
- Updated FAQ visible copy and FAQPage structured data for Private Vault, encrypted storage, and encryption at rest.
- Updated `/get`, homepage version surfaces, and sitemap lastmod values to 5.16.21 after public desktop artifacts returned `200`.

### Verification
- `./scripts/update-version.sh 5.16.21` verified the 5.16.21 macOS DMG and Windows installer URLs before changing public version surfaces.
- `./scripts/update-version.sh --check` passed with all version surfaces at 5.16.21, release notes present, and desktop artifacts live.
- `git diff --check` passed.
- `xmllint --noout sitemap.xml` passed.
- FAQ JSON-LD parse passed for both structured-data blocks.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-06-14 — Published desktop 5.16.14 Higgsfield source-image release copy

### What Changed
- Updated homepage visible version references and structured-data software version to 5.16.14.
- Updated `/get` desktop download redirect to 5.16.14.
- Added customer-facing release notes for desktop 5.16.14 and Chrome extension 5.43.
- Highlighted Higgsfield reference-image saves, separate folder context, source-image detail cards, filter reset, zoom-out, and license refresh behavior.
- Refreshed sitemap lastmod values for the homepage and release notes.

### Verification
- Confirmed public download URLs return `200` for the 5.16.14 macOS DMG and Windows installer before updating site copy.
- Confirmed release copy stays customer-facing and avoids internal process language.
- `scripts/update-version.sh --check` passed with all version surfaces at 5.16.14, release notes present, and desktop artifacts live.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-06-13 — Published desktop 5.16.12 Higgsfield release copy

### What Changed
- Updated homepage visible version references and structured-data software version to 5.16.12.
- Updated `/get` desktop download redirect to 5.16.12.
- Added customer-facing release notes for desktop 5.16.12 and Chrome extension 5.41.
- Highlighted improved Higgsfield Favorites, private folder metadata, Nano Banana Pro metadata, and action-label filtering.

### Verification
- Confirmed public download URLs return `200` for the 5.16.12 macOS DMG and Windows installer before updating site copy.
- Confirmed release copy stays customer-facing and avoids internal process language.
- `scripts/update-version.sh --check` passed with all version surfaces at 5.16.12, release notes present, and desktop artifacts live.
- Verified live `gencatalog.app`, `/get`, and `/release-notes` propagated to 5.16.12 after push.

### Status
- Deployed via Cloudflare Pages and verified live.

---
## 2026-06-10 — Audit fixes: privacy scoping, trust cleanup, 404, image weight (Batches 1–3)

### What Changed
- Rewrote `/privacy` to scope no-telemetry claims to the app/extension and disclose website Google Analytics + localStorage attribution honestly. GA stays installed.
- Deleted the dormant `#hero-counter` fake-counter block from `site.js`.
- Removed the unsourced @grok pull quote from the homepage (no post URL available to cite).
- Unified trial framing site-wide: "7 days or 250 generations, whichever comes first, no credit card." Fixed `llms.txt` ("100 items" → 250-generation framing) and pointed its download link at `/get` instead of a versioned DMG so it can't go stale.
- Standardized performance claims to "tested with catalogs of 30,000+ items."
- "Includes all v1 updates" → "Includes all 5.x updates" (pricing card + FAQ JSON-LD).
- Added `404.html` (Cloudflare Pages now returns real 404s instead of soft-200 homepage fallback).
- Added `_redirects` keeping DEVLOG.md, AGENTS.md, AUDIT.md, the Search Console report, `brand/`, and `scripts/` out of public reach.
- Added `scripts/update-version.sh` + version consistency check.
- Converted oversized homepage/platform images to right-sized WebP; added lazy-loading and width/height attributes; fixed `/#how-it-works` → `/#how`; fixed higgsfield picture fallback; added long-lived asset caching to `_headers`.

### Manual follow-up: www subdomain (NXDOMAIN today)
`www.gencatalog.app` does not resolve — anyone typing www gets a browser error. Fix in the Cloudflare dashboard (no code change possible):
1. Cloudflare dashboard → Workers & Pages → the gencatalog.app Pages project → **Custom domains** → Add `www.gencatalog.app`. Pages will create the DNS record and route it.
2. Then add a redirect to apex: dashboard → the gencatalog.app zone → **Rules → Redirect Rules** → create rule: if hostname equals `www.gencatalog.app`, 301 to `https://gencatalog.app` preserving path and query. (Or use Bulk Redirects.)
3. Verify: `curl -sI https://www.gencatalog.app/` returns 301 → `https://gencatalog.app/`.
4. Optional afterward: submit to hstspreload.org (preload requires the working www redirect).

### Verification
- Public download URLs for the current released desktop version verified `200` before completion.
- Grep checks: no `hero-counter`, no stale `5.16.0` DMG link, no `/#how-it-works`, no "100 items".

---
## 2026-06-06 — Removed internal About-panel release note

### What Changed
- Removed the 5.16.5 release-note section that called out the macOS About-panel ownership text.
- Kept the public 5.16.5 notes focused on user-visible Save & Favorite and import receipt readiness.

### Verification
- Confirmed live `/release-notes` no longer contains the About-panel ownership copy.

### Status
- Deployed via Cloudflare Pages and verified live.

---
## 2026-06-05 — Published desktop 5.16.6 release copy

### What Changed
- Updated homepage visible version references and structured-data software version to 5.16.6.
- Updated `/get` desktop download redirect to 5.16.6.
- Added customer-facing release notes for desktop 5.16.6.
- Highlighted that Statistics top tags now open the matching catalog items.

### Verification
- Confirmed public download URLs return `200` for the 5.16.6 desktop artifacts and updater feeds before updating site copy.
- Confirmed release copy stays customer-facing and avoids internal process language.
- Confirmed live `gencatalog.app`, `/get.html`, and `/release-notes` propagated to 5.16.6 after push.

### Status
- Deployed via Cloudflare Pages and verified live.

---
## 2026-06-05 — Published desktop 5.16.5 release copy

### What Changed
- Updated homepage visible version references and structured-data software version to 5.16.5.
- Updated `/get` desktop download redirect to 5.16.5.
- Added customer-facing release notes for desktop 5.16.5.
- Noted that the matching Chrome extension Save & Favorite and import receipt improvements are coming soon after Web Store approval.

### Verification
- Confirmed public download URLs return `200` for the 5.16.5 desktop artifacts and updater feeds before updating site copy.
- Confirmed release copy stays customer-facing and avoids internal process language.
- Confirmed live `gencatalog.app`, `/get.html`, and `/release-notes` propagated to 5.16.5 after push.

### Status
- Deployed via Cloudflare Pages and verified live.

---
## 2026-06-04 — Published extension 5.35 Grok upscale safety copy

### What Changed
- Added customer-facing release notes for Chrome extension 5.35.
- Updated support guidance to explain that Grok video upscaling happens in the desktop app, not during extension scan/download.
- Added FAQ instructions for single-video and selected-item Grok upgrades from the desktop app.
- Removed stale guide copy that described bulk upscaling as part of the Grok recovery workflow.

### Verification
- Confirmed static HTML no longer contains stale extension-upscale settings copy.
- `git diff --check`

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-06-03 — Published 5.16.3 Venice and large-catalog stability copy

### What Changed
- Updated homepage visible version references and structured-data software version to 5.16.3.
- Updated `/get` desktop download redirect to 5.16.3.
- Added customer-facing release notes for desktop 5.16.3 and Chrome extension 5.33.

### Verification
- Confirmed public download URLs return `200` for the 5.16.3 desktop artifacts and update feeds before updating site copy.
- Confirmed release copy stays customer-facing and avoids internal process language.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-06-03 — Published 5.16.2 fullscreen video navigation hotfix copy

### What Changed
- Updated homepage visible version references and structured-data software version to 5.16.2.
- Updated `/get` desktop download redirect to 5.16.2.
- Added customer-facing release notes for desktop 5.16.2 with Chrome extension 5.31 unchanged.

### Verification
- Confirmed public download URLs return `200` for the 5.16.2 desktop artifacts and update feeds before updating site copy.
- Confirmed release copy stays customer-facing and avoids internal process language.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-06-01 — Published 5.16.0 GPT Image and Grok upscale release copy

### What Changed
- Updated homepage visible version references and structured-data software version to 5.16.0.
- Updated `/get` desktop download redirect to 5.16.0.
- Added customer-facing release notes for desktop 5.16.0 and Chrome extension 5.30.
- Added GPT Image to homepage, support, FAQ, privacy, and machine-readable `llms.txt` platform support copy.
- Updated `llms.txt` to point at the current 5.16.0 macOS DMG download.

### Verification
- Confirmed public download URLs return `200` for the 5.16.0 desktop artifacts, updater feeds, and 5.30 extension ZIP before updating site copy.
- Confirmed release copy stays customer-facing and avoids internal process language.
- Confirmed `git diff --check` passes.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-05-24 — Published 5.15.13 preview sync and Higgsfield video release

### What Changed
- Updated homepage visible version references and structured-data software version to 5.15.13.
- Updated `/get` desktop download redirect to 5.15.13.
- Added customer-facing release notes for desktop 5.15.13 and Chrome extension 5.28.

### Verification
- Confirmed public download URLs return `200` for the 5.15.13 desktop artifacts and update feeds.
- Confirmed release copy stays customer-facing and avoids internal process language.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-05-23 — Published 5.15.12 Grok URL visibility release

### What Changed
- Updated homepage visible version references and structured-data software version to 5.15.12.
- Updated `/get` desktop download redirect to 5.15.12.
- Added customer-facing release notes for desktop 5.15.12 and Chrome extension 5.27.

### Verification
- Confirmed public download URLs return `200` for the 5.15.12 desktop artifacts, update feeds, and 5.27 extension ZIP.
- Confirmed the live updater feeds point to 5.15.12 with the final post-staple DMG hash and Windows installer hash.
- Confirmed release copy stays customer-facing and avoids internal process language.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-05-23 — Published 5.15.11 customer QOL release

### What Changed
- Updated `/get` desktop download redirect to 5.15.11.
- Added customer-facing release notes for desktop 5.15.11 and Chrome extension 5.26.

### Verification
- Confirmed public download URLs return `200` for the 5.15.11 desktop artifacts, update feeds, and 5.26 extension ZIP.
- Confirmed the live updater feeds point to 5.15.11 with the final post-staple DMG hash and Windows installer hash.
- Confirmed release copy stays customer-facing and avoids internal process language.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-05-23 — Published 5.15.10 source image release copy

### What Changed
- Updated homepage and `/get` desktop version references to 5.15.10.
- Added release notes for desktop 5.15.10 and Chrome extension 5.25.
- Refreshed sitemap lastmod values for the homepage and release notes.

### Verification
- Confirmed public download URLs return `200` for the 5.15.10 desktop artifacts, update feeds, and 5.25 extension ZIP.
- Confirmed release copy stays customer-facing and avoids internal process language.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-05-16 — Added May Grok favorites outage SEO update

### What Changed
- Updated `/blog-grok-favorites-disappeared` around Search Console queries for Grok favorites not loading, not showing, unable to load, and saved images disappeared.
- Added a May 2026 update section near the top of the article.
- Refreshed the article title, meta description, Open Graph copy, FAQ structured data, and sitemap lastmod and matching Last-Modified response date.

### Verification
- Confirmed article metadata and JSON-LD parse correctly.
- Confirmed `sitemap.xml` parses as valid XML.
- Confirmed `/blog-grok-favorites-disappeared.html`, `sitemap.xml`, and `robots.txt` return `200` on a local static server.
- Confirmed `git diff --check` passes.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-05-16 — Added purchase attribution carry-through

### What Changed
- Stored inbound `source`, `channel`, `surface`, and UTM parameters in local browser attribution state.
- Decorated Lemon Squeezy checkout links with official `checkout[custom][...]` metadata before checkout opens.
- Added the stored attribution fields to GA conversion click and download redirect events.
- Passed the same attribution fields through to the final DMG/EXE URLs so the download tracker can record source context on installer downloads.
- Added referrer fallback attribution for organic search and external referrals when visitors arrive without explicit source or UTM parameters.

### Verification
- Confirmed checkout URLs can be generated with Lemon Squeezy custom metadata fields.
- Confirmed `/get` download redirect events include the available attribution fields.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-05-14 — Published 5.15.9 Venice prompt repair release copy

### What Changed
- Updated homepage and `/get` desktop version references to 5.15.9.
- Added release notes for desktop 5.15.9 and Chrome extension 5.23.
- Refreshed sitemap lastmod values for the homepage and release notes.

### Verification
- `python3` XML parse confirms `sitemap.xml` is well-formed.
- `git diff --check` passes.
- Public release artifacts returned HTTP 200 from `downloads.gencatalog.app`.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-05-12 — Added Venice.ai support and FAQ guidance

### What Changed
- Expanded the Venice.ai section on the support page with chat-page save steps, video playback guidance, saved metadata, and current limits.
- Added a dedicated Venice.ai FAQ section covering support scope, save steps, video behavior, and metadata capture.
- Updated FAQ metadata and structured data so Venice.ai support is represented consistently.

### Verification
- Confirmed `/support.html` and `/faq.html` return `200` on a local static server.
- Confirmed FAQ structured data parses as valid JSON-LD.
- Confirmed `git diff --check` passes.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-05-12 — Published 5.15.8 Venice prompt hotfix

### What Changed
- Updated homepage and `/get` desktop version references to 5.15.8.
- Added release notes for desktop 5.15.8 and Chrome extension 5.22.
- Updated FAQ and privacy copy so Venice.ai is named consistently without referring to "Venice chats" in product overview copy.

### Verification
- Confirmed public download URLs return `200` for the 5.15.8 desktop artifacts, update feeds, and 5.22 extension ZIP.
- Confirmed release copy stays customer-facing and avoids internal process language.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-05-12 — Tightened Venice.ai product-page wording

### What Changed
- Changed homepage and metadata references from "Venice chats" to "Venice.ai".
- Removed the homepage "Limited support" label from the platform strip.
- Kept chat-only limitations in release notes and support copy where users expect setup details.

### Verification
- Confirmed product-facing homepage copy no longer says "Venice chats" or "Limited support".
- Confirmed `git diff --check` passes.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-05-12 — Published Venice limited-support release copy

### What Changed
- Updated homepage, support, privacy, terms, and release notes copy for desktop 5.15.7 and extension 5.21.
- Added customer-facing limited Venice.ai chat support guidance, including the video play-before-save caveat.
- Updated `/get` to point at the 5.15.7 desktop downloads and refreshed sitemap lastmod values for changed public pages.

### Verification
- Confirmed public download URLs return `200` for the 5.15.7 desktop artifacts, update feeds, and 5.21 extension ZIP.
- Confirmed static copy avoids internal release-process language.
- Confirmed `git diff --check` passes.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-05-11 — Search Console CTR and Grok query follow-up

### What Changed
- Added `/blog-manage-grok-favorites` for the Search Console query family around managing favorites in Grok/xAI.
- Tightened titles and meta descriptions on the homepage and Grok articles to better match high-impression queries.
- Added stronger internal links from the homepage, guides, FAQ, support, and related article blocks into the Grok content cluster.
- Updated `sitemap.xml` with the new article and May 11 lastmod values for changed pages.

### Verification
- Confirmed changed static pages, `sitemap.xml`, and `robots.txt` return `200` on a local server.
- Confirmed changed pages have titles, canonicals, and valid JSON-LD where present.
- Confirmed internal link targets in changed pages resolve to existing site files.
- Confirmed `sitemap.xml` parses as valid XML.
- Confirmed `git diff --check` passes.

### Status
- Ready to review and deploy via Cloudflare Pages on push.

---
## 2026-05-08 — Added Hit the Griddy support download

### What Changed
- Published `hit-the-griddy.js` as a static support download.
- Added a Higgsfield helper section to `support.html` with usage steps and a direct download link.

### Verification
- Confirmed the helper script file exists in the site root.
- Confirmed the support page links to `/hit-the-griddy.js`.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-05-08 — Added public release copy rule

### What Changed
- Added `AGENTS.md` for site-specific guidance.
- Added a release-copy rule requiring public release notes to describe customer-visible outcomes only.
- Explicitly moved branch/provenance/build/process language to internal docs such as `DEVLOG.md`, PR descriptions, and handoff notes.

### Verification
- Confirmed the rule covers release notes, homepage copy, download pages, and support pages.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-04-26 — Search Console SEO pass and Grok content cluster

### What Changed
- Reviewed Google Search Console performance, indexing, sitemap, HTTPS, FAQ enhancement, removals, and links data.
- Added `search-console-seo-report-2026-04-26.md` with findings, recommendations, and a 30-day traffic plan.
- Added `/blog-download-grok-imagine-favorites` to target high-intent Grok favorites bulk-download queries.
- Reworked the two existing Grok blog pages for clearer search intent around disappeared favorites, bulk download, prompt preservation, and local backup.
- Added visible internal links from the homepage, guides, FAQ, and support pages into the Grok content cluster.
- Updated `sitemap.xml` with the new article and fresh `lastmod` values for changed pages.

### Verification
- Confirmed changed static pages, `sitemap.xml`, and `robots.txt` return `200` on a local server.
- Confirmed changed pages have titles, canonicals, and valid JSON-LD where present.
- Confirmed internal link targets in changed pages resolve to existing site files.
- Confirmed `sitemap.xml` parses as valid XML.

### Status
- Ready to review and deploy via Cloudflare Pages on push.

---
## 2026-04-24 — Published 5.15.1 download links and release notes

### What Changed
- Added release notes for desktop 5.15.1 and Chrome extension 5.18.
- Updated `/get` so macOS and Windows downloads resolve to 5.15.1 artifacts.
- Updated the homepage visible version badge and structured-data software version.
- Uploaded the 5.15.1 desktop artifacts, update YAMLs, blockmaps, and 5.18 extension ZIP to R2 at both `updates/` and the public bucket root.

### Verification
- Confirmed public R2 URLs return 200 for the 5.15.1 DMG, macOS ZIP, Windows EXE, extension ZIP, `latest-mac.yml`, and `latest.yml`.

---
## Rules / Conventions

### R2 release artifacts must live at the bucket root
The public hostname `downloads.gencatalog.app` serves from the **root** of the `gencatalog-downloads` R2 bucket — **not** from `updates/`.

When a release is uploaded to `gencatalog-downloads/updates/...`, the site's download buttons (which point at `downloads.gencatalog.app/GenCatalog-X.Y.Z-universal.dmg`) return `File not found` to end users.

**On every release, copy these files from `updates/` to the bucket root:**
- `GenCatalog-<version>-universal.dmg` + `.blockmap`
- `GenCatalog-<version>-universal-mac.zip` + `.blockmap`
- `GenCatalog-<version>-Setup.exe` + `.blockmap`
- `GenCatalog-Extension-v<version>.zip` (if a new extension ships)
- `latest.yml` (overwrites prior — flips electron-updater on Windows)
- `latest-mac.yml` (overwrites prior — flips electron-updater on Mac)

Fast way (rclone with the `r2` remote configured):
```
for f in <files>; do rclone copyto "r2:gencatalog-downloads/updates/$f" "r2:gencatalog-downloads/$f"; done
```

Verify each URL returns `200` via `curl -I https://downloads.gencatalog.app/<file>` before announcing the release. Leave the `updates/` copies in place as an archive.

---
## Update: Windows download button + support FAQ content on homepage
### Date: 2026-02-25

### Files Modified:
- `index.html`
- `DEVLOG.md`

### What Changed:
1. Added a new Windows download button alongside the existing Mac download button in both homepage download areas:
   - URL: `https://downloads.gencatalog.app/GenCatalog-4.0.0-Setup.exe`
   - Label: `Download for Windows`
   - Reused existing `.btn-primary` styling for visual consistency.
2. Added a small warning note under each Windows button:
   - `Windows may show a security warning — click 'More info' then 'Run anyway'.`
3. Added a new `Support & FAQ` section on the homepage with two entries:
   - `Intel Mac — Video Thumbnails`
   - `Windows — Video Thumbnails`
   - Included the provided ffmpeg setup guidance text for each platform.
4. Updated homepage availability copy to remove “Windows support coming soon” language.

### Verification:
1. Confirmed both Windows buttons and warning notes are present in `index.html`.
2. Confirmed new support section appears with both requested entries and copy.

### Status:
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-05-28 — Published 5.15.14 desktop hotfix surfaces

### What Changed
- Updated `/get` so macOS and Windows downloads resolve to 5.15.14 artifacts.
- Updated the homepage visible version badge and structured-data software version.
- Added customer-facing release notes for GenCatalog 5.15.14 while leaving the Chrome extension at 5.28.

### Verification
- Confirmed public R2 URLs returned 200 for the 5.15.14 DMG, macOS ZIP, Windows EXE, `latest-mac.yml`, and `latest.yml`.
- Confirmed the updater feeds report version 5.15.14.

### Status
- Ready to deploy via Cloudflare Pages on push.

---
## 2026-07-09 — Published GenCatalog 5.16.55 and Extension 5.94 surfaces

### What Changed
- Added the customer-facing 5.16.55 / 5.94 release entry with two launch
  stories: complete source-to-video Recipe View lineage and Recipe Cards that
  pair the source/image prompt with the result/motion prompt.
- Updated `/get`, homepage structured data, and visible homepage/footer version
  badges from 5.16.54 to 5.16.55.
- Updated homepage and release-notes sitemap dates through the version helper.

### Verification
- Confirmed the 5.16.55 Mac and Windows artifacts returned HTTP 200 before the
  site version moved.
- Confirmed both updater-feed locations report 5.16.55 and all versioned
  artifacts, blockmaps, and Extension 5.94 ZIPs are live at the bucket root and
  under `/updates/`.
- Ran `scripts/update-version.sh --check` before publishing.

### Status
- Ready for Cloudflare Pages production deployment through the main branch.
## 2026-07-18 — Commercial policy refresh for annual subscription review

### Scope
- Standardized Terms, Refund Policy, FAQ, Privacy Policy, Support, homepage,
  JSON-LD, `llms.txt`, and trial-adjacent marketing copy on the approved annual
  subscription contract.
- Identified Lemon Squeezy as Merchant of Record, used the exact individual and
  device rule, and made the first successful payment the permanent-library
  threshold.
- Removed new-customer perpetual-sale language, legacy lifetime-update
  overpromises, broad post-lapse feature gating, and pre-payment "Your library
  is always yours" claims.
- Kept the draft local and unpublished.

### Files
- `ai-generation-backup.html`
- `comfyui-workflow-viewer.html`
- `digen.html`
- `faq.html`
- `grok.html`
- `higgsfield.html`
- `index.html`
- `llms.txt`
- `local-ai-media-import.html`
- `midjourney.html`
- `privacy.html`
- `refund.html`
- `rescue-your-ai-library.html`
- `save-ai-prompts-locally.html`
- `scripts/check-subscription-draft.mjs`
- `search-grok-favorites.html`
- `support.html`
- `terms.html`
- `DEVLOG.md`

### Validation
- `node scripts/check-subscription-draft.mjs` — passed across 30 customer
  files, 53 JSON-LD blocks, 23 canonical footers, and the annual checkout.
- The checker now rejects obsolete perpetual-sale, lifetime-update,
  payment-processor, device-activation, pre-payment ownership, former-business
  name, and broad subscription-funded-feature language.

### Provenance and parking note
- Re-authored only the three commits on this unpushed website draft as
  `Second Act Labs <support@gencatalog.app>`; published history was untouched.
- One additional wording-only consistency occurrence was found in
  `blog-organize-grok-imagine.html:600`. It is outside the approved file list
  and remains parked pending explicit approval to change "first payment" to
  "first successful payment."

### Lesson
The trial promise and the paid ownership promise must not collapse into one
slogan. Trial files stay on disk; permanent in-app access begins after the
first successful payment.

---

## 2026-10-16 — Public iPhone/iPad beta launch

Daniel authorized publishing the approved mobile landing-page design, a homepage announcement, public TestFlight enrollment without an email gate, and mobile support instructions. App Store Connect now has Public Beta with build 0.1.0 (7) Testing and the open invitation https://testflight.apple.com/join/S3XJrRrW. No optional enrollment limit was added, consistent with the final request for anyone to join. First Beta retains its three invited testers; build 6 was expired at Daniel's explicit request.

Files: index.html and mobile-announcement-20261016.css add the homepage entry; mobile.html plus mobile-20261016.css, mobile-base-20261016.css, mobile-fonts-20261016.css and mobile-assets/ preserve the accepted preview with a working native prerequisite dialog, TestFlight and desktop paths, free/no-card explanation, and support link. Assets are unchanged existing simulator screenshots and local fonts, not new device acceptance. support.html adds native setup, pairing troubleshooting, large-library update, offline originals, device layouts, Tailscale boundaries, and a separate browser-access explanation. sitemap.xml, functions/_middleware.js (date map only), llms.txt and llms-full.txt add the canonical mobile route and refresh modified-page dates.

Validation: five viewport widths (320/390/768/950/1440), loaded fonts/images, no horizontal overflow or JS errors, device tabs and keyboard selection, both join actions, Escape dismissal and focus return, reduced motion, homepage announcement/nav non-overlap, and support layout passed. Settled homepage and mobile/support/dialog screenshots visually inspected. Public TestFlight page opened independently and displayed GenCatalog with View in TestFlight. Required crawl freshness, HTML validator, and version-surface/live-download checks passed. Desktop version remains 5.16.95.

Design trace: reused Interface Craft Layout & Alignment and Less, but Better plus ui-resource-check: existing identity and screenshots, one lightweight announcement, one prerequisite decision, no email form or new component framework. Apple-native skills not applied to this website-only scope; app onboarding changes remain separate. The trial retention sentence follows Daniel's explicit correction in this conversation; historical desktop ownership copy elsewhere was not rewritten.

Source: fresh clone of current origin/main e51c3c1 because canonical site checkout has unrelated WIP and linked-worktree creation hit a local pack-file I/O failure. Failed worktree registration left no listed worktree; no unrelated files were altered. Prepared for publication via normal GitHub/Cloudflare Pages workflow. Post-deployment verification is recorded in the task workspace website-beta-preview/README.md and launch-verification/.

## 2026-10-16 — Simplify mobile beta qualification modal

Daniel requested exact shorter copy and no other product changes. `mobile.html` now contains only the requested eyebrow, headline, description and two existing destination actions (plus the retained close control). Removed pricing/trial/setup content. Added backdrop dismissal, previously absent from this dialog; close and native Escape/focus-return behavior remain intact. `mobile-20261016.css` removes only the two obsolete content selectors; existing width, content-driven height, padding, typography, colors, buttons and overlay are preserved. No underlying landing-page copy, images, device descriptions or app code changed. Same-day sitemap/Last-Modified values already match October 16 and require no edit.

Applied Interface Craft Less, but Better and Typography Details within the existing composition; consulted study coverage. Local Chromium exact-copy, destination, obsolete-text, close/Escape/backdrop/focus-return checks pass at 1440/390/320px, including non-dismissal on interior padding. Desktop and phone renders visually inspected; dialog naturally shrinks without a fixed height. Evidence and runnable check outside repo: ../website-beta-preview/modal-refinement/. Crawl freshness (27 routes), HTML validator, version/download checks (both artifacts 200) and git diff --check pass. Deployment verification remains a post-merge step.

## 2026-10-16 — Mobile discovery reference refresh

Daniel authorized worthwhile discovery improvements after checking supported-platform coverage. `llms.txt` now identifies the mobile beta in the opening summary and canonical platform facts, adds direct mobile/setup links, and names ChatGPT alongside GPT Image. `llms-full.txt` mirrors the product naming, adds mobile workflows and device-layout details, clarifies explicit offline copies and the sample catalog, and replaces the stale blanket review date with a dated mobile/source review. All twelve FAQ source/workflow entries remain present; capture depth is not overstated. Pricing/access terms remain unchanged. No page design or analytics collection was changed.

Verification: compared published reference files against the live FAQ and extension integration list; source coverage complete. Existing FAQ fragment targets verified in source. Crawl freshness passes all 27 routes, HTML validator passes, public desktop version/download checks pass (5.16.95, both artifacts HTTP 200), and git diff --check passes. Text-only reference files are not indexable HTML pages; sitemap dates and page middleware need no change. The mobile page already has a canonical URL, sitemap entry and homepage link. It currently lacks the Google Analytics tag present on other pages; Search Console indexing and analytics measurement are separate follow-ups. No claim of improved traffic or actual Google indexing is made. Publication verification follows merge.
