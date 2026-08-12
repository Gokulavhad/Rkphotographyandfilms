# RK Photography & Films — v3

**Ultra-premium static website** · Zero dependencies · Zero frameworks

---

## Quick Start

Open `index.html` in any browser — **works immediately** with live Unsplash images.
No server, no build step, no npm install.

---

## File Structure

```
RKPhotographyAndFilms/
├── index.html          ← Homepage
├── about.html          ← Brand story + timeline
├── services.html       ← Full services catalogue
├── albums.html         ← All albums overview
├── contact.html        ← Enquiry form
├── gallery/
│   ├── wedding.html    ← Gallery + PDF Album viewer
│   ├── prewedding.html
│   ├── haldi.html
│   ├── engagement.html
│   ├── birthday.html
│   ├── babyshoot.html
│   ├── traditional.html
│   └── corporate.html
├── assets/
│   ├── css/
│   │   ├── variables.css   ← Design tokens
│   │   └── main.css        ← Complete stylesheet (~1,400 lines)
│   └── js/
│       └── app.js          ← Complete JS bundle (~550 lines)
├── robots.txt
├── sitemap.xml
└── README.md
```

---

## What's Inside

| Feature | Details |
|---|---|
| **Loader** | SVG monogram ring draws itself, fades out cleanly |
| **Custom Cursor** | Gold dot + lagging ring. Disabled on touch devices |
| **Hero Slider** | 6 slides, Ken Burns zoom, progress bar, swipe + keyboard |
| **Scroll Reveals** | Fast 0.65s eased reveals — no stutter, no bounce |
| **PDF Album Viewer** | Book-spread layout per album, thumbnail strip, keyboard nav |
| **Masonry Gallery** | 3-column, lazy-load, right-click blocked |
| **Lightbox** | HD load, keyboard, swipe, image counter |
| **Counters** | Smooth eased counting on scroll |
| **Contact Form** | Validation + animated success state |
| **WhatsApp Button** | Fixed float, direct to your number |
| **Scroll-to-Top** | Appears after 500px scroll |
| **SEO** | JSON-LD schema, OG tags, sitemap, robots.txt |

---

## Replacing Images with Your Own

All images are Unsplash CDN URLs — **replace them in `assets/js/app.js`**.

### Hero images (top of app.js)
```js
const HERO_IMGS = [
  'assets/images/hero/hero1.webp',   // your local file
  'assets/images/hero/hero2.webp',
  // ... 6 total
];
```

### Gallery images (ALBUMS object in app.js)
Each album has a `cover` and `imgs` array:
```js
wedding: {
  cover: 'assets/images/albums/wedding/cover.webp',
  hero:  'assets/images/albums/wedding/hero.webp',
  imgs:  [
    'assets/images/albums/wedding/01.webp',
    'assets/images/albums/wedding/02.webp',
    // add as many as you want
  ]
}
```

### Recommended image sizes
| Use | Width | Height | Format |
|-----|-------|--------|--------|
| Hero slides | 1920px | 1080px | .webp |
| Album covers | 800px | 1050px | .webp |
| Gallery images | 900px | any | .webp |

Convert JPG → WebP free at [squoosh.app](https://squoosh.app)

---

## Updating Content

**Phone / WhatsApp:** Search `919876543210` → replace with your number (no spaces, with country code)

**Email:** Search `hello@rkphotographyandfilms.com` → replace

**Instagram:** Search `rkphotographyandfilms` → replace

**Stats:** In `index.html` / `about.html`, change `data-count` values:
```html
<span data-count="500">0</span>  ← change 500
```

**Google Map:** In `contact.html`, replace the `.map-ph` div with:
```html
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_PB_CODE"
  width="100%" height="190"
  style="border:0;filter:invert(90%) hue-rotate(180deg)"
  loading="lazy">
</iframe>
```

---

## Contact Form Backend

The form shows a success message by default (no data sent). Wire it up in `app.js`:

### Formspree (free)
```js
// In the form submit handler, replace the setTimeout with:
const res = await fetch('https://formspree.io/f/YOUR_ID', {
  method: 'POST',
  headers: { Accept: 'application/json' },
  body: new FormData(form)
});
if (res.ok) { /* show success */ }
```

### Web3Forms (free, no CORS issues)
Add a hidden input to the form: `<input type="hidden" name="access_key" value="YOUR_KEY">`
Then POST to `https://api.web3forms.com/submit`

---

## PDF Album Feature

Each gallery page has a **"View PDF Album"** button in the strip.

- Opens a full-screen book-spread viewer
- Shows 2 photos per spread (book pages)
- Thumbnail strip for quick navigation
- Keyboard: ← → to flip pages, Esc to close
- "Save Album" button — link to a real PDF if you have one:

```html
<!-- In each gallery HTML, update the href on #pdf-dl -->
<a href="../assets/pdfs/wedding-album.pdf" ... id="pdf-dl">
```

---

## Deployment

### Netlify (easiest)
1. Drag the project folder to [netlify.com/drop](https://app.netlify.com/drop)
2. Done. Share the URL with your client instantly.

### GitHub Pages
```bash
git init && git add . && git commit -m "initial"
git remote add origin https://github.com/YOU/rkphotography.git
git push -u origin main
# Settings → Pages → main / root → Save
```

### Custom Domain
Add a `CNAME` file with `rkphotographyandfilms.com` to the root.

---

## Browser Support

Chrome 90+ · Firefox 88+ · Safari 14+ · Edge 90+

All animations degrade gracefully under `prefers-reduced-motion`.

---

© 2025 RK Photography & Films
