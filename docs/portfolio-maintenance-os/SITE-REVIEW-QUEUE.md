# Website review board / 网站专项维护

## PORT-01 · Regional project credits V32

[Desktop and mobile checks](releases/evidence/credits-v32/) · Six editions, 45 entries. Zhoushan is VJ content production. Keep the work and archive summaries aligned when rebuilding. Studio #182 passed CI and the deployed Chinese desktop and English mobile enquiry routes were verified. Check V32 on the published selection after merge. The legacy November print snapshots remain separate.

## PORT-01 · Studio enquiries V6

[Chrome captures and diagnostics](releases/evidence/studio-v6/) · Studio shows five commission types and separate team enquiries. Cases and field studies are under /#/projects. Old links still work. Shared rendering uses content/invitations.json, react/src/pages/Studio.jsx and scripts/build-invitations.mjs. Run the React build and scripts/qa-invitations.mjs against it. Check the release PR for CI and repeat on the deployed domain. Mail delivery remains untested.

## PORT-01 · Homepage rehearsal V5

[Before and after](releases/evidence/rehearsal-v5/) · First fold in Chinese and English at 390 and 1440 px. The personal homepage opens with a silent four-second preview and a 12-second player. Both edges of the footage remain visible. The ten work entries, credits and CV links stay in place. No new work attribution. Revert the rehearsal component, its styles and media together to roll back.

Local Chrome playback, seeking, keyboard return, reduced motion and all five language labels checked. The first dev capture lacked a static works mount. With that mount restored the baseline and built page both passed. See the release PR for CI and production status. Physical mobile devices remain untested.

## 2026-12-29 · PORT-01 · CV reading V4

The release branch uses the CV reading sequence on the homepage, separates Drop Flow presentations, and connects the six regional readers to credits and permanent records. The opening film has three stills. The Spaceport feature includes the avatar and Balloon Live Space. The Ersha feature uses architectural scans and separate film and reconstruction credits. Existing released PDFs remain unchanged.

Release scope differs from the design preview. Eleven additional registry covers and the location photographs remain outside this release. Use the existing four-moon, TITAN and Hangzhou performance assets. Local checks include the 10 home works at 390 and 1440 px, both CV entry paths, registration and preservation, and public text on changed pages. See the PR for pinned screenshot pairs, coverage, CI and deployment status. Check ewanqian.site and its shared assets after the generated root update.

## 2026-12-28 · PORT-01 · Regional artist selection V3

[Reader and screen comparison](releases/evidence/cv-selection-v3/). Six regional editions share a keyed selection with 44 entries, 36 credits and five digital works. See content/artist-selection.json, scripts/build-artist-selection.mjs and scripts/qa-artist-selection.mjs. Keep the November release separate. Reconcile the Hamburg and Migu source wording before adding those two case links. Existing media review and full-site localisation remain open. Check the PR for CI and live status.

## 2026-12-28 · PORT-01 · Personal Atlas and invitations V2

[Visual review and measurements](releases/evidence/atlas-v2/). Five zoomable tracks, 171 entries, three booking paths, two new artist features, linked film and exhibition records. Home keeps the eight covers ahead of writing. See scripts/qa-practice.mjs and scripts/qa-portfolio-navigation.mjs. Follow the PR for CI and live checks. Next review covers the remaining 28 unlinked project entries, 23 missing covers and outstanding media permissions. Keep the issued CV intact.

## 2026-12-28 · PORT-01 · International enquiries V1

[Review, paired screens and measurements](releases/evidence/invitations-v1/). INT-01 through INT-05 cover bookings, multilingual invitations, individual project credits, performance layouts, VAOE and Tokyo field scans. Build and scoped visual review completed locally. PR #176 passed all 228 comparison samples. Production review found that a fallback returned HTML at the sitemap URL and email protection required scripts. INT-06 copies the existing sitemap and crawler policy into the deployment and preserves the public contact anchors without scripts. The generated markup differs only in delivery comments. Run scripts/qa-invitations.mjs on the custom domain after publication. Retain the prior CV publication and outstanding media attribution review.

