# Snapshoot — React + Vite website

Premium, cinematic website for **Snapshoot**, an on-demand instant reel and content creation service.

Built with React 19, Vite, GSAP + ScrollTrigger, Lenis smooth scroll, Framer Motion and Lucide icons.
Every component has its own `.jsx` and `.css` file.

---

## 1. Setup (first time)

1. Install **Node.js 22.12+ (LTS)** from https://nodejs.org
2. Extract the ZIP. You get a folder called `snapshoot`.
3. Open VS Code → **File → Open Folder…** → select the `snapshoot` folder.
4. Open the terminal in VS Code (**View → Terminal**, or `` Ctrl + ` ``) and run:

```bash
npm install
npm run dev
```

5. Open **http://localhost:5173/** (or `Ctrl + click` the link in the terminal).

The page reloads automatically every time you save a file.

> If port 5173 is busy, open the next local URL printed by Vite.

## 2. Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site at http://localhost:5173/ while you edit |
| `npm run build` | Makes the final website in the `dist/` folder, ready to upload |
| `npm run preview` | Serves the `dist/` build at http://localhost:5173/ to check it |

---

## 3. Replace videos, photos and the logo

All media file names are in **two files**:

- `src/data/videos.js` — every video
- `src/data/photos.js` — every photo and logo

Each line has a comment that says which folder the file goes in.

**To replace a video or photo:** save your file in the right folder with the same name. Or put it in the folder with any name and change that name in `videos.js` / `photos.js`.

```
public/
├── videos/
│   ├── intro/      snapshoot-intro.mp4  (logo intro, plays when the site opens)
│   ├── hero/       hero-vertical.mp4    (9:16, inside the phone in the hero)
│   ├── reels/      celebrations, brand-stories, birthday-night, cafe-launch, city-walk, weekend-diaries, creator
│   ├── weddings/   wedding-highlights (16:9), haldi-morning (9:16)
│   ├── fashion/    fashion-in-motion (16:9), studio-lookbook (9:16)
│   └── select/     select-film.mp4      (Snapshoot Select wedding film)
├── photos/
│   ├── hero/       hero-hand.png (optional), og-image.jpg (link preview image)
│   ├── packages/   hourly, half-day, full-day, corporate, creators (.jpg)
│   ├── portfolio/  birthdays, corporate, business, product, personal (service cards)
│   ├── weddings/   wedding.jpg, engagement.jpg
│   ├── fashion/    fashion.jpg
│   ├── story/      chapter-1 … chapter-4 (.jpg, Our Story timeline)
│   └── select/     photos for Snapshoot Select
├── logos/          snapshoot-logo.png (navbar), snapshoot-logo-original.png, snapshoot-select.png
└── fonts/          Geist, Manrope, Cormorant Garamond, IBM Plex Mono (.woff2, self-hosted)
```

**Good to know**

- **Missing files never break the site.** Until you add a file, a designed placeholder shows in its place.
- **Vertical (9:16) and landscape (16:9)** are both supported. In `src/data/portfolioData.js` and `src/data/reels.js`, set `orientation: 'portrait'` for 9:16 and `'landscape'` for 16:9.
- Videos play **muted, looping and inline**, start only when they scroll into view and pause when off-screen. Photos load lazily.
- Your files are used exactly as you supply them; nothing is compressed. For fast loading, export videos as **H.264 MP4**, about 1080p, ideally under 15 MB each.
- Replace the six silent sample clips in public/videos (reel1.mp4 through reel6.mp4) with vertical MP4s. The demos use three images from pricing-shots.png. Edit titles and categories in src/data/portfolioData.js. To add another clip, place reel7.mp4 in public/videos and append ['reel7.mp4', 'Title', 'events'] to the reels array. Only the first six appear on Home.

---

## 4. Edit text, prices and contact details

| What | File |
|---|---|
| WhatsApp number, email, Instagram, intro timing, app launch date | `src/data/siteConfig.js` |
| Packages and prices (Half Day, Full Day, weddings, extra reels) | `src/data/pricing.js` |
| Menu and footer links | `src/data/navigation.js` |
| Portfolio items and filters | `src/data/portfolioData.js` |
| Showreel list | `src/data/reels.js` |
| Services | `src/data/services.js` |
| How It Works steps | `src/data/howItWorks.js` |
| Blog posts | `src/data/blogs.js` |
| Our Story chapters | `src/data/milestones.js` |
| Creator benefits | `src/data/creators.js` |
| Colours, fonts, spacing (design system) | `src/index.css` |

**Before going live:** set your real WhatsApp number in `src/data/siteConfig.js`. Use digits only, country code first, for example `919876543210`. Booking enquiries open WhatsApp with this number.

**GST:** prices are shown without GST. To add it later, set `priceSuffix = '+ GST'` in `src/data/pricing.js`.

---

## 5. Project structure

```
snapshoot/
├── public/                 media, logos and fonts (see section 3)
├── src/
│   ├── components/         reusable sections, each with its own .jsx + .css
│   │   ├── LogoIntro/      logo intro video when the site opens
│   │   ├── Navbar/  Hero/  HeroPhone/  HowItWorks/  Pricing/  Services/
│   │   ├── VideoShowcase/  ReelWall/  ReelCarousel/  SnapshootSelect/  Timeline/
│   │   ├── BookingForm/    contact & booking form (sends the enquiry on WhatsApp)
│   │   ├── Footer/  WhatsAppWidget/  FloatingBook/  CustomCursor/  AmbientGlow/
│   │   └── Logo/  Media/  MagneticButton/  Marquee/  RevealText/  VideoLightbox/ …
│   ├── pages/              one folder per page, each with .jsx + .css
│   │   ├── Home/  Pricing/  Portfolio/  Select/  Blogs/  OurStory/
│   │   └── Booking/ (contact)  Creators/  AppPage/  Legal/  NotFound/
│   ├── data/               all editable content: videos.js, photos.js, pricing.js …
│   ├── hooks/              small React hooks (smooth scroll, intro state, lightbox …)
│   ├── utils/              helpers
│   ├── App.jsx  App.css    routes, page transitions, intro
│   ├── main.jsx            entry point
│   ├── index.css           global styles + design system (colours, type)
│   └── fonts.css           self-hosted font faces
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

**Pages:** `/` Home · `/pricing` · `/portfolio` · `/select` · `/blogs` · `/our-story` · `/creators` · `/booking` (contact) · `/app` (hidden from the menu until your app launches).

---

## 6. Going live

1. Run `npm run build`.
2. Upload the contents of the `dist/` folder to your host.
   - **Vercel:** import the project. `vercel.json` is already set up.
   - **Netlify:** `public/_redirects` is already set up.
   - **cPanel / Apache:** `public/.htaccess` is already set up.

These files make links like `/pricing` work when someone opens them directly.
