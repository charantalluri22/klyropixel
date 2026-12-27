# KlyroPixel — Independent Web Design & Frontend Studio

A restrained, editorial-style portfolio website for **KlyroPixel**, built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript**—zero paid dependencies and zero build step.

Warm ivory surfaces (`#F5F2EC`), deep stone (`#EAE4DA`), obsidian charcoal contrast chapter (`#151412`), editorial typography (`Newsreader` + `Inter` + `IBM Plex Mono`), a restrained iris-violet accent (`#563C8C`), and your `#1b17ff` KlyroPixel brand mark.

---

## Project Structure

```text
klyropixel/
├── assets/
│   ├── brew-cafe.jpg        # Optimized photography for Brew House concept
│   ├── klyropixel-logo.png  # Original uploaded KlyroPixel logo
│   ├── mono-lookbook.jpg    # Optimized photography for Mono Store concept
│   ├── mono-tote.jpg        # Optimized photography for Mono Store product
│   └── nova-editorial.jpg   # Optimized photography for Nova Studio concept
├── favicon.svg              # Vector favicon matching the #1b17ff brand mark
├── index.html               # Semantic, accessible HTML5 page with SEO & JSON-LD
├── styles.css               # Responsive editorial luxury design system
├── script.js                # SITE_CONFIG, nav tracking, modal & form validation
├── vercel.json              # Clean URLs, caching, and security headers
└── README.md                # Setup, configuration, and deployment guide
```

---

## Sections Included

1. **Navigation** — KlyroPixel SVG mark & wordmark, sticky header, smooth active-section underline (desktop & mobile), `Start a project` link, and accessible `Menu` / `Close` overlay.
2. **Hero** — Availability indicator, headline (*“Thoughtful websites. Made to move businesses forward.”*), supporting copy, dual CTAs, two-plate editorial photography diptych, and discipline strip.
3. **Portfolio (Concept Projects)** — Clearly labeled as self-initiated concept projects (not paid client work), with desktop + mobile previews and a focus-trapped case-study modal showing *Design problem*, *Design approach*, *Key features*, *Technologies used*, and color swatches:
   - **01 · Nova Studio** — Creative Branding Agency (full-width lead showcase)
   - **02 · Mono Store** — Minimalist Fashion E-commerce
   - **03 · Brew House** — Independent Coffee Shop (includes menu strip & location/hours bar)
4. **Services** — Hairline-ruled ledger covering **6 services** with *Includes*, *Best for*, and *You receive* details, plus a **Working Together** expectations bar:
   - Business Website Development
   - Landing Page Design
   - Website Redesign
   - Frontend Development
   - E-commerce Website Design
   - Website Maintenance
5. **About & Why KlyroPixel** — Dark obsidian contrast chapter with pull-quote, 4-step process (*Discover, Plan, Design & Build, Review & Deliver*), and 5 principles (*Thoughtful Design*, *Responsive Development*, *Clean Code*, *Attention to Detail*, *Clear Communication*).
6. **Contact** — Direct email (`hemacharantalluri@gmail.com`) with one-click **Copy** button, optional **Hire via Fiverr** button (shown when configured), and a validated frontend-only inquiry form (*Name, Email, Project type, optional Budget, Message*) producing a `mailto:` draft and copyable message.
7. **Footer** — 4-column layout (Brand, Navigation, Services, Email + dynamic Social links), oversized subtle serif wordmark, and dynamic copyright year.

---

## Running Locally

### VS Code Live Server (Recommended)
1. Open `d:\klyropixel` in VS Code.
2. Install the **Live Server** extension if not already installed.
3. Right-click `index.html` and select **Open with Live Server**.

### Python Local Server
```bash
cd d:\klyropixel
python -m http.server 8000
```
Open `http://localhost:8000` in your browser.

---

## Configuration Before Launch

All editable business settings live in **`SITE_CONFIG`** at the top of `script.js`:

```js
const SITE_CONFIG = {
  contactEmail: "hemacharantalluri@gmail.com",
  availabilityText: "Available for new projects worldwide",
  fiverrUrl: "", // Paste your live Fiverr profile/gig URL to reveal "Hire via Fiverr"
  socialLinks: {
    GitHub: "",
    LinkedIn: "",
    X: "",
    Dribbble: ""
  }
};
```

Blank `fiverrUrl` and `socialLinks` entries stay hidden automatically so no broken or placeholder links appear on your live site.

---

## Manual GitHub & Vercel Deployment

No Git or GitHub commands were run automatically. When ready to publish:

1. Create an empty repository on your preferred GitHub account.
2. Run inside `d:\klyropixel`:

```bash
git init
git add .
git commit -m "Initial commit: KlyroPixel portfolio website"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO>.git
git push -u origin main
```

3. Import the repository in [Vercel](https://vercel.com/), leave **Framework Preset** as **Other** (no build command or output directory required), and click **Deploy**.
4. After deployment, update `og:image` / `twitter:image` in `index.html` to absolute `https://` URLs if you want rich previews on WhatsApp, LinkedIn, or Fiverr.
