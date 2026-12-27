# PORT-01 · Regional artist selection V3

Scope covers the CV screen, invitation pages and the new selection. The screen previously linked only to the issued bilingual November documents and visual CV. Now six locales also have direct access to the artist selection. The 61 historical records, 60 selected records and both original PDFs stay intact.

## Editing

- The approved 2026 artist profile supplied the four paragraphs, page 15 artworks with captions, page 17 selection and page 18 credits. Simplified text is V20, with Hong Kong, Taiwan, English, Japanese and Korean from V21. Translations are specific to that edition. Preserve differences between performances, awards, artworks, project titles and responsibilities.
- Edit content/artist-selection.json for this publication. Every shared item has a stable key. Existing project and record IDs point at the corresponding publication where confirmed. A series may have multiple performances, so a record ID is optional. Section lists order the keys. A credit can exist without an entry and vice versa. Keep each language for a given field together. Never match by array position. Use the checked local edition importer only to prepare a new diff, then review and commit. Do not push drafts, proofs or whole books.
- Run `npm run build:selection` to regenerate the selection, invitation pages and sitemap. The existing `npm run audit:portfolio-os` check now rejects stale selection pages before the React build can overwrite them. The React build runs both HTML generators. To detect drift, use node scripts/build-artist-selection.mjs --check before building. Publish the generated HTML with its source. Local project links are relative to allow the compatibility mount. The main site, older linked case studies and the earlier print publication retain their own languages.
- The two entries with distinct historical wording retain the artist selection copy without linking to a potentially different project. The bridge introduces no new project identities, release PDFs or globally editable biography claims.
- Seven JPEGs are the artist's own credited images for NET 1, 4, 9, O3, Digitally Framed, Digital Jelly and Information Tower as used in the artist profile. Checksums are stored with each work. The performance image uses the existing Moon page, with photography acknowledged in the group credit. No other performance photos or new photo credits were imported.

## Visual evidence

Compared with a6fa2e2 at 1440, 768 and 390 pixels. Each left/right pair is the same URL, language and width. The first two pairs show the CV, followed by invitations in Simplified Chinese, Hong Kong, Taiwan, English, Japanese and Korean. The reader is new. Each reader sheet follows that same language order across three rows showing introduction, credits and artwork.

| Width | 24 pairs | 18 new pages at three positions |
|---|---|---|
| 1440 | [Links](links-1440.jpg) | [Reader](reader-1440.jpg) |
| 768 | [Links](links-768.jpg) | [Reader](reader-768.jpg) |
| 390 | [Links](links-390.jpg) | [Reader](reader-390.jpg) |

[Browser diagnostics](diagnostics.json) include image dimensions and typography. Chrome returned no horizontal overflow. Tested six no-script paths, 44 entries and 36 credits in each edition, credit-to-entry navigation, retained language anchors, nine React destinations and a 320px narrow viewport. Run scripts/qa-artist-selection.mjs with QA_ORIGIN and QA_PLAYWRIGHT. See the linked change for CI and live results. External playback and native Safari remain unverified.
