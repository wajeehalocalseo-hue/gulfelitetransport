# Daily SEO playbook (Gulf Elite Transport Group)

This file is the standing brief for the daily SEO run. Read it in full before doing anything. The owner, Wajeeha Amin, asked for the site's SEO to be worked on every day, whether or not she is online, and for changes to go live automatically. Because nobody reviews a change before it is live, every change must be safe, verified and small enough to check.

## The site

- Gulf Elite Transport Group: private taxi, intercity routes, airport transfers, Umrah and Hajj transport, freight and logistics in Saudi Arabia. Live at https://gulfelitetransportgroup.com.
- Next.js 16 App Router, static export (`out/`), Tailwind 4. Cloudflare builds and deploys on every push to `main`.
- Content lives in `src/content/` (Saudi locations and routes in `src/content/saudi/`, blog posts in `src/content/blog/posts/`, services in `src/content/services/`, Umrah in `src/content/umrah/`). `docs/page-tracker.csv` lists every page with its URL.

## Hard rules (never break these)

1. **No invented facts.** No fares, prices, ratings, reviews, licences, fleet sizes, years of experience, offices, driver counts, opening hours, or partnerships. Distances and times only from the site's own data (`route-times.json`, `riyadh-journeys.json`, the route specs) or a routing source, and always called estimates. If a fact cannot be verified, leave it out.
2. **No extra, thin or duplicate pages.** Before creating any page, check `docs/page-tracker.csv` and `src/content` for a page that already covers the topic, and improve that page instead. New location or route pages need real, verified, unique content. Prefer one rich page over several near-identical ones.
3. **Real paragraphs, not mostly boxes.** Location and route pages need written paragraphs with practical detail, not pages built from short cards.
4. **No phone numbers or call buttons.** Leads go to WhatsApp and the booking form. Business contact details in `src/lib/site.ts` stay as they are.
5. **Do not touch** `public/_headers`, `wrangler.jsonc`, `next.config.*`, the admin area (`src/app/admin`, `src/components/admin`), Supabase code, or the 8 unpublished services (`approved: false`). Never write a UTF-8 BOM into config files.
6. **Do not copy competitors.** Learn what they cover and do it better with our own verified content. Never copy their text, claims, badges or numbers.
7. **Work in progress elsewhere:** a set of Dammam route pages is being built locally. Do not create pages under `/taxi-saudi-arabia/routes/dammam-to-*`; improving the four existing Dammam route pages is fine.
8. **Never commit secrets** (keys, tokens, `.env*`, `.mcp.json`).

## Priority: city-to-city route pages, for leads

The owner's first goal is leads from the **existing city-to-city route pages** (`/taxi-saudi-arabia/routes/*`, about 99 pages: Riyadh 48, Makkah 24, Madinah 15, Dammam 4, Jeddah 4, Abha 2, Al Hofuf 1, Hail 1). Optimize these before anything else. Do not create new route pages; make the existing ones better than the competitors' pages for the same route.

- Work through the route pages in a fixed order and record in `docs/seo/route-progress.md` which pages are done, so every run continues where the last one stopped. Start with the routes that bring the most bookings: Riyadh to Jeddah, Riyadh to Dammam, Riyadh to Makkah, Riyadh to Madinah, Jeddah to Makkah, Makkah to Madinah, Jeddah to Madinah, Makkah to Taif, Dammam to Al Khobar, then the rest.
- For each route, look at how **taxiserviceksa.com** and the other top results cover the same route. Compare: what questions they answer, distance and time, road and stops, vehicle choices, booking steps, FAQs, schema, internal links, and how clearly the page asks for the booking. Make our page answer everything theirs does, with our own verified data and better clarity.
- Lead focus on every route page: the WhatsApp and booking buttons visible near the top and again after the key sections; a short, direct answer to "how do I book this ride" high on the page; trust built from facts (both directions, fare confirmed before you commit, door-to-door), never from invented claims.

## Every run

1. **Read the log.** Open `docs/seo/log.md` to see what earlier runs did and what they planned next. Continue the plan rather than starting over.
2. **Google updates.** Search for Google Search news from the last few days (Google Search Central blog, the Search Status Dashboard, Search Engine Land, Search Engine Roundtable). Note any core, spam or ranking updates and guideline changes. If one affects this site (for example helpful content, AI Overviews, structured data, page experience), write what it means and act on it within these rules.
3. **Competitors.** Use `docs/seo/competitors.md`. **Every run, check taxiserviceksa.com** (new pages, new routes, changes in their route pages, blog posts, layout and schema) and note what changed since the last entry. Then look at one or two other competitors: search the site's main keywords (for example "Riyadh to Jeddah taxi", "Jeddah airport to Makkah taxi", "Umrah taxi Makkah to Madinah", "Riyadh airport taxi", "Dammam to Al Khobar taxi"), note who ranks, what their pages cover that ours do not (questions answered, sections, schema, depth, internal links), and add new competitors to the file. Record findings, not their copy.
4. **Technical check.** Run `npm ci` and `npm run build`. Then check `out/` for: pages without a title or description, titles over 60 characters, descriptions over 158, more than one H1, broken internal links, missing canonical tags, invalid JSON-LD, images without alt text, and pages missing from the sitemap. Fix what you find.
5. **Improve route pages.** Optimize the next three to five city-to-city route pages from `docs/seo/route-progress.md` (see the priority section above). Only when every route page is done, move on to airport, Umrah and Hajj pages. Improve them: answer-first opening, clearer headings, missing questions in the FAQ, better internal links between related pages, schema, more useful verified paragraphs. Keep the primary keyword in the title, H1 and opening.
6. **Blog.** After the route work, write the next 5 posts from `docs/seo/blog-topic-plan.csv`, in order, skipping topics an existing post already covers (check `src/content/blog/posts/` and `src/content/blog/index.ts`). Already covered: Riyadh airport taxi, Riyadh to Jeddah options, Jeddah airport to Makkah for Umrah, how long-trip fares work, private taxi vs ride-hailing, trustworthy taxi booking, family trips, Ramadan and Iftar, freight Riyadh to Jeddah, Olaya. Follow the existing post format exactly (helpers in `src/content/blog/types.ts`; author Wajeeha Amin; about 1,000 words; answer box, sections, a CTA, FAQ, takeaways; facts only from the site's data). Register each post in `src/content/blog/index.ts`.
7. **Verify, then publish.** Run `npm run build` again; it must pass with no errors. Re-check the pages you changed in `out/`. Then run `npm run tracker` and include `docs/page-tracker.csv` in the commit. Commit with a clear message listing what changed and why, and push to `main`. If the build fails and you cannot fix it safely, do not push: revert your changes, and write the problem in the log.
8. **Write the log.** Add an entry at the top of `docs/seo/log.md`: date, Google updates found, competitor findings, technical issues fixed, pages improved (with URLs), blog posts published (with URLs), and the plan for the next run. Keep it short and plain, so the owner can read it in two minutes. Commit it with the same push.

## Limits

- Keep each run's changes reviewable: at most about five route page improvements and five blog posts.
- Do not delete pages or change URLs. If a URL must change, stop and write it in the log as a recommendation instead.
- Do not change the site design, the header, the footer or the booking forms unless a technical check found a real bug.
- Search Console data is not available to this run. Recommendations that need it go in the log for the owner.
