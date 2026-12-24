# Diya Vijay Bhai Bokha — Personal Portfolio Website

A modern, responsive black-and-purple personal portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**. Supports both **Dark Mode** (default) and **Light Mode** with smooth transitions and reduced-motion accessibility.

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   ├── images/          # Future project screenshots or images
│   └── resume/          # Place Diya-Bokha-Resume.pdf here to enable download
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Education.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Interests.jsx
│   │   ├── Resume.jsx
│   │   ├── ResumeModal.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── SectionHeader.jsx
│   │   └── TechIcon.jsx
│   ├── data/
│   │   └── portfolio.js # Single file to update personal info, projects & links
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Updating Content

All editable data lives in **`src/data/portfolio.js`**:

1. **Projects**: Add entries to `PROJECTS` using the documented schema — the empty state automatically switches to a responsive `ProjectCard` grid.
2. **Resume PDF**: Save your resume at `public/resume/Diya-Bokha-Resume.pdf`. The download buttons verify the file automatically before triggering a download.
3. **Social Links**: Replace the empty `url` strings for GitHub, LinkedIn, and Instagram inside `CONTACT_CONFIG.socials`.
4. **Contact Form Backend**: Set `CONTACT_CONFIG.formEndpoint` to a POST endpoint (e.g., Formspree or Web3Forms) to send messages directly. Until then, the form validates inputs client-side and offers a pre-filled `mailto:` fallback.

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```
