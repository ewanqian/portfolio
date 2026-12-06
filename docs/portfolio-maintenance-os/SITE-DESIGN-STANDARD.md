# Website Design Standard / 全站视觉与阅读标准
Draft R0.1 · 2026-12-06 · scope: ewanqian.site · Owner: Ewan Qian

本标准是现有 Portfolio OS 的展示层补充，不创建第二套事实库，不覆盖作品、署名、文章或正式 CV 数据。先建立实际浏览器截图基线，再以可回滚 PR 逐类改进。这里的尺寸是待样张验证的候选标准，不是宣称已全站实现。

## 1. 设计原则
- 作品是主体，网站是目录与阅读工具。首页以真实、单张高清作品图为主要内容。不得使用拼图充当封面、将低清图放大、改变原始画幅或用其他项目图片兜底。
- 导航、元数据、章节标签和链接统一；中英文共享信息层级、栅格、留白、字重，不要求不同媒介具有完全相同的构图。
- 黑/灰白两类阅读背景可保留。禁止随机更换字体、以大字号代替层级、无意义徽章/标签、装饰边框和卡片堆叠。作品自身的视觉、互动实验和图表可以有独立表达，外围导航、说明、出处须一致。
- 同一角色、署名、作品名和 CV 事实使用既有稳定 ID。当前 About 只在首页；旧 profile 路由跳转，不恢复长篇个人介绍。

## 2. Candidate typography / 排版标尺
| Semantic role | Desktop | Mobile | Weight / leading |
|---|---:|---:|---|
| Site name / nav | 14 / 13px | 14 / 15px | 500 / 400, 1.5 |
| Page H1 | 36–44px | 28–32px | 500, 1.25 |
| Section H2 | 22–28px | 20–24px | 500, 1.35 |
| Work/article index title | 19–22px | 18–20px | 500, 1.4 |
| Long-form reading text | 16–17px | 15–16px | 400, 1.75–1.9 |
| CV record / general UI | 15px | 14–15px | 400, 1.6–1.75 |
| Date, role, caption, source | 13px | 12–13px | 400, 1.5–1.65 |

One bilingual sans-serif family per role; current IBM Plex Sans / Noto Sans SC are the candidate base, system fallbacks must remain usable. Mono for code/data only, not ordinary navigation. Use 400/500 as primary weights and 600 only for meaningful emphasis. Chinese paragraph text avoids Latin negative letter spacing. Paragraph reading measure approximately 62–72 Latin characters or 32–42 CJK characters, adjusted to actual text. Consistent title hierarchy, no empty heading. Contrast target WCAG AA (4.5:1 normal / 3:1 large), visible keyboard focus, and touch targets approximately 44px for primary actions.

## 3. Layout tokens
- Shared container max 1440px; page gutters clamp(20px, 4vw, 64px); 8px spacing increments as a guide (12/16/24/32/48/64).
- Primary top navigation, 60px desktop / 56px mobile target; account for sticky nav in heading anchors and page start.
- Work galleries use two or three columns as appropriate; narrow mobile single column. Source image ratio is intrinsic, not forcibly cropped to fit a card. Full-width art may deliberately differ.
- Articles: one readable main column with max-width about 740–780px, optional supporting aside/figures; avoid text competing with sidebar; use scrollable code/table containers without horizontal page overflow. Show heading, date, status, body, figures, references; no generic "Reading mode" panel without meaningful controls. Preserve article body/figure semantics, and genuine diagrams. No fake translations.
- CV: compact chronological rows, aligned year/description, consistent section headings, modest portrait and PDF links; remove duplicated controls where appropriate without breaking language switch. Keep November released PDF unchanged unless a distinct CV release is approved and regenerated.
- Header/footer, buttons/text links, labels, caption styles and spacing should reuse tokens/components rather than additional competing CSS files. Migrate in bounded rounds and delete proven obsolete rules after screenshots.

## 4. Page types and exceptions
| Family | Acceptance emphasis |
|---|---|
| Home / Works | Current works first, correct image/credit, no montage, consistent captions |
| Writing index | Readable title/date/type, clear published vs research; no huge intro or repeated cards |
| Writing article / reader | Readable text, hierarchy, intact figures, tables/code, references, language honestly labeled |
| CV screen / CV index / print | Same selected record facts; consistent screen styles; preserve PDF hashes / print design |
| Artwork / production detail | Actual imagery, native aspect, title, venue/role/credits, return path |
| Archive / Atlas / Timeline / Cabinet / permanent records | Compact searchable, stable IDs and URLs, dates/source links, no exaggerated visual hierarchy |
| Workshops / Music / Apps / Gaussian scenes | Appropriate media/player/demo; consistent outer shell and context |
| Historical runtime / fullscreen interactive art | Explicit exceptions for the artwork canvas, not a mandate to visually restyle the work |

## 5. Evidence gates
Each UI change has a stable finding ID, URL, viewport/language, observed screenshot, severity, acceptance condition, source file and commit. The same route/viewport/language before and after must be rendered in a real browser. Before is a pinned base checkout or explicitly identified production observation; never a generated mockup. Capture first fold and full page where feasible; long documents get top/middle/end images with scroll offsets and a clearly marked coverage limit. Save image dimensions, computed type, main headings, images and runtime failures; never infer visual success from HTTP 200, screenshot file creation or npm build.
- Core: 1440×900 and 390×844, zh/en; tablet 768px for relevant changed layouts. Every canonical sitemap URL and public routed writing/workshop enters inventory; distinct legacy pages tracked separately; compatibility aliases tested without counting duplicates. Report external destinations, unlinked historical assets, unsupported hardware and missing screenshots as separate coverage limitations.
- Aesthetic gate: review actual contact sheets/screenshots; assess hierarchy, image quality, rhythm, alignment, text readability and content integrity. A machine-only pass is "technical pass / human visual review pending".
- Before/after screenshots and JSON report linked to PR; no approval based on prose alone. CI captures are evidence, not a substitute for inspecting them. Archive failure screenshots too. Browser console errors, missing image/heading, unintended redirect, overflow and visible 404/placeholder are findings. No invented before images.
- Run existing graph, preservation, CV, build and post-deploy checks. Don't alter their expected data merely to turn a test green. Preserve previous stable release and rollback commit. Do not merge changes until technical and scoped visual acceptance are recorded. Confirm actual deployed route after release.
