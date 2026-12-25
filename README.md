<div align="center">

# Cafe Hannah

**The website for Cafe Hannah — a cosy coffee café in I.C. Colony, Borivali West, Mumbai.**

A single-page React site with the café's full menu (115 dishes and drinks), photo-led dish cards, a gallery and directions.

[Report an issue](https://github.com/AayushShah2007/cafe-hannah/issues) · [View the code](https://github.com/AayushShah2007/cafe-hannah)

</div>

![Cafe Hannah home page on desktop](docs/preview-hero.jpg)

## About

Cafe Hannah is a neighbourhood coffee café at Shop No. 4, Siddharth Chambers, I.C. Colony Cross Road No. 6, Borivali West, Mumbai 400103. It is rated **4.8 out of 5** from 46 Google ratings.

This repository holds the café's website. It is a static front-end site: no backend, no database, no ordering or payments. Visitors can read the story, browse the menu, look at the gallery and open the café's location in Google Maps.

## Screenshots

| Menu board | Dish card |
| --- | --- |
| ![Menu board with dish photos and "Goes well with" suggestions](docs/preview-menu.jpg) | ![Dish card with photo, description and pairings](docs/preview-dish-card.jpg) |

<div align="center">
  <img src="docs/preview-phone.jpg" width="270" alt="Cafe Hannah on a phone: title and hero photo on the first screen" />
  <p><em>Phone view — title and hero photo fit the first screen.</em></p>
</div>

## Features

- **Hero slideshow** — three café photos with a slow zoom, dot controls and a pause button. Sharp images, no blur.
- **Full menu board** — all 115 dishes and drinks across 9 sections, with real names and prices.
  - Live search that matches names, descriptions and options. Press `/` to jump to the search box.
  - Category pills that highlight the section you are reading and scroll to a section on tap.
  - A photo on every dish row.
- **Dish cards** — tap any dish to open a card with its photo, name, price, what it is in it, options, extra facts (calories or the five steps for "Build Your Own Bowl") and **Goes well with**: three suggested items. Tap a suggestion to switch the card to that dish.
- **Gallery** — photo grid with a full-screen viewer. Use the arrow keys, swipe on touch screens, or press Esc to close.
- **Menu-only motion** — drifting dust and coffee beans move only inside the dark menu section. They stop when the section is off screen and turn off when the device asks for reduced motion.
- **Works on every screen** — tested from 280px phones up to 1920px desktops. On phones the hero photo sits on the first screen, and the menu opens as a full panel under the top bar.
- **Easy to use with a keyboard and screen reader** — skip link, visible focus rings, labelled buttons, focus moves into dialogs and returns when they close, Esc closes dialogs.
- **Ready to share** — page title, description, Open Graph and Twitter cards, favicon, and local-business structured data for Google.

## Tech stack

| Part | Used |
| --- | --- |
| UI | [React 19](https://react.dev) |
| Build tool | [Vite 7](https://vite.dev) |
| Icons | [lucide-react](https://lucide.dev) |
| Styles | Plain CSS with custom properties (no CSS framework) |
| Fonts | Fraunces and Manrope from Google Fonts |

## Getting started

You need **Node.js 20.19+ or 22.12+** and npm.

```bash
git clone https://github.com/AayushShah2007/cafe-hannah.git
cd cafe-hannah
npm install
npm run dev
```

Open <http://localhost:5173> in your browser.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the local dev server with hot reload |
| `npm run build` | Make the production build in `dist/` |
| `npm run preview` | Serve the production build locally |

## Project structure

```
cafe-hannah/
├── public/                  # Favicon and social share image
├── docs/                    # Screenshots used in this README
├── src/
│   ├── assets/images/       # Optimised WebP photos
│   ├── components/          # One folder-level block per page section
│   │   ├── Navbar.jsx       # Top bar, mobile menu panel
│   │   ├── Hero.jsx         # Hero copy and photo slideshow
│   │   ├── About.jsx        # Our story
│   │   ├── Bestsellers.jsx  # Guest favourites
│   │   ├── Menu.jsx         # Menu board: search, tabs, rows
│   │   ├── DishCard.jsx     # Dish card dialog with pairings
│   │   ├── MenuParticles.jsx# Menu-only dust and beans
│   │   ├── Gallery.jsx      # Photo grid and lightbox
│   │   ├── WhyVisit.jsx     # Why visit highlights
│   │   ├── Contact.jsx      # Address, map, directions
│   │   └── Footer.jsx       # Footer and back to top
│   ├── data/
│   │   ├── cafeData.js      # Name, address, rating, links, highlights
│   │   ├── menuData.js      # All menu items, prices, descriptions, pairings
│   │   ├── menuImages.js    # Which photo each dish uses
│   │   └── galleryData.js   # Gallery photos and captions
│   ├── hooks/               # Scroll reveal, active section
│   ├── App.jsx              # Page order
│   └── index.css            # Colours, type, shared styles
├── CREDITS.md               # Sources for the placeholder photos
└── index.html               # Meta tags and structured data
```

## Editing the content

| To change | Edit |
| --- | --- |
| Address, rating, Google Maps links, highlights | `src/data/cafeData.js` |
| Menu items, prices, descriptions, pairings | `src/data/menuData.js` |
| Dish photos | `src/assets/images/` and `src/data/menuImages.js` |
| Gallery photos | `src/data/galleryData.js` |
| Colours, fonts, spacing | `src/index.css` (the `:root` variables) |

### About the menu data

- **Names and prices** come from Cafe Hannah's own menu, as published on Swiggy Dineout (checked December 2026). Prices can change, so the site tells visitors to confirm at the café.
- **Dish descriptions** are short tasting notes written for this site. They are not the café's official wording.
- **"Goes well with" pairings** are serving ideas, not café recommendations.

### Details not added yet

Cafe Hannah's phone number, opening hours and Instagram handle are not confirmed. They are set to `null` in `src/data/cafeData.js` and stay hidden on the site. Add a value there and the footer and contact section will show it.

## Before a public launch

- [ ] Replace the placeholder photos with real Cafe Hannah photos (see [CREDITS.md](CREDITS.md)).
- [ ] Add the café's phone number, opening hours and Instagram in `src/data/cafeData.js`.
- [ ] Set the final domain in `index.html` (canonical, `og:url`, `og:image`).
- [ ] Check the menu prices with the café.
- [ ] Deploy (for example to Vercel or Netlify) and test on a real phone.

## Photo credits

All photos are placeholders. Unsplash photos are used under the Unsplash License. Dish placeholders come from Wikipedia / Wikimedia Commons and are used under Creative Commons licences. Full list: [CREDITS.md](CREDITS.md). Replace them with real café photos before launch.

## Author

**Aayush Shah** — [github.com/AayushShah2007](https://github.com/AayushShah2007)

## Licence

No licence file has been added to this repository yet.
