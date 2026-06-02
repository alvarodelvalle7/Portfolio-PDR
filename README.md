# Pablo del Rincón — Portfolio

Personal portfolio for **Pablo del Rincón**, filmmaker and creative director. Built with Astro, Tailwind CSS v4, and vanilla TypeScript.

---

## Features

- **Hero reel** — Autoplaying, muted YouTube video that fills the viewport on desktop
- **Project grid** — Responsive card grid sourced from a single data file; title revealed on hover
- **Project detail pages** — Full embed with role badges, description, and prev/next navigation
- **Gallery** — Responsive photo grid with a lightbox modal, arrow-key navigation, and image counter
- **About page** — Bio, role cards, tools carousel, and scroll-triggered language proficiency bars
- **Responsive navigation** — Desktop dropdown mega-menu + full-screen mobile overlay
- **Client-side routing** — Smooth page transitions via Astro's `<ClientRouter />`
- **SEO** — Per-page `<title>`, `<meta description>`, and Open Graph / Twitter Card tags
- **Accessibility** — Semantic HTML, ARIA roles, keyboard navigation, focus management

---

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| [Astro](https://astro.build) | ^6.3.6 | Static site framework |
| [Tailwind CSS](https://tailwindcss.com) | ^4.3.0 | Utility-first styling |
| TypeScript | strict | Type safety |
| Vanilla JS | — | Client-side interactivity |

---

## Getting Started

Requires **Node.js ≥ 22.12.0**.

```bash
npm install       # install dependencies
npm run dev       # dev server at http://localhost:4321
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

---

## Project Structure

```
portfolio-pablo/
├── public/
│   ├── about_img/           # Profile and banner images
│   ├── icons/               # Adobe product icons (PNG)
│   ├── img_projects/        # Project thumbnail images
│   └── logo.jpeg            # Favicon / site logo
│
├── src/
│   ├── assets/
│   │   ├── gallery/         # Photography images (70+) — auto-imported
│   │   └── Oswald-VariableFont_wght.ttf
│   │
│   ├── components/
│   │   ├── Navbar.astro     # Desktop dropdown + mobile overlay
│   │   └── Footer.astro     # Site footer with navigation links
│   │
│   ├── data/
│   │   └── projects.ts      # Single source of truth for all project data
│   │
│   ├── layouts/
│   │   └── MainLayout.astro # HTML shell (meta tags, Navbar, Footer)
│   │
│   ├── pages/
│   │   ├── index.astro      # Homepage — hero reel + project grid
│   │   ├── about.astro      # About — bio, roles, tools, languages
│   │   ├── gallery.astro    # Photo gallery with lightbox
│   │   └── projects/
│   │       └── [slug].astro # Dynamic project detail page
│   │
│   └── styles/
│       └── global.css       # Tailwind import + Oswald font
│
├── astro.config.mjs
└── package.json
```

---

## Adding a New Project

All project data lives in one place: `src/data/projects.ts`.

**1. Add the thumbnail** to `public/img_projects/your-project.jpg`

**2. Add the entry** to the `projects` array:

```typescript
{
  slug: "your-project",                           // URL → /projects/your-project
  thumbnailImage: "/img_projects/your-project.jpg",
  eyebrow: "Projects",
  title: "Your Project Title",
  roles: [role("Direction"), role("Editing")],    // pick from ROLE_COLORS keys
  description: [
    "First paragraph describing the project.",
    "Optional second paragraph.",
  ],
  videoType: "youtube",                           // "youtube" | "vimeo"
  videoEmbedUrl: "https://www.youtube.com/embed/VIDEO_ID",
},
```

That's it. The homepage grid, the navbar dropdown, the static route, and the prev/next navigation are all generated automatically.

> **Tip:** To add a new role badge colour, add an entry to the `ROLE_COLORS` map at the top of `projects.ts`. TypeScript will enforce it immediately.

---

## Adding Gallery Photos

Drop images (JPG, PNG, WEBP, AVIF) into `src/assets/gallery/`. They are imported automatically via `import.meta.glob` and sorted numerically by filename — no code changes needed.

---

## Customisation Reference

| What to change | Where |
|---|---|
| Bio text | `src/pages/about.astro` → `bioParagraphs` |
| Role cards | `src/pages/about.astro` → `roles` |
| Skill slides | `src/pages/about.astro` → `skillSlides` |
| Language levels | `src/pages/about.astro` → `languages` |
| Hero reel video | `src/pages/index.astro` → `FEATURED_VIDEO_ID` / `FEATURED_SLUG` |
| Social links | `src/pages/about.astro` and `src/components/Footer.astro` |
| Contact email | `src/components/Navbar.astro` and `src/components/Footer.astro` |
| Role badge colours | `src/data/projects.ts` → `ROLE_COLORS` |
| Default SEO description | `src/layouts/MainLayout.astro` → `description` default |

---

## Deployment

The build output (`dist/`) is fully static and compatible with any static host.

| Platform | Setup |
|---|---|
| **Vercel** | Connect repo · build command `npm run build` · output dir `dist` |
| **Netlify** | Same as Vercel |
| **GitHub Pages** | Use the official [Astro GitHub Action](https://docs.astro.build/en/guides/deploy/github/) |

---

## License

All visual content (video, photography, brand assets) is the intellectual property of Pablo del Rincón and the respective clients. The site code is provided for reference purposes.
