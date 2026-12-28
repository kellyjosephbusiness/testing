# Photos

| What | Where |
| --- | --- |
| The photo files and one list of credits and descriptions | `public/sites/best-senior-living/stock/` and its `CREDITS.json` |
| Which photo goes on which page, care type and guide | `src/components/sites/best-senior-living/photos.ts` |
| Automatic check | `npm run photos` (also runs before every build) |
| Public credits page | `/photo-credits`, built from `CREDITS.json` |

## Add or replace a photo

1. Save a landscape JPEG in the `stock` folder: at least 1,200px wide (1,600 is best) and under 600 KB. Use a new file name when replacing one, so visitors don't see an old saved copy.
2. Add its entry to `CREDITS.json`: file, source page, photographer, license and a plain description.
3. Point a page or guide at it in `photos.ts`.
4. Run `npm run photos`.

## Community photos

Each listing can show its community's own photos. They belong to the community or its photographer, so each one needs a yes first.

1. `node scripts/community-photos/collect.mjs` copies candidates from the communities' own websites into `temp/community-photos/`, which is never committed or deployed. It skips sites that ask automated tools to stay out and anything under 1,000px wide.
2. Open `temp/community-photos/review.html` and choose the good ones.
3. Send the community the request in `docs/photo-permission-email.md`.
4. After a yes, run `scripts/community-photos/publish.mjs` (usage is at the top of the file). It copies the chosen photos onto the listing and records who agreed in `private/photo-permissions.json`. Back that folder up; git ignores it.
5. Run `npm run photos`, then commit.

The first photos were added on 2026-12-28 after the site owner said the communities had agreed. That is the date in `community-photos.json`. Add the name, date and written proof for each one to `private/photo-permissions.json`.

On 2026-12-28 a second batch was added from the chains' own websites (Brookdale, Life Care Centers, PruittHealth, Sunrise, Cogir, Belmont Village, The Bristal, Arden Courts, Aegis, Merrill Gardens and others) and from independent communities' sites. Each page was matched to a listing by street address and ZIP, or by name and city. Photos were screened for people, logos and graphics, then checked by eye. The site owner said everybody agreed; there is no written proof on file yet, and `private/photo-permissions.json` says so for each listing.

Leave out photos where residents, visitors or staff can be recognized, unless those people have agreed too.

To take photos down, delete the community's entry from `data/listings/site/community-photos.json` and its folder in `public/sites/best-senior-living/communities/`.

## Guide graphics

Guides about costs, contracts and comparisons use graphics drawn by `scripts/make-guide-art.mjs`. Edit that file and run it to change them.

## Rules

- Use only photos with a license that allows commercial use, or photos the owner gave us permission to use.
- Stock photos show general scenes. Never use one as a picture of a specific listing, or beside a review or quote.
- Listings show illustrations, labelled as such, until the community sends its own photos.
- Guides about dementia use places and hands, not recognizable people.
- Retired AI images are kept in `archive/ai-images` and aren't served to visitors.
