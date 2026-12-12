# Google reviews on the website: how it updates

The site shows the real Google reviews for both offices, including the agency's replies, and refreshes them
without anyone copying text. The pages stay plain HTML, so Google, Bing and AI crawlers read every review.
Both workflows below live on Bret's n8n, in the folder "Website Reviews Uploader".

## The chain

1. A review or a reply appears on a Google Business Profile.
2. **BIG - Reviews Sync (Google profiles)** runs **every 8 hours** (cron `0 */8 * * *`, Central time, so
   midnight, 8 am and 4 pm), or on demand by a POST to `/webhook/big-reviews-sync` with the secret header.
   It reads every review for Northland (`locations/899361724341548023`) and Lee's Summit
   (`locations/5324525613529906961`) and saves them in the data table `big_reviews_feed` only when something
   changed (a hash of every review, reply and star).
3. On a change it calls the Netlify build hook, which starts a build of the production branch. Nothing is
   committed to GitHub.
4. Before each build, `site/scripts/fetch-reviews.mjs` asks **BIG - Reviews Feed (for the website build)**
   for the saved reviews and writes `site/src/content/data/reviews-live.json`. The pages are generated from it.
5. **The new build goes live only if Netlify auto publishing is on.** If auto publishing is locked, the build
   waits until someone clicks Publish deploy in Netlify. That is true for build hook builds and for CMS saves.

Delay from Google to website: up to 8 hours, plus about 2 minutes of build time.

## Netlify settings

| Setting | Value |
|---|---|
| `REVIEWS_FEED_URL` | the n8n address of the Feed workflow's webhook, ending `/webhook/big-reviews-feed` |
| `REVIEWS_FEED_SECRET` | the shared secret the lead forms use. If it is not set, `N8N_LEAD_WEBHOOK_SECRET` is used |
| Build hook | made under Site configuration, Build and deploy, Build hooks. Its address is pasted in the sync workflow's **Settings** node (`_buildHook`) |
| Auto publishing | must be **on**, or review updates wait for a manual publish |

The build hook address works like a password (anyone holding it can start a rebuild, nothing more). To rotate
it: delete the hook in Netlify, make a new one, paste the new address into the **Settings** node, save.

## What the site shows

- Real star ratings and real review dates (also in the structured data as `datePublished`).
- Only reviews with written text, newest first. Home page: 6 tabs per office on a desktop, 4 on a phone.
  Office pages: 30 tabs, 12 in view and the rest in a closed section, plus the agency's replies.
- Google's totals (review count and average rating) come from all reviews, including star only ones.
- **Staff are never shown**: Ashley Neugebauer, Pete Carroll, Dillon Schallenberg and Bret. The list is
  `site/src/config/review-rules.js`. Add a name there to hide a reviewer. Confirmed by the client on 3 December 2026.
- Not on the list, so shown as customers: Sharon Neugebauer, Valerie Ballentine, Austin Ballentine (3 stars).
- The reviews are shown as a drawer of tabs (`ReviewDrawer.astro`): tap a tab and its card lifts out and any reply
  stamps in. The review text is in the page in full whether or not a tab is open.

## Safety and alerts

- The build never fails because of the feed. If the address is missing, n8n is down, or the data looks wrong
  (no reviews, stars outside 1 to 5, bad dates, a count more than 20 percent below the saved one), the saved
  `reviews-live.json` (committed in git) is used and a line is printed in the build log.
  **That saved copy can be old.** Refresh it now and then: run `npm run reviews:pull` in `site/` (needs the two
  settings in a local `.env`) and commit `reviews-live.json`.
- A failed Google read, an empty result, a failed save or a failed rebuild call sends an alert email to the
  Settings node's `_alertTo`, and the saved copy in n8n stays unchanged.
- Both workflows also use the error workflow **BIG — Reviews: Error Monitor**, so a failure in any other node
  (a data table read, the changed check) also sends an email.
- The deploy gate checks the live file: no staff, no empty text, real dates that match the shown date, counts that
  match the markup, every review and reply in the page, the office names linked and each "Leave a review on
  Google" button using its office's own review link (`reviewUrl` in `site/src/config/site.js`).
- The hand kept lists (`reviews-northland.json`, `reviews-lees-summit.json`, edited in the CMS) are a fallback
  if `reviews-live.json` is missing. Northland's list also carries hand added tags (`featured`, `serviceContext`,
  `staffMentioned`). `fetch-reviews` copies them onto the matching live reviews (matched by name and the first
  60 characters), so do not reword a review there. **No page shows these tags today**: `FEATURED_REVIEWS` and
  `reviewsForService()` in `reviews.js` exist for a future "reviews about this product" feature but nothing imports
  them. Lee's Summit's list has no tags and is backup only.

## How to verify after a deploy

1. In Netlify, open the latest deploy log and look for `reviews: northland: 54 reviews on Google ...`.
   `REVIEWS_FEED_URL is not set` means the variable is missing or misnamed.
2. To prove the whole chain, with auto publishing on: in n8n open the data table `big_reviews_feed`, delete the
   `northland` row, then run the sync (POST to `/webhook/big-reviews-sync` with the secret header). A deploy titled
   "Google reviews updated (Northland)" appears in Netlify and goes live by itself.
3. Open `/northland` and `/lees-summit` and check the newest review and the counts match Google.
