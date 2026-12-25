# Affiliate program (not launched)

These four pages are kept here, outside `public/`, so they are not built or served.

To launch:

1. Move the four folders back to `public/`.
2. In `scripts/inject-chrome.mjs`, add `afiliados: 'affiliates'` and `'terminos-afiliados': 'affiliate-terms'` to `PAIRS`, and all four names to `OWN_CSS`.
3. Remove the eight affiliate redirects from `vercel.json`.
4. Restore the footer link in `src/data/content.ts`, the two lines in `public/llms.txt`, and the mentions on `/recomienda/` and `/refer/` (see the git history of this folder).
