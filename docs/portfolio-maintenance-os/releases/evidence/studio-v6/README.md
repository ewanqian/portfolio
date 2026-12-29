# PORT-01 · Studio enquiries

The previous contact page placed named artists below the enquiry links, and booking links opened individual cases. The Studio now keeps the five types of work and a team contact together. The production archive has its own index.

Compare [before](before-007-production-desktop-zh-top.jpg) with [after](final-008-production-desktop-zh-full.jpg), [mobile before](before-007-production-mobile-zh-top.jpg) with [mobile after](final-008-production-mobile-zh-full.jpg), and the additional [1400 px Chinese view](zh1400.jpg). The desktop text was shortened after reviewing isolated line endings. Mobile switches to one column. Selected screenshots accompany measurements for all samples. For static files the filename's language suffix denotes browser preference. The HTML language and filename in the URL identify the edition.

- Pinned builds 18a03b1 and 9ee2810. Local Chrome at 390, 768 and 1440 px. The Studio scope in scripts/qa-site-evidence.mjs recorded 48 original and 54 final samples, with no final failures. Six additional samples cover the newly created projects route.
- An intermediate build overlapped a tablet capture, causing three local image requests to return 404. The failed capture is retained. The complete rerun after the build finished included the same route and all three images.
- Navigation, invitation, practice and artist selection checks passed. The six static editions work without scripts. The legacy gallery bookmarks use scripts. Mobile devices, actual mail delivery, CI and deployed URLs remain separate checks.
- The graph has 48 existing warnings. Preservation, CV, Portfolio OS and public text checks passed. Roll back Studio and the project route together if needed.
