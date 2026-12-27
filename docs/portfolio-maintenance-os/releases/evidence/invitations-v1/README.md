# PORT-01 · International enquiries V1

Base 26c72eff45679c1f002e1eca43eb30010098a4e6. The candidate is the revision containing this directory. The pull request records the exact revision, hosted checks and deployment status. Roll back by reverting the source change and rebuilding the published entrypoints. Keep the stable record IDs, CV PDFs and original media.

## Chrome comparisons

Each row pairs desktop before and after at 1440 × 900, then phone before and after at 390 × 844. The screenshots represent local production builds. The six new translations and the Tokyo study have no old page to compare. The spatial sheet also checks raw HTML as served at the repository root.

- [First screens EN](entry-en.jpg) and [ZH](entry-zh.jpg) cover the home page, commissions, @onefive and archive in that order.
- [Works EN](works-en.jpg) and [ZH](works-zh.jpg) cover VAOE, Drop Flow and TIMER. Bilingual pages use the same text in both locales.
- [Project records EN](records-en.jpg) and [ZH](records-zh.jpg) show Illusion Resonance, CAN Festival, West Bund, VR Play, Shanhai Fusheng 2 and Semicolon C.
- [Spaceport and Tokyo](spatial.jpg) shows two complete pages. [Desktop](invite-1440.jpg) and [mobile](invite-390.jpg) cover Simplified Chinese, English, Japanese, Korean, Hong Kong and Taiwan in reading order.
- [Measurements](diagnostics.json) include heading styles, page heights and image dimensions. Measurements for older pages reflect their original loading and layout issues.

## Findings and scope

| ID | Priority | Change and result | Source |
| --- | --- | --- | --- |
| INT-01 | High | The first screen lacked a direct booking route. The new link opens personal and collective enquiries with separate subjects. English mobile commissions shortened from 16,366 to 4,853 CSS pixels. A full archive remains linked. | Home.jsx, Production.jsx |
| INT-02 | High | The old English Drop Flow heading was above the mobile viewport. It now follows an unobstructed image. TIMER now opens on an actual still with a keyboard-operated player and a separate video link. | works/drop-flow.html, works/timer.html |
| INT-03 | High | The dates on two show records had been transposed. Osaka Underground and Tokyo Overground now have separate links alongside ChocoLove. Project records include bilingual role descriptions. | database/works.json, works/onefive-semicolonc.html, content/web-edition.json |
| INT-04 | Medium | Separate digital spaces from the exhibition record and retain the four exhibition units. Show the artist’s digital self-portrait at a smaller scale. Display finished Tokyo point cloud images at their original aspect ratio. | works/vaoe.html, works/field-studies-tokyo/ |
| INT-05 | Medium | Static invitations work without application scripts. The original locale switch and long-form record links remain available. | content/invitations.json, scripts/build-invitations.mjs |

Local review covered layout, headline visibility, hierarchy, framing, link destinations, team and artist distinction and version credits. Corrected the hero overlaps, repeated prototype image, version sequence and missing image context. The invitation tests exercise website navigation and draft subjects without sending mail. Playback on third-party platforms is outside the test. Run scripts/qa-invitations.mjs with QA_ORIGIN and the same Playwright environment as scripts/qa-portfolio-navigation.mjs.

The production build, ten navigation cases, six script-free invitations, two interaction paths, 213 local route checks, 14 archive preservation rules, CV, media identity and Atlas checks passed. Existing graph warnings and credit/permission flags are separate reviews. Public-boundary and memory scans have pre-existing findings in the base content and historical compiled scripts. No private archival exports are included.
