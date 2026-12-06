# Website review board / 网站专项维护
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
| MEDIA-03 | P0 | NatGeo Crystal: original lobby and crystal imagery on same-origin site; verify Works/detail/permanent record. |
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

