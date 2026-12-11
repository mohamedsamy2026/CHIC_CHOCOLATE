CHIC CHOCOLATE — Analytics patch
1. Copy app/ and components/ into project root, merging folders and replacing only the files in this ZIP. Back up any local edits first.
2. Append to .env.local (do not replace your file):
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-DV2PWJ3RSL
3. Add same public variable to Vercel before redeploy.
4. Google Analytics > Admin > Data streams > CHIC CHOCOLATE - Web > Enhanced measurement: turn off enhanced measurement. This implementation manually measures page_view without query parameters; disabling automatic enhanced events prevents duplication and unintended link/form capture. Leave advertising features off.
5. After deployment, open public website, accept optional analytics, visit another public page; check Realtime. Rejecting must stop tracking, and privacy page allows changing the choice. Admin not tracked. Check browser Network for requests to Google Analytics and that no personal data is present. No new packages required.
6. Search Console: Sitemaps > sitemap.xml > Submit after deployment; verify robots.txt and inspect public pages.
Source: Integrated Draft. No live browser/build or GA account tests performed in this environment. Preserve any changes you made to these files after that ZIP.
