# Diya Vijay Bhai Bokha — Futuristic Personal Portfolio

An award-inspired, futuristic dark personal portfolio built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Highlights

- Deep obsidian black (`#030306`) and midnight navy (`#070B1A`) sections with electric purple, violet, and blue gradients
- Sculptural 3D-inspired floating glass geometry in the Hero (no avatar or photo)
- Luxury editorial typography (`Syne`, `Space Grotesk`, `Inter`, `JetBrains Mono`)
- Desktop custom glowing cursor, cinematic preloader curtain, magnetic buttons, 3D tilt spotlight skill cards, scroll-linked laser timeline, and floating scroll-progress back-to-top button
- Responsive fullscreen editorial mobile menu and full `prefers-reduced-motion` support

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Preloader.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── MagneticButton.jsx
│   │   ├── TiltCard.jsx
│   │   ├── FloatingShapes.jsx
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Journey.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── BackToTop.jsx
│   │   ├── SectionHeader.jsx
│   │   └── TechIcon.jsx
│   ├── data/
│   │   └── portfolio.js   # Update projects, social links & contact endpoint here
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Updating Content

All editable content lives in **`src/data/portfolio.js`**:

- **Projects**: Add real project objects to `PROJECTS`. The showcase automatically switches from the upcoming-projects design to a responsive `ProjectCard` grid.
- **Social Links**: Add real `https://` links inside `CONTACT_CONFIG.socials`. They remain hidden until real URLs are provided.
- **Contact Form Email Delivery**: Add a POST endpoint (e.g. Formspree or Web3Forms) to `CONTACT_CONFIG.formEndpoint`. Until then, the form validates client-side and opens a pre-filled `mailto:` email link.

## Local Preview

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production Build & Publishing

```bash
npm run build
npm run preview
```

The production bundle is generated in `dist/`. To publish online:

- **Vercel**: Push this folder to GitHub → import repository in [vercel.com](https://vercel.com) → deploy (auto-detects Vite).
- **Netlify**: Drag and drop the generated `dist/` folder into [app.netlify.com/drop](https://app.netlify.com/drop), or connect your GitHub repo with build command `npm run build` and publish directory `dist`.
- **Cloudflare Pages**: Connect your GitHub repo with build command `npm run build` and output directory `dist`.
