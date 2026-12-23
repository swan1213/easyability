# EarnAbility

Free, practical guidance to help people with disabilities in the United States and Canada find work, start earning from home, know their rights and earn a living.

Built with React, React Router and Vite.

## Run it

```bash
npm install      # first time only
npm run dev      # start a local server at http://localhost:5300
npm run build    # make the production site in dist/
npm run preview  # preview the production build at http://localhost:5301
```

## Where things are

| What | File |
|---|---|
| Site name, tagline, menu links | `src/site.js` |
| Header, footer, display settings bar | `src/components/Layout.jsx` |
| Pages (including Benefits & work for US and Canada) | `src/pages/*.jsx` |
| Income paths on "Ways to earn" | `PATHWAYS` list in `src/pages/WaysToEarn.jsx` |
| Styles, colours, high-contrast theme | `src/styles.css` |
| Contact email, phone, text number, contact form service | `CONTACT_EMAIL`, `PHONE_NUMBER`, `TEXT_NUMBER`, `CONTACT_FORM_ENDPOINT` in `src/site.js` |
| Contact page and form | `src/pages/Contact.jsx` (`/contact`) |
| Privacy policy | `src/pages/Privacy.jsx` (`/privacy`): update the date at the top whenever you change it |
| Easy Read version | `src/pages/EasyRead.jsx` (`/easy-read`) |
| Benefits checker | `src/pages/BenefitsCheck.jsx` (`/benefits-check`): plain-language rules, no dollar amounts. Review every January |
| Crisis help (988) box and footer line | `src/components/CrisisHelp.jsx` |

## Hosting

Upload the `dist/` folder to any static host. The site uses clean URLs (for example `/rights`), so the host must send every path to `index.html`:

- **Netlify:** already handled by `public/_redirects`.
- **Vercel:** already handled by `vercel.json`.
- **GitHub Pages:** copy `dist/index.html` to `dist/404.html`, or switch `BrowserRouter` to `HashRouter` in `src/main.jsx`.

## Accessibility

Aims for WCAG 2.2 AA: skip link, keyboard navigation, text-size and high-contrast controls (saved between visits), focus moved to the page heading after navigation, and reduced motion when the user asks for it. Test with a screen reader (NVDA, VoiceOver) and with people with disabilities before launch.