## PORT-01 · R10 · Atlas chronology and entry hierarchy

Scope is the Atlas reader and its compatibility path. The earlier circular image layout obscured labels and hid chronology. Replaced it with a year axis, linked marks and a typeset entry. The three alternate views share the same IDs and filters. Editorial paths may cross and continue through undated entries. The graphic leaves those entries off the axis. Dates within a column are not encoded as positions.

Compared the 89efdb0 build to the candidate at 390, 768 and 1440 pixels in both language settings. Checked nine states per size and setting, including scan, CV, short and long titles and entries with no image. Inspection caught an abbreviated date and crowded mobile titles. Fixed both before the last capture. All 54 final samples have screenshots, title and image diagnostics and no failed image loads, horizontal overflow or page exceptions. Direct links, zoom, filtering, pagination, image enlargement and related reading passed locally. Historical graph warnings remain at 57. Pinned workflow evidence, preview review and post-deploy checks belong on the pull request.

## PORT-01 · R09 · Visual archive

Changed paths are works/atlas.html, works/timeline.html and /#/cv. Desktop, tablet and mobile rendered in both language settings against b7f2ad5. Old Atlas and timeline had no thumbnails. The Atlas now covers 171 records and five lines with 276 distinct edges. Initial inspection found an undecodable Hangzhou source. Replaced it with the event photograph in shared-project-media. Checked camera controls, route stepping, scan links, chronology filters, search, zoom, deep links, image dialog and CV to TITAN. 33 CV image references include 26 marked project references. The 28 other records keep a category marker. Remaining graph advisories and credit reviews are unchanged. Verify published routes after merge.

## 2026-12-16 · PORT-01 · Reading and live documentation

R08 links the Moon review, Works & Notes, BPM, REACTOR, the TITAN tests and the longer About text. Checked desktop, tablet and phone in both navigation languages against 9aecb6f. The two new article paths previously redirected to the index. The writing harness returned 102 samples with no failed samples. Reviewed the article layouts, album controls, full text and mobile credits. The local comparison includes 11 paths, both builds and three widths. Check the public site after deployment. External platform playback and the remaining historical graph warnings are independent follow-ups.

