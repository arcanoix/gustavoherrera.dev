# Gustavo Herrera — Personal Portfolio

[![Astro](https://img.shields.io/badge/Astro-7.x-BC52EE.svg?style=flat&logo=astro&logoColor=white)](https://astro.build)
[![React](https://img.shields.io/badge/React-19.x-61DAFB.svg?style=flat&logo=react&logoColor=black)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC.svg?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)

Company site for **Gustavo Herrera** ([@arcanoix](https://github.com/arcanoix)): automation, software development, and systems integration. Bilingual (English and Spanish), with 20+ years of practice since 2005.

Built with Astro, React, TypeScript source, and Tailwind CSS.

![Portfolio Cover](public/images/cover.png)

## Quick start

Use **Node.js 22.23.4 or newer** and npm. The development Docker image uses the latest Node.js 22 Alpine release.

```bash
git clone https://github.com/arcanoix/gustavoherrera.dev.git
cd gustavoherrera.dev
npm ci
npm run dev
```

Open [http://localhost:4321](http://localhost:4321). English is available at `/`; Spanish at `/es/`.

## Features

### Interactive hero

- **Orbital service panel:** Eight service nodes covering AI agents, RAG, SaaS, REST APIs, dashboards, mobile, web, and CFDI. Hovering over the stage pauses the orbit; hover, keyboard focus, or click selects a service and reveals its stack and description.
- **Responsive layout:** The orbital services become a stable, two-column grid on small screens, with a mouse-driven tilt effect on the desktop panel.
- **Business hero:** The headline states the practice (automation, software, and systems integration). The old role typewriter is not rendered.

### Portfolio and visual experience

- **English and Spanish routes:** Shared page components with language-specific navigation, copy, and case studies.
- **Case studies:** Tecnofact CFDI 4.0, DgCost, and FogonIA (in development), each with problem, solution, and result. Screenshots stay visible on small screens.
- **How we work:** Diagnosis, proposal, build, and measurement.
- **Background:** Skills, experience, and posts stay on the page, collapsed under the case studies.
- **Posts, about, and contact:** External article links, professional background, and direct contact and social links.
- **Light/dark themes:** Theme switching with localStorage persistence, a theme-aware constellation canvas, violet accents, and glass-style surfaces.
- **Motion preferences:** Reduced-motion handling for the orbital panel, hero interactions, and background effects.

The service panel is a visual presentation of capabilities, not a live service-health dashboard. Project previews are screenshots, not embedded applications.

## Development commands

| Command                   | Purpose                                                          |
| ------------------------- | ---------------------------------------------------------------- |
| `npm run dev`             | Start the Astro development server, normally at `localhost:4321` |
| `npm run build`           | Generate the production static site in `dist/`                   |
| `npm run preview`         | Serve the generated production build locally                     |
| `npm run astro -- --help` | Show Astro CLI commands and options                              |
| `npm run prettier`        | **Rewrite** files across the repository with Prettier            |

To check formatting without rewriting files:

```bash
npx prettier README.md --check
```

There is currently no dedicated test or typecheck script. The build command generates the site; it is not a standalone TypeScript typecheck.

### Docker development

With Docker and Docker Compose installed:

```bash
docker compose up --build
```

Open [http://localhost:4321](http://localhost:4321). The development image uses Node 22 Alpine, installs dependencies with `npm ci`, and binds Astro to `0.0.0.0`. Compose mounts the source, keeps container dependencies in a named volume, and enables polling for file changes.

This setup is for local development, not production deployment. To stop it:

```bash
docker compose down
```

## Updating content

Most portfolio content is stored as language-keyed TypeScript data, not Astro Content Collections. Update both language variants when changing content.

| What to update                                              | File                                                                          |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Shared translated labels, metadata, hero/about/contact copy | `src/i18n/ui.ts`                                                              |
| Translation lookup and fallback behavior                    | `src/i18n/utils.ts`                                                           |
| Projects and screenshot references                          | `src/content/projects.ts`                                                     |
| Skill categories and entries                                | `src/content/skills.ts`                                                       |
| Professional experience                                     | `src/content/experiences.ts`                                                  |
| External article entries                                    | `src/content/posts.ts`                                                        |
| Service labels, stacks, and descriptions                    | `src/components/HeroCorePanel.tsx`                                            |
| Services and the four-step process                          | `src/components/ServicesSection.astro`, `src/components/ProcessSection.astro` |
| Shared sections and contact links                           | `src/components/HomeContent.astro`                                            |
| Global colors, typography, and responsive styles            | `src/styles/globals.css`                                                      |
| Images and other public assets                              | `public/`                                                                     |

Public assets are served from the site root: `public/images/cover.png` is available as `/images/cover.png`.

### Analytics

`src/components/GoogleAnalytics.astro` contains the Google Analytics measurement ID and is included by the shared layout. `gtag/js` and `gtag("config", ...)` run only when `location.hostname` is exactly `www.gustavoherrera.dev` or `gustavoherrera.dev`, so local hosts, `127.0.0.1`, and Vercel previews do not load Analytics or send hits. WhatsApp clicks send `click_whatsapp`, diagnosis buttons send `click_diagnostico`, and the Freelancer reviews link sends `click_freelancer`. Replace or remove this integration before reusing the site for another portfolio.

## Project structure

```text
├── public/                    # Public images, icons, and media
│   └── images/                # Portfolio cover and project screenshots
├── src/
│   ├── components/            # Shared sections, React islands, and Astro components
│   │   ├── ui/                # Reusable UI primitives
│   │   ├── HomeContent.astro  # Page sections shared by both languages
│   │   ├── HeroCorePanel.tsx  # Interactive orbital service panel
│   │   ├── ServicesSection.astro
│   │   └── ProcessSection.astro
│   ├── content/               # Language-keyed portfolio data
│   ├── i18n/                  # Translated strings and lookup helpers
│   ├── layouts/               # Shared page shell, metadata, and integrations
│   ├── lib/                   # Shared utilities
│   ├── pages/
│   │   ├── index.astro        # English homepage: /
│   │   └── es/index.astro     # Spanish homepage: /es/
│   └── styles/               # Global styles and Tailwind imports
├── astro.config.mjs           # Astro integrations and locale configuration
├── compose.yaml               # Local development container setup
├── Dockerfile.dev             # Node 22 development image
├── package.json               # Dependencies and npm scripts
├── package-lock.json          # Locked dependency tree
└── tailwind.config.mjs        # Tailwind configuration
```

## Stack

- **Rendering:** Astro 7 static generation with hydrated React 19 islands for interactive sections.
- **Source:** Astro components and TypeScript/TSX.
- **Styling:** Tailwind CSS 3.4, global CSS, and component-scoped styles.
- **UI:** Radix UI primitives, Lucide, and React Icons.
- **Tooling:** Prettier with the Astro plugin; Docker Compose for optional local development.

## Author

**Gustavo Herrera / Arcanoix**

- GitHub: [@arcanoix](https://github.com/arcanoix)
- LinkedIn: [in/thavoo](https://www.linkedin.com/in/thavoo/)
- DEV: [dev.to/arcanoix](https://dev.to/arcanoix)
- Freelancer: [freelancer.com/u/gustavoherrera84](https://www.freelancer.com/u/gustavoherrera84)
- X: [@arcanoix\_](https://x.com/arcanoix_)
- WhatsApp: [+58 412-1367894](https://wa.me/584121367894)
- Email: [gustavoh.2312@gmail.com](mailto:gustavoh.2312@gmail.com)

## License

Licensed under the [Apache-2.0 License](LICENSE).