Every page passes an automated [axe](https://github.com/dequelabs/axe-core) scan (WCAG 2.0–2.2 A/AA and best practices) at desktop and phone widths (checked December 2026). Automated tools only find part of the problems, so testing with real people is still needed.

**Contact form:** with `CONTACT_FORM_ENDPOINT` empty, pressing "Send message" opens the visitor's email app with the message filled in. To receive messages directly, create a free form (for example on [Formspree](https://formspree.io)) and paste its URL into `CONTACT_FORM_ENDPOINT`.

**Phone and text:** fill in `PHONE_NUMBER` and `TEXT_NUMBER` in `src/site.js` when you have them; they then appear on the Contact page automatically.

## Photo credits

Photos in `public/images/` are from [Unsplash](https://unsplash.com) and used under the free Unsplash License (attribution not required, but appreciated):

| File | Photographer | Source |
|---|---|---|
| hero-team.webp | ThisisEngineering | https://unsplash.com/photos/6DSItOWspGY |
| mission-home.webp | Raj Tuladhar | https://unsplash.com/photos/75xbITy2szk |
| community-friends.webp | Raj Tuladhar | https://unsplash.com/photos/9UF0cKb_Hio |
| business-kitchen.webp | CDC | https://unsplash.com/photos/rUW_SiE512U |
| employment-colleagues.webp | Vitaly Gariev | https://unsplash.com/photos/7aRaTGnWcCU |
| teaching-video.webp | Vitaly Gariev | https://unsplash.com/photos/vl0vFVyjJ1U |
| remote-braille.webp | Compagnons | https://unsplash.com/photos/4MoIpDcSlr4 |
| freelance-laptop.webp | Compagnons | https://unsplash.com/photos/XXMSAlJNvU8 |
| cta-lake.webp | Zachary Kyra-Derksen | https://unsplash.com/photos/0bDd5rZlZmk |
| ways-header.webp | Vitaly Gariev | https://unsplash.com/photos/UUcgVSq2m3g |
| start-header.webp | Ngoc Nguyen | https://unsplash.com/photos/d2ngvemwRYI |
| start-interview.webp | Vitaly Gariev | https://unsplash.com/photos/pg2eJwNVpvY |
| rights-header.webp | Christina @ wocintechchat.com | https://unsplash.com/photos/eF7HN40WbAQ |
| benefits-header.webp | Jess Morgan | https://unsplash.com/photos/2TzIbjG9Jdw |
| tools-header.webp | Mark Paton | https://unsplash.com/photos/Lp1jUhbmxxI |
| resources-header.webp | Vitaly Gariev | https://unsplash.com/photos/E3TJIo5E9Gg |
| creative-artist.webp | 烧不酥在上海 老的 | https://unsplash.com/photos/dk9PbkmFAfc |
| coop-shop.webp | Fabienne Egli | https://unsplash.com/photos/FUFYuOCJgMY |
| cta-path.webp | Steven HWG | https://unsplash.com/photos/zBsdRTHIIm4 |

## Logo and brand files

The logo is the wordmark **EarnAbility** in Montserrat ExtraBold, navy, with two arcs around the "A" of
"Ability": orange over the top (a rising sun: opportunity) and blue underneath (support).
The small symbol is the "A" inside the two arcs.

| File | Use |
|---|---|
| `src/components/LogoMark.jsx` | `Swoosh` (the arcs, used in the header/footer wordmark) and `LogoMark` (the symbol) |
| `public/favicon.svg` | Browser tab icon |
| `public/apple-touch-icon.png` | Phone home-screen icon (180×180) |
| `public/brand/earnability-mark.svg` | Symbol, vector (any size, print) |
| `public/brand/earnability-mark-512.png` | Symbol on a transparent background, 512×512 |
| `public/brand/earnability-profile-512.png` | Symbol on white with padding, for round profile pictures (Calendly, social media) |
| `public/brand/earnability-logo.png` | Wordmark for light backgrounds (transparent PNG, 1200×340) |
| `public/brand/earnability-logo-on-dark.png` | Wordmark on navy (1200×340) |

Colors: navy `#1B2A5E`, orange `#F39A1E` (text orange `#9A4F00`), blue `#1F6FD1`.

## Promo video

The ad video is `public/media/earnability-how-it-works.mp4` (1080p, 1:29). It appears on the home page in the "See how EarnAbility works" section, and the hero's "Watch how it works" link jumps to it.

- Nothing downloads until someone presses play. The cover image is `public/media/how-it-works-cover.webp` (with a `.jpg` copy for search engines).
- When the video ends, it offers "Book a free call" and "Watch again".
- Below the video there is a text transcript in `src/components/ExplainerVideo.jsx` (`CHAPTERS`, with start times). **If you change the video, update the transcript too**, and the `duration` there and in the `VideoObject` data in `index.html`.
- To use a different cover frame, replace both poster files at 1280×720.

## Accessibility features

Press **Accessibility** at the top of any page (also linked in the footer and at `/accessibility`):

| Setting | Helps | How it works |
|---|---|---|
| Text size A / A+ / A++ | Low vision | `data-size` on `<html>` |
| High contrast | Low vision | `data-contrast="high"` (yellow on black) |
| Easy-to-read font | Low vision, dyslexia | `data-font="readable"` (Atkinson Hyperlegible) |
| More space between lines | Dyslexia, low vision, cognitive | `data-spacing="wide"` (WCAG 1.4.12 text spacing) |
| Highlight links | Low vision, cognitive | `data-links="highlight"` |
| Reading guide | Dyslexia, ADHD, cognitive | `src/components/ReadingGuide.jsx` |
| Large cursor | Low vision, motor | `data-cursor="big"` |
| Stop animations | Vestibular, ADHD, seizure risk | `data-motion="off"` (also follows the device "reduce motion" setting) |
| Listen to this page | Blind, low vision, low literacy, cognitive | `src/components/ReadAloud.jsx` (browser's built-in voice) |

Settings are saved in `localStorage` (`ea-a11y`) and applied by the script in `index.html` before the page draws.
Other ways to book (for people who can't use Calendly) use `CONTACT_EMAIL` in `src/site.js`
(`support@earnabilityfund.org`). It also appears in the footer and on the Accessibility page.

## Metadata (search engines and social sharing)

| What | Where |
|---|---|
| Site address | `.env` → `VITE_SITE_URL`. Set to `https://www.earnabilityfund.org` in `.env.example` and as the build fallback in `vite.config.js`. On Vercel, also set it under Settings → Environment Variables |
| Page titles and descriptions | `src/pageMeta.js` (one entry per page; also feeds the sitemap) |
| Default tags, social cards, organization details (schema.org JSON-LD) | `index.html` |
| Per-page title, description, canonical link and share tags while browsing | `src/hooks/usePageTitle.js` |
| Social share image (1200×630) | `public/og-image.jpg` |
| Installable app details and icons | `public/site.webmanifest`, `public/icon-192.png`, `public/icon-512.png` |
| `sitemap.xml` and `robots.txt` | Generated into `dist/` by `npm run build` (see `vite.config.js`) |

After publishing, submit `https://your-domain/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