Kickoff · 2026-12-06 · baseline source 9ee1c8c38477a904c4f560d563a8366b32c881ba
Parent manager: [Issue #93](https://github.com/ewanqian/portfolio/issues/93). These are workflow responsibilities, not a claim that separate people/agents attended a real meeting.

## Kickoff decision
PM owns priorities, scope and evidence gate; design reviewer owns tokens, composition and bilingual layout; frontend engineer owns shared shell and component/CSS migration; content editor owns facts, credit, current copy and publication boundaries; QA reviewer owns independent browser evidence, regression and post-deploy verification. The owner decides disputed visual choices. No redesign of art or rewriting of author content without explicit scope.

## Source-level findings (not screenshot-confirmed yet)
| ID | Severity | Source | Observation / acceptance |
|---|---|---|---|
| WEB-001 | P0 | scripts/audit-portfolio-browser.mjs | Existing live audit lists six routes; Writing list/detail absent. Inventory public canonical routes, capture real screenshots for each and distinguish historical/aliases. |
| WEB-002 | P1 | react/src/styles/writing-index.css | H1 max 5.8rem (~93px) / 650-weight section titles vs homepage ~38px and 500-weight. Establish common typographic scale; verify actual rendered fonts and spacing. |
| WEB-003 | P1 | react/src/styles/writing-detail.css; markdown-reader.css; reactor-bpm.css | Writing title max 5.8rem, heading line height .98; independent reader/diagram styles, large H2/H3. Check long text, figures, table/code and real article mobile behavior; do not rewrite text. |
| WEB-004 | P1 | react/src/pages/CV.css; react/src/pages/CV.jsx | CV H1 up to 80px; separate language selector, sticky index top 32px vs 60px global nav. Compare actual screen/print paths and language behavior. Keep official PDF version. |
| WEB-005 | P1 | react/src/App.jsx | Multiple global/navigation/home/editorial CSS layers. Assess computed rules and migrate common tokens with regression screenshots; no wholesale restyle. |
| WEB-006 | P1 | works/*.html; works/projects/*; works/records/*; works/atlas/* | Standalone/generated pages differ from React shared shell; inventory and test distinct template families. No deletion of archived URLs. |
| WEB-007 | P1 | react/src/pages/Workshops.jsx | Separate headline scale/layout and metadata. Compare to writing reader and artwork details. |
| WEB-008 | P1 | live website | Prior home review noted montage and hotlink failures. Recheck actual deployed images and missing exhibition asset. Do not replace unrelated art. |

## 2026-12-06 owner feedback — mandatory priority

| ID | Priority | Acceptance |
|---|---|---|
| MEDIA-01 | P0 | China AI Gala: personally contributed robotic imagery and mechanical-arm visuals, local original images, no other contributor's frame; verify homepage, Works, detail, permanent record. |
| MEDIA-02 | P0 candidate restored | Both original owner-supplied exhibition photographs recovered; cover and gallery patched. Verify actual screenshots and deployment; title-only cover not accepted. |
| MEDIA-03 | P0 · attribution correction 2026-12-27 | [Crystal Landscape](../../projects/natgeo-crystal-2026.md). The current lobby and pink landscape are team assets, excluded from personal render selection. Check reuse permission for the artist’s quartz renders, then inspect Works, detail, permanent record and Atlas in both languages and viewport sizes. Retain existing URLs. |
| MEDIA-04 | P0 | Owner rejected Observation and Symbiosis, Pingshan, Workshop images; suppress wrong assignments, preserve history, recover correct distinct images if verified. |
| IA-01 | P0 | Archive chronological within each section; no duplicated exact record ID; presentation variants retained; One Glance, Ten Thousand has Anchang Light Art Season context. |
| IA-02 | P1 | Home: 3:2 uniform display boxes with contain (no cropping), concrete research titles; inspect actual screenshots. |
| QA-09 | P1 | Recheck generated routes, historical aliases, unrelated missing images, CSS hierarchy and CV after the P0 defects. |

Candidate R03A is in branch fix/site-r03-media-identity-and-index; current technical and visual acceptance pending. Do not close MEDIA-02 until real image is published. Continue independently when blocked, without reintroducing rejected assets.

## Work queue
- R00 / P0 CAPTURED — production baseline run 47641314305: 241 route paths / 560 samples / 1,145 screenshots (49 anomalous samples, including redirect candidates); overall aesthetic review remains incomplete. Evidence harness enumerates sitemap, concrete React routes, current writing/workshop content and distinct works HTML; report actual screenshot coverage/failures. Keep actual source timestamps and browser viewport. No visual redesign in this audit-only round.
- R01 / P0 ACTIVE — reviewed eight actual R00 writing first-fold screenshots; candidate implementation and same-revision screenshot acceptance pending. See handoffs/2026-12-06-r01-writing-editorial.md. — align Writing index and standard article header/readability. Select 2–3 concrete articles including one with figures/table. Compare same URLs before/after, check both languages and mobile.
- R02 / P1 — CV screen and standalone archive entry; language and sticky nav, preserve data/PDF.
- R03 / P1 — consolidate home/works/header/footer CSS, all artwork cards and media provenance; inspect screenshot evidence.
- R04 / P1 — project detail, archive, record, Atlas/Timeline/Cabinet templates; fix template families, then repeat site scan.
- R05 / P1 — workshop, music, apps, legacy/public interactive shell and exceptions.
- HOLD — unrelated new projects, aesthetic changes to actual artworks, unapproved CV fact/award modifications, deleting legacy routes, mass rewrite of articles.

## Every round (must record)
Date and owner role; base SHA + PR/head SHA; exact routes/finding IDs; observed before screenshot paths; decisions and scoped patch; same-format after screenshots; measured differences, screenshots reviewed vs not reviewed; build/browser checks; blockers; production verification or pending; rollback path; next gate. No screenshot means not visually accepted. Use existing PM and START-HERE; keep work-in-progress state explicit.

## R03A review checkpoint — 2026-12-06

- Main `79558f359f56d4f4093afa90c7debdf752495b46`; reviewed candidate `f1f2094ad5948018fc6459f90f28846de66b318a` in [PR #168](https://github.com/ewanqian/portfolio/pull/168). [Matched screenshot run 47651336447](https://github.com/ewanqian/portfolio/actions/runs/47651336447): all 3 artifacts downloaded, 16 routes / 69 samples / 150 images per revision; failed samples 33 → 3. Actually examined 16 paired Chinese desktop first folds, Chinese desktop homepage full-page pair, and Chinese/English mobile first-fold pairs for Home, Works and robot/crystal detail. Other views captured but not individually reviewed. These are pinned local builds, not live deployment.
- AI Gala mechanical-arm frame and Crystal lobby imagery visually present; galleries have real source imagery. Wrong Observation and Symbiosis cover no longer renders on inspected static pages. Homepage desktop 646×431 and 426×284 boxes, source images contain; research titles now more descriptive. Remaining gallery crop, image provenance/redistribution and full locale/viewport checks stay open.
- The three remaining browser failures are the same NFIR historical development board at desktop/mobile/tablet. Original PNG exists in repo (blob `6c2179b35c9e53e7c19a2f10587fc19fae57bccb`, 51,827 bytes) and was visually inspected as the six-state Processing experiment, NOT Inclusion exhibition photography. Both build copy scripts previously omitted this exact public path. Candidate patch allowlists just that file, preserves old URL, mirrors compatibility path in React, and compares copied bytes to source. Full build and new screenshots pending at the new head; no claim of browser or production pass.
- MEDIA-02 remains P0 blocked: no verified Inclusion event photo transferred; home title panel still not acceptable. IA-01 only year-descending then title (not exact event chronology); need verified date/month for each supported ID, preserve uncertainty for undated records. R03A not approved to merge; continue on existing PR, avoid duplicate branch. No CV PDF/article/credit changes in this follow-up.

| Finding | Gate |
|---|---|
| MEDIA-01/03 | Candidate visibly improved in sampled routes; verify source rights and remaining screenshots, no deployment acceptance. |
| MEDIA-02 | P0 blocked on real event photos; distinct P0 historical-board copy fix awaiting new CI. |
| MEDIA-04 | Wrong cover suppression seen; verified replacements remain open. |
| IA-01 | Partial: year order and ID de-duplication, not exact date sort. |
| IA-02 | Desktop homepage frame and research titles reviewed; full cross-device visual QA pending. |

## 2026-12-06 · R03B — Inclusion original photographs recovered

- Base candidate `e8256875964d3d490a90e8ca9d4580381a709b72`, existing PR #168. Previous build, graph, home QA and screenshot runs 47652997992/47652997991/47652998004/47652998012 succeeded; new candidate requires new actual visual review.
- MEDIA-02: both owner-supplied original photos visually inspected and recovered as Git blobs: landscape 1080×720 / 65002 bytes / `9b9eacbb99f25032620ce122db712375d80e6416`; portrait 1080×1620 / 72216 bytes / `5fa6b377f576a3e92efeb0f4f4842793f0a866e2`. Original watermarks and aspect retained; no AI substitute. Local paths /assets/projects/no-further-input-required/inclusion-landscape.webp and /assets/projects/no-further-input-required/inclusion-portrait.webp. Artist explicitly requests portfolio display; individual photographer and wider redistribution permission not independently verified. Curator source https://semicolonc.art/event/inclusion2026/no-further-input/.
- Restore cover in canonical content and archive register, add exhibition gallery before long text, preserve development capture and old URLs; tighten homepage QA to reject title placeholder and require exact source dimensions. No CV PDF, article text, factual identity or credits changed.
- Status: source patch only; CI, screenshot inspection on same routes/viewports, production validation and intra-year chronology still pending. Do not merge before visual acceptance. Rollback by reverting this scoped commit; keep original photos in history.


## 2026-12-07 · R03C — preserve gallery frames and source-backed chronology

- Main `79558f359f56d4f4093afa90c7debdf752495b46`, R03B candidate `65fe2e01bc673f10146333ce51e1fdf1c661fd87`, existing [PR #168](https://github.com/ewanqian/portfolio/pull/168). All four prior CI runs succeeded; [R03B screenshot evidence](https://github.com/ewanqian/portfolio/actions/runs/47658705516), 16 routes / 69 samples / 300 before+after images, 33 → 0 diagnostic anomalies. Previous round visually reviewed key home, Inclusion and zh desktop/mobile sheets; not a full visual approval of all locales/widths. The four project-gallery frames remained cropped (object-fit cover).
- MEDIA-01/03: scoped 16:9 contain gallery boxes on China AI Gala and NatGeo Crystal only. Preserve all source image bytes, titles and credits; no new assets. Existing galleries elsewhere unchanged. QA now records gallery membership and checks both frames on these exact routes.
- IA-01: direct stable-ID year/month facts from database/works.json projected at build time; 41 dated source objects, 22/52 static registry entries have matching terminal-year month. React work, production and archive lists plus static project index sort by year then verified month; unknown months follow dated records within the same year, then title. No inferred alias dates, no fake dates, no changed visible fact text. Presentation nodes without exact matching ID remain year-only. Research/writing/workshop chronology and crosswalk review remain open. Browser diagnostics check order in React archive sections.
- Scope: source change only, new CI and actual same-route visual review pending. R03B previous evidence is baseline, not proof of R03C. No merge before reviewing new screenshots. No article text, CV/PDF, image bytes or historical URLs changed. Rollback: revert scoped commit. Next: compare gallery full-page screenshots, test chronology, confirm deployed routes after merge; separately resolve remaining correct images and typography.

## 2026-12-15 · Integrated portfolio review · [#170](https://github.com/ewanqian/portfolio/pull/170)

Owner role — portfolio maintenance, #93. Base `79558f3`, reader `c5f9291`, reviewed tree `2bad455`. This update supersedes the status descriptions in earlier dated R03 and R05 notes. It does not change the formal CV selection, historical project URLs, or article bodies.

| Area | Checked on the candidate | Open |
| --- | --- | --- |
| WEB-001 / 006 | Inventory covers 241 paths. Fixed the 41 Atlas timeline links in the generator and pages, shipped the linked poster index, and removed stale duplicate cover sections from 16 records. Restored local runtime paths and corrected first-frame and shader errors in the historical visuals. | External sites, audio/video playback, XR hardware and post-release production. |
| WEB-002 / 003 | Preserved #167 and surfaced writing in the header and home. Article bodies untouched. | Individual long-form review beyond sampled sections. |
| WEB-004 | Desktop CV H1 72 → 44 px. One shared language switch. Both prefixes, three widths, two languages and 60 rows per selection. PDF hashes verified. | No new PDF release. |
| WEB-005 / 008 | Two original 3:2 photographs lead. The eight works remain. Desktop section rail, compact tablet/phone directory, three-column earlier and production groups. China AI Gala and Crystal use project-specific local images with contained gallery frames. Rejected Observation covers removed from related pages as well. | 23 projects without covers, 34 without dedicated editorial pages. Review ledger still has 57 credit or usage items. Six ERSHA detail images depend on the team site. |
| WEB-007 | Workshops H1 92 → 44 px at 1440. Public dates and teaching materials lead. Two detail routes retain source access. | Preserve separate historical teaching URLs. |
| IA-01 / 02 | Archive mobile zh document height 55,088 → 12,180 CSS px. 52 registered IDs and 28 additional records. No inferred date precision. Follow-up normalizes filter facets across work, node and historical formats. | Distinct versions stay separate. Check every filter when adding a record. |

Evidence for `2bad455` — [matched screenshots](https://github.com/ewanqian/portfolio/actions/runs/49547012849) in site-before-after-0/1/2, [home, profile and CV](https://github.com/ewanqian/portfolio/actions/runs/49547012748), [graph](https://github.com/ewanqian/portfolio/actions/runs/49547012872) and [build](https://github.com/ewanqian/portfolio/actions/runs/49547012786) passed. For later changes, consult the current PR checks separately.

Local QA used the inventory from scripts/qa-site-evidence.mjs, system CJK fonts, local Chromium and a static build server. The local adapter collected same-origin links, restricted outside hosts and media, and ran the supplemental tablet pass. Desktop 1440 × 900 and phone 390 × 844 covered all paths, zh/en on routed pages, static pages in their actual language. Tablet 768 × 900 covered 46 paths. Before and after totals were 645 samples each, 1,325 and 1,321 captures. Reviewed home, works, workshops, productions, writing, apps, CV, archive and representative detail pages, including full galleries. The rest are diagnostics, not individual aesthetic approvals. Base flagged 55 desktop/phone samples including remote image dependencies and expected standalone redirects. The candidate validated redirect targets explicitly. No remaining flagged samples under these conditions. No Safari, full accessibility or production sign-off.

The rebuilt baseline and reader both produce 44 advisory public wording matches. Keep the historical content and the check intact for editorial review. Main remains the rollback point. Revert the integrated PR if it is released and a regression is observed, then verify the published root and compatibility pages again.

### #170 · Exhibition filter and presentation grouping
At `f10e8a3` the online preview showed the correct 2023 West Bund and 2025 Pingshan results after selecting Exhibition. It also exposed duplicate headings for Pingshan and the Hangzhou Biennale. Those two work records explicitly link their matching same-year presentation in the source. Show the presentation notes inside their corresponding rows, preserving both IDs, summaries and source links. 80 source IDs now occupy 78 rows (52 projects and 26 other rows). All category results together must cover each of the 80 source IDs once. No other title-based merging.

## 2026-12-16 · Reader checkpoint · not published

The old Performance Archive selected just 01, 05, 06 and 08. The nine video covers now use the April sequence 01–09. Keep Phantom explicitly credited to the separate CAN event. The nine original screenshots are 01–08 and 10. Keep Aurora as a still only. Confirm selection with the artist. The local reader build verifies these covers and checks same-site file existence. Link existence does not prove playback, fragment position, translation, or artwork ownership.

Local preview against a297ee8, Chromium 143 at 390 and 1440. 13 primary paths and 6 compatibility paths each, including React, static TITAN, original Kashiwa alias, permanent project, CV and Atlas links. Shared navigation or footer in 175 works documents per prefix. No exhaustive visual acceptance, no production verification. Keep print and runtime interfaces outside the reader migration. Retain the previous review branch for comparison. No automated merge.

## 2026-12-16 · PORT-01 · R07 first release

Cross-check the actual menu definitions for Atlas, not a string literal in Header/Footer. Artist portrait source is the preserved 1290-square original in docs/bio/photo-ingest-2026-11-06.md. Only render the six A001 captures within labelled development documentation. Editorial titles, short credits and framing are distinct from the CV and master registry. CMS intake is local-only. Preserve independent language and exhibit credits.

Local comparison to 58a7782: 390/768/1440 px, including home/About, detail, project and CV templates. The production build checked 524 HTML outputs, same-site file references and root plus legacy TITAN gallery order. Navigation suite at five widths and both languages checked archive coverage, menus, contact and chapter navigation. External playback, rights review and production validation remain separate. Rollback target is the previous deployed revision 79558f3; never force-push.
