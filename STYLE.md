# Wrangle & Bloom style

The live look is the editorial homepage. Do not replace it with the older black-and-white card layout.

## What to use

- Paper `#f4efe7`, sand `#e9e0d3`, ink `#2a2521`, muted `#74695e`, green `#334f40`
- Display type: Cormorant Garamond. Body and UI: Inter
- Small uppercase labels, tracked about `0.2em`
- Pill buttons: solid ink, or a text link with an underline
- Feature photos in a soft arch (`border-radius: 999px 999px 0 0`) on the homepage and section pages, not on stories
- Project stories and blog posts use the story template in `project.css` (`vietnam-riding-school.html` is the reference): a darkened full-bleed hero photo carrying the title, facts table and key figures; left-aligned sections with a numbered label; one big italic quote lifted from the story (`.story-bigquote`); plain rectangular photos; testimonial; the "What's burning?" call to action with a next-project card. No arches, no centred text column
- Cream navigation and footer on every editorial page
- Styles live in `home.css`, applied with `class="home"` on `body`
- Nav name: Sara MacKinley-de Jong
- Menu: About me, Equine Freedomplicity, Wrangle & Bloom, Photography, Get in touch (see Navigation). Get in touch opens `contact.html`, which sends enquiries to `wrangleandbloom@gmail.com`

## What stays separate

`photography.html` is the camera viewfinder. Leave `viewfinder.css` and `viewfinder.js` alone. Do not restyle that page to match the cream editorial system, and do not copy the viewfinder onto the other pages.

## Before changing anything

Fetch and pull the latest `origin/main` first. Read `home.css` and `index.html` on that commit before editing layout. If someone points at a preview URL, find the commit it was built from before touching the design.

## Navigation

Every editorial page uses the diagonal full-screen menu. The nav bar shows the name, a Get in touch pill and a Menu button. Opening the menu freezes the page where it is, tilts it and slides it off diagonally, and the dark menu underneath sweeps in from the top left: big serif links, an arch photo that changes with the hovered link, the half-price taster pill, and email, phone and "Galicia, Spain" along the bottom.

- Markup: each page body is `<div class="dnav-root" id="dnavRoot">` holding `.dmenu` (the menu) and `.dpage` (the nav bar plus `.dpage__scroll`, which wraps everything else). Keep that structure on new pages; copy it from an existing page and set `aria-current="page"` on the matching menu link.
- Styles: `diagonal-nav.css`, loaded after `home.css`. Behaviour: `site.js`.
- `photography.html` keeps its own nav.

## Page transitions and scripts

Pages load normally. The browser's own view transition in `styles.css` fades between them. There is no swup and no curtain.

- Shared menu, scrolled-nav and `.reveal` code lives in `site.js`, loaded in the head of every editorial page. Do not copy it into pages.
- Page scripts can still register clean-ups with `WB.onLeave(fn)`.
- Wrangle & Bloom only: Lenis smooth scroll and GSAP (ScrollTrigger, SplitText) in `wb-motion.js`, parallax in `parallax.js`. Libraries are kept in `vendor/`. `wb-motion.js` hands its Lenis instance to `WB.lenis` so the menu can pause it.

## Search and sharing

- Every page has a meta description, a canonical link, Open Graph and Twitter tags. Share images are 1200x630 cards in `og/`.
- Home carries ProfessionalService structured data, and About carries Person structured data (JSON-LD in the head).
- `sitemap.xml` and `robots.txt` list the public pages. Add new pages to the sitemap.
- The full site address `https://wrangle-and-bloom-website.vercel.app` is written into the canonical, Open Graph and structured-data tags, `sitemap.xml` and `robots.txt`. If a custom domain is added, find and replace it everywhere.
- `404.html` uses root paths (`/styles.css`, `/index.html`) because it can be shown at any address. Keep it that way.
