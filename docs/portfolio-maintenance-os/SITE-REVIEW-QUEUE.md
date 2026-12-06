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
| MEDIA-02 | P0 blocked | No Further Input Required: actual owner-supplied Inclusion exhibition photo, preserve watermark and ratio. Original attachments located but not yet transferred into GitHub. Title-only cover is temporary and not accepted. |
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
