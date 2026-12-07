# Outstanding Items from Joel (Colors of the Earth)

This site has been rebranded from the original template using placeholder
content where real information was not yet available. Before launch, the
following still needs to come from Joel:

- [ ] **Official business logo.** The site currently uses a text-based
  wordmark ("COLORS OF THE EARTH") in the navbar and footer, reusing the
  original template's geometric mark in the new green color. Swap in the
  real logo file once provided — it goes in the same spot in
  `components/Navbar.tsx` and `components/Footer.tsx`.
- [ ] **Actual project photographs.** All images site-wide (hero accent,
  homepage carousel, philosophy section, parallax break, and the Work page
  gallery) are temporary stock photos of painting/remodeling work, not
  actual completed jobs. They are labeled "Sample Photo" in the UI. Replace
  the Unsplash URLs in `app/page.tsx` and `app/work/page.tsx` with real
  photos once Joel sends them.
- [x] **Business phone number.** 440-867-3754 (`lib/contact.ts`, `lib/site.ts`).
- [x] **Business email address.** JDaugherty1994@gmail.com (`lib/contact.ts`, `lib/site.ts`).
- [x] **Domain name.** colorsoftheearthllc.com — wired into `lib/site.ts`,
  used for canonical URLs, Open Graph/Twitter cards, the LocalBusiness
  schema, `app/sitemap.ts`, and `app/robots.ts`. **Still needed: actually
  point the domain's DNS at wherever this site gets hosted/deployed, and
  confirm Google Search Console verification once it's live.**
- [ ] **Confirmed list of services and any real pricing/packages.** The
  Services page currently uses broad category descriptions (Painting,
  Remodeling) with "Contact for Details" in place of prices.
- [ ] **Any desired social media links.** Footer currently shows
  placeholder Facebook / Instagram / Google links pointing to "#". Once
  real profile URLs exist, also add them to the `sameAs` array on the
  LocalBusiness schema in `app/layout.tsx` (omitted for now — a `sameAs`
  pointing at "#" would hurt rather than help local SEO).
- [ ] **Google Business Profile.** Not yet claimed/created. This matters
  more for local map-pack rankings than anything on the site itself —
  recommend Joel claim/verify a GBP listing as a service-area business
  (no public address) covering the same cities listed in `lib/site.ts`'s
  `areaServed`, matching the NAP (Name/Address/Phone) info exactly.
- [ ] **Approval of the final website copy** (headlines, body text, stat
  callouts on the homepage, etc).
- [ ] **Approval of the temporary color palette** (Primary Forest Green
  `#335B46`, Dark Forest Green `#243D30`, Sage Green `#A6B59B`, Warm
  Off-White `#F7F5EF`, Earth Beige `#DCD5C7`, Dark Charcoal `#292D29`).

## SEO foundation (added)

The site now has the technical SEO basics a brand-new local-service site
needs before it can rank:

- Unique `<title>`/meta description per page (home, work, pricing, contact)
  instead of every page sharing the homepage's metadata.
- Open Graph + Twitter card tags so links shared on Facebook/Nextdoor/etc.
  show a real preview image and description.
- `HomeAndConstructionBusiness` JSON-LD structured data in `app/layout.tsx`
  (service-area business — no street address is published, matching how
  GBP service-area listings work) listing the services, phone, email, and
  the full `areaServed` list (Cleveland plus west-side and east-side
  suburbs: Lakewood, Rocky River, Westlake, Bay Village, Cleveland
  Heights, Shaker Heights, Euclid, Richmond Heights, Willoughby,
  Willoughby Hills, Mentor, Painesville, Beachwood).
- `app/sitemap.ts` and `app/robots.ts` — auto-generated `/sitemap.xml` and
  `/robots.txt` so Google can discover and crawl every page.

**Not done yet (needs a live, deployed URL first):** submitting the
sitemap to Google Search Console, claiming the Google Business Profile,
and building out location-specific content/backlinks for the individual
suburbs in `areaServed` — those are the next real ranking levers once the
site is actually online.

## Note on the contact form

The inquiry form on the Contact page is visual only right now — it has no
backend or email integration, so submissions are not currently delivered
anywhere. Let us know if you'd like this wired up once you decide on an
email address.

## Note on the navbar wordmark at tablet width

"COLORS OF THE EARTH" is noticeably longer than the original template's
"STUDIO." wordmark. At most screen sizes this looks fine, but in the
~768–820px range (e.g. an iPad held in portrait mode) the nav bar gets a
little crowded before it settles down again on wider screens. The original
template's nav bar wasn't designed to flex its font size for a longer name,
and we didn't want to touch its CSS/breakpoints without approval. This will
most likely resolve itself once your real logo (probably an icon/mark
rather than full spelled-out text) replaces the placeholder wordmark — happy
to revisit the nav sizing in the meantime if this bothers you before then.
