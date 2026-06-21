# Gartenmants Website

Static multilingual website for **Gartenmants** (Imants Sütcü), a garden and landscaping sole trader based in Cologne Ehrenfeld. Built in pure HTML/CSS/JavaScript – no build step, no framework.

---

## File structure

```
/
├── index.html              ← Root language redirect (→ /de/)
├── sitemap.xml
├── robots.txt
├── llms.txt                ← AI/LLM discovery file
├── assets/
│   ├── css/style.css       ← All styles (design system, components, pages)
│   └── js/main.js          ← All interactivity (nav, form, slider, gallery)
├── de/                     ← German pages (primary)
│   ├── index.html
│   ├── leistungen.html
│   ├── hausverwaltungen.html
│   ├── ueber-uns.html
│   ├── galerie.html
│   ├── faq.html
│   ├── kontakt.html
│   ├── impressum.html
│   └── datenschutz.html
└── en/                     ← English pages
    ├── index.html
    ├── services.html
    ├── commercial.html
    ├── about.html
    ├── gallery.html
    ├── faq.html
    ├── contact.html
    ├── imprint.html
    └── privacy.html
```

---

## Before going live – checklist

### 1. Web3Forms (contact form)

1. Go to [web3forms.com](https://web3forms.com) and create a free account using `info@gartenmants.de`.
2. Copy your **Access Key**.
3. Replace `YOUR_WEB3FORMS_ACCESS_KEY` in **both** contact files:
   - `de/kontakt.html` – line with `<input type="hidden" name="access_key" ...>`
   - `en/contact.html` – same field

> Web3Forms free plan allows 250 submissions/month and supports file attachments. Upgrade if you expect more volume.

### 2. Real contact details

Search for `XXXXXXX` and `TODO` across all files and replace with real values:

| Placeholder | Replace with | Files |
|---|---|---|
| `+49 221 XXXXXXX` | Real phone number | All pages, footer |
| `[Street and house number]` | Real address | `de/impressum.html`, `en/imprint.html`, `de/datenschutz.html`, `en/privacy.html` |
| `DE XXXXXXXXX` | Real VAT ID or delete section | `de/impressum.html`, `en/imprint.html` |

Quick find command:
```bash
grep -rn "XXXXXXX\|TODO" de/ en/ --include="*.html"
```

### 3. Real photos

All images use [Picsum Photos](https://picsum.photos) placeholders with consistent seed values. Replace with real project photos:

- Hero images: 1440×720 px (or 16:9 ratio)
- Feature row images: 800×600 px
- Gallery images: 600×480 px (wide items: 900×480 px)
- Portrait (About page): 600×750 px
- Before/After slider: 900×506 px (separate before + after shots of same hedge/garden)

Keep `loading="lazy"` on all images except the hero (which should use `fetchpriority="high"`).

### 4. Domain / canonical URLs

If the live domain is something other than `gartenmants.de`, search and replace across all files:

```bash
grep -rn "gartenmants.de" . --include="*.html" --include="*.xml"
```

### 5. LocalBusiness schema

In `de/index.html` and `en/index.html`, the JSON-LD LocalBusiness schema contains:
- `telephone` – update with real number
- `address.streetAddress` – update with real address
- `openingHours` – adjust if different

### 6. Copyright year

The footer shows `© 2025`. Update annually or make it dynamic:
```javascript
document.querySelectorAll('.footer__copy').forEach(el => {
  el.textContent = el.textContent.replace('2025', new Date().getFullYear());
});
```

---

## Deploy to Netlify

### Drag & drop (easiest)

1. Go to [netlify.com](https://netlify.com) and log in.
2. On the dashboard, find the drag-and-drop zone.
3. Drag the entire project folder (containing `index.html`, `de/`, `en/`, `assets/`) onto the zone.
4. Netlify deploys instantly and gives you a `random-name.netlify.app` URL.
5. Add your custom domain under **Domain settings**.

### Via Git (recommended for ongoing updates)

1. Push this repository to GitHub/GitLab.
2. In Netlify: **Add new site → Import an existing project**.
3. Select the repository.
4. **Build settings**: leave build command empty, set publish directory to `/` (root).
5. Deploy.

### Netlify redirects (optional)

To redirect `gartenmants.de` → `www.gartenmants.de` or vice versa, create a `_redirects` file in the root:

```
# Redirect root to German homepage (handled by index.html meta refresh, but belt-and-braces)
/  /de/index.html  302
```

---

## Development (local preview)

Open any `.html` file directly in a browser **or** use a simple local server to avoid relative-path issues:

```bash
# Python 3
python3 -m http.server 8000

# Node.js (npx)
npx serve .
```

Then open `http://localhost:8000`.

---

## Design tokens

All colours, spacing and typography are defined as CSS custom properties in `assets/css/style.css` (`:root` block at the top). Edit there to change the visual theme globally.

Key colours:
- `--green-500: #4a8240` – primary brand green
- `--cream: #faf8f4` – page background
- `--text-900: #1e2e1f` – body text

---

## Tech stack

- **HTML5** – semantic, accessible markup
- **CSS3** – custom properties, Grid, Flexbox, clip-path animations
- **Vanilla JavaScript** – no framework, no build step
- **Web3Forms** – contact form with file upload support
- **Picsum Photos** – consistent placeholder images (replace with real photos)
- **Google Fonts** – Plus Jakarta Sans
- **Netlify** – hosting

---

## SEO notes

- JSON-LD schemas: LocalBusiness (homepage), FAQPage (FAQ), Person (about)
- `hreflang` alternates on all pages linking DE ↔ EN
- `sitemap.xml` submitted to Google Search Console after going live
- `llms.txt` for AI discovery
- All non-hero images have `loading="lazy"`
- Hero image has `fetchpriority="high"`
- `aria-current="page"` on active nav items
- Skip-to-content link on every page
