# Deepanjal Shukla — Developer Portfolio

A developer portfolio built with **React**, **Vite**, and **Tailwind CSS**, featuring my work in AI retrieval evaluation and full-stack engineering as a Computer Science student at NIT Sikkim (class of 2028).

## Live Demo

[View portfolio](https://portfolio-alpha-nine-0b6a1mvm9h.vercel.app/)

## Features

- **Hero** — Introduction, profile image, resume CTA, and social links
- **About** — Background, education focus, skills summary, interests, and career goals
- **Skills** — Technologies grouped by category (Frontend, Backend, Languages, Tools)
- **Projects** — Three featured projects with benchmark visuals and a screenshot, followed by a collapsible project archive
- **Case study** — Standalone write-up on the AI Chat Memory ranking fix and regression test
- **Achievements** — Timeline layout with photos inside each card
- **Contact** — Direct email and copy-to-clipboard, location, and social links
- **Work with me** — Freelance packages for retrieval audits and AI feature development
- **Footer** — Quick navigation, contact details, social icons, and back-to-top link
- **Responsive navbar** — Sticky header with mobile menu

## Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI components |
| [Vite 8](https://vite.dev/) | Dev server and build tool |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling via `@apply` in component CSS files |
| [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) | Linting |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (22.12 or newer; the locked Vite version requires Node.js 20.19+ or 22.12+)
- npm

### Installation

```bash
git clone https://github.com/Deepanjal-s/Portfolio.git
cd Portfolio
npm install
```

### Development

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```
Portfolio/
├── case-studies/              # Standalone HTML case studies
├── public/                    # Static assets served as-is
│   ├── achievements/          # Achievement photos
│   ├── deepanjal-portrait.webp  # Hero profile image
│   └── Deepanjal_shukla_Resume.pdf               # Resume download
├── src/
│   ├── components/
│   │   ├── About/               # About section + aboutConfig.js
│   │   ├── Achievements/        # Timeline achievements + achievementsConfig.js
│   │   ├── Contact/             # Contact details + contactConfig.js
│   │   ├── Footer/              # Footer + footerConfig.js
│   │   ├── Hero/                # Hero section + heroConfig.js
│   │   ├── Navbar/              # Navigation + navConfig.js
│   │   ├── projects/            # Projects grid + projectsConfig.js
│   │   └── Skills/              # Skills categories + skillsConfig.js
│   ├── pages/
│   │   └── Home.jsx             # Main page composing all sections
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                # Tailwind entry
├── package.json
└── vite.config.js
```

## Customization

Content is separated from UI in `*Config.js` files. Update these to change text, links, and data without editing component logic.

| File | What to edit |
|---|---|
| `src/components/Hero/heroConfig.js` | Name, role, bio, profile image, social links, CTAs |
| `src/components/About/aboutConfig.js` | Introduction, education, interests, goals |
| `src/components/Skills/skillsConfig.js` | Skill categories and tags |
| `src/components/projects/projectsConfig.js` | Project titles, descriptions, tech, links |
| `src/components/Achievements/achievementsConfig.js` | Achievements, highlights, images |
| `src/components/Contact/contactConfig.js` | Email, location, social links |
| `src/components/Footer/footerConfig.js` | Footer tagline and contact info |
| `src/components/Navbar/navConfig.js` | Navigation links |

### Static Assets

Place files in the `public/` folder:

| Path | Used for |
|---|---|
| `public/deepanjal-portrait.webp` | Hero profile photo |
| `public/portfolio-share.jpg` | Social link preview |
| `public/wdc-learning-portal.webp` | WDC project screenshot |
| `public/Deepanjal_shukla_Resume.pdf` | Resume download button |
| `public/achievements/Isih.jpg` | SIH achievement photo |
| `public/achievements/AlgoUni.jpg` | AlgoUniversity achievement photo |
| `public/achievements/udgam_photo.jpg` | Photography competition photo |
| `public/achievements/WDC.jpg` | Web Development Cell photo |

Paths in config files must match these filenames.

## Deployment

Build the project and deploy the `dist/` folder to any static host:

```bash
npm run build
```

Popular options: [Vercel](https://vercel.com/), [Netlify](https://www.netlify.com/), [GitHub Pages](https://pages.github.com/).

## Contact

- **Email:** [deepanjalshukla720@gmail.com](mailto:deepanjalshukla720@gmail.com)
- **GitHub:** [@Deepanjal-s](https://github.com/Deepanjal-s)
- **LinkedIn:** [deepanjal-shukla](https://linkedin.com/in/deepanjal-shukla)

## License

This project is for personal portfolio use.
