# Personal Atlas and invitations · V2

Base c483aa2bc48730f991b1ebcc0119ed6b20ebfcfa. Both builds ran in Chrome from the root of their compiled deployment, at 1440 × 900, 768 × 1024 and 390 × 844 in Chinese and English. [Measurements](diagnostics.json) contain 102 pairs and 12 new views. No horizontal page overflow, local HTTP errors or page exceptions in those captures. The route for each anchor is identical across the pair. The base site ignored the three new anchors. The small browser samples exclude external playback.

Each row shows desktop before / after followed by mobile before / after. Tablet sheets read across in adjacent pairs. New pages show desktop, tablet, mobile. The files keep the page aspect ratio.

| Review | 中文 | English |
| --- | --- | --- |
| Home, Atlas, production, studio | [Entry](entry-zh.jpg) | [Entry](entry-en.jpg) |
| Live, exhibitions, works, archive | [Reading](reading-zh.jpg) | [Reading](reading-en.jpg) |
| Film, two project records and two CV entries | [Records](records-zh.jpg) | [Records](records-en.jpg) |
| Search, static index, timeline, compatibility Atlas | [Index](index-zh.jpg) | [Index](index-en.jpg) |
| Home, complete page | [Sequence](sequence-zh.jpg) | [Sequence](sequence-en.jpg) |
| Tablet in the same group order | [Tablet](tablet-zh.jpg) | [Tablet](tablet-en.jpg) |
| HERO DOME and Ether Fragment | [Features](new-zh.jpg) | [Features](new-en.jpg) |

## Review decisions

- Atlas uses five lines and 22 year clusters. The densest cell becomes individual entries with zoom. At full expansion 163 dated entries are selectable. The index keeps eight undated entries, with 171 items and 276 connections overall. Drag, pinch, keyboard, filter, reset and history were exercised from 320 to 1440 pixels.
- The first two works retain their original order. Live series and spatial commissions now precede the writing. Three essays open the list. Five remain expandable. Visitors can jump directly to performance, studio or exhibition examples. In the 1440 px Chinese sample the initial local transfer fell from 3.51 to 2.32 MB with optimised home images. The original image links remain unchanged.
- The Ningbo opening uses the 00:40 MRI still. The Shanghai audience recording stays separate. The exhibition record uses the artist’s image and the West Bund mark. HERO DOME shows four original scene frames. Venue production and live VJ credits are distinct. The performance documentation and third-party test photos are excluded.
- The editions of Drop Flow carry separate personnel and video links. Five existing React features and one exhibition feature now have explicit registry routes. The 52 project IDs, 61 CV entries and issued PDFs remain intact.

## Verification

Local production build, site evidence home shard, navigation (ten locale and width combinations), invitations, practice smoke, portfolio OS, graph, preservation, media, Atlas, PDF, release consistency and 213 local responses passed. The public wording scan still flags 43 source matches. The memory scan still flags 148 legacy compiled files. Both sets match the base after line numbers are removed. The media review still has 56 attribution and permission items. No rights grant is inferred from the automated checks.

Re-run scripts/qa-practice.mjs with QA_ORIGIN set to the preview, then to the custom domain. Verify the three anchors, two feature pages, per-frame proportions and Atlas zoom after propagation. Attach CI and post-deploy results to the release review. Safari, video service availability and rights review are separate checks.

The first CI run correctly rejected the small homepage renditions. Five covers now use 1280 px sources at the same aspect ratios. The unmodified homepage quality check passed on both screen sizes after the change.
