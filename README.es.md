# Pablo del Rincón — Portfolio

Portfolio personal de **Pablo del Rincón**, cineasta y director creativo. Construido con Astro, Tailwind CSS v4 y TypeScript.

---

## Funcionalidades

- **Reel hero** — Vídeo de YouTube con reproducción automática, silenciado y en bucle
- **Cuadrícula de proyectos** — Cuadrícula responsiva de tarjetas generada desde un único archivo de datos; el título se revela al pasar el ratón
- **Páginas de detalle de proyecto** — Embed de vídeo completo con insignias de rol, descripción y navegación anterior/siguiente
- **Galería** — Cuadrícula de fotos con modal de lightbox, navegación con teclas de flecha y contador de imágenes
- **Página de presentación** — Bio, tarjetas de roles, carrusel de herramientas y barras de idioma animadas al hacer scroll
- **Navegación responsiva** — Menú desplegable mega-menú en escritorio + overlay de pantalla completa en móvil
- **Enrutamiento del lado del cliente** — Transiciones de página animadas mediante `<ClientRouter />` de Astro
- **SEO** — `<title>`, `<meta description>`, Open Graph y Twitter Card por página
- **Accesibilidad** — HTML semántico, roles ARIA, navegación por teclado, gestión del foco

---

## Tecnologías

| Herramienta | Versión | Propósito |
|---|---|---|
| [Astro](https://astro.build) | ^6.3.6 | Framework de sitio estático |
| [Tailwind CSS](https://tailwindcss.com) | ^4.3.0 | Estilos por clases de utilidad |
| TypeScript | strict | Tipado estático |
| Vanilla JS | — | Interactividad del lado del cliente |

---

## Primeros pasos

Requiere **Node.js ≥ 22.12.0**.

```bash
npm install       # instalar dependencias
npm run dev       # servidor de desarrollo en http://localhost:4321
npm run build     # compilación de producción → dist/
npm run preview   # previsualizar la compilación de producción en local
```

---

## Estructura del proyecto

```
portfolio-pablo/
├── public/
│   ├── about_img/           # Fotos de perfil y banners
│   ├── icons/               # Iconos de productos Adobe (PNG)
│   ├── img_projects/        # Miniaturas de los proyectos
│   └── logo.jpeg            # Favicon / logotipo del sitio
│
├── src/
│   ├── assets/
│   │   ├── gallery/         # Imágenes de fotografía (70+) — importadas automáticamente
│   │   └── Oswald-VariableFont_wght.ttf
│   │
│   ├── components/
│   │   ├── Navbar.astro     # Barra de navegación (desplegable escritorio + overlay móvil)
│   │   └── Footer.astro     # Pie de página con enlaces de navegación
│   │
│   ├── data/
│   │   └── projects.ts      # Fuente única de datos de todos los proyectos
│   │
│   ├── layouts/
│   │   └── MainLayout.astro # Estructura HTML global (meta tags, Navbar, Footer)
│   │
│   ├── pages/
│   │   ├── index.astro      # Inicio — reel hero + cuadrícula de proyectos
│   │   ├── about.astro      # Sobre mí — bio, roles, herramientas, idiomas
│   │   ├── gallery.astro    # Galería de fotos con lightbox
│   │   └── projects/
│   │       └── [slug].astro # Página de detalle dinámica por proyecto
│   │
│   └── styles/
│       └── global.css       # Importación de Tailwind + fuente Oswald
│
├── astro.config.mjs
└── package.json
```

---

## Añadir un nuevo proyecto

Todos los datos de los proyectos viven en un único lugar: `src/data/projects.ts`.

**1. Añadir la miniatura** en `public/img_projects/tu-proyecto.jpg`

**2. Añadir la entrada** al array `projects`:

```typescript
{
  slug: "tu-proyecto",                              // URL → /projects/tu-proyecto
  thumbnailImage: "/img_projects/tu-proyecto.jpg",
  eyebrow: "Projects",
  title: "Título de tu proyecto",
  roles: [role("Direction"), role("Editing")],      // elige entre las claves de ROLE_COLORS
  description: [
    "Primer párrafo que describe el proyecto.",
    "Segundo párrafo opcional.",
  ],
  videoType: "youtube",                             // "youtube" | "vimeo"
  videoEmbedUrl: "https://www.youtube.com/embed/VIDEO_ID",
},
```

Eso es todo. La cuadrícula del inicio, el desplegable de la barra de navegación, la ruta estática y la navegación anterior/siguiente se generan automáticamente.

> **Consejo:** Para añadir un nuevo color de insignia de rol, agrega una entrada al objeto `ROLE_COLORS` al inicio de `projects.ts`. TypeScript lo validará inmediatamente.

---

## Añadir fotos a la galería

Coloca las imágenes (JPG, PNG, WEBP, AVIF) en `src/assets/gallery/`. Se importan automáticamente mediante `import.meta.glob` y se ordenan numéricamente por nombre de archivo. No es necesario modificar ningún archivo de código.

---

## Referencia de personalización

| Qué cambiar | Dónde |
|---|---|
| Texto de bio | `src/pages/about.astro` → `bioParagraphs` |
| Tarjetas de roles | `src/pages/about.astro` → `roles` |
| Diapositivas de herramientas | `src/pages/about.astro` → `skillSlides` |
| Niveles de idioma | `src/pages/about.astro` → `languages` |
| Vídeo reel hero | `src/pages/index.astro` → `FEATURED_VIDEO_ID` / `FEATURED_SLUG` |
| Redes sociales | `src/pages/about.astro` y `src/components/Footer.astro` |
| Email de contacto | `src/components/Navbar.astro` y `src/components/Footer.astro` |
| Colores de insignias de rol | `src/data/projects.ts` → `ROLE_COLORS` |
| Descripción SEO predeterminada | `src/layouts/MainLayout.astro` → valor por defecto de `description` |

---

## Despliegue

La salida del build (`dist/`) es completamente estática y compatible con cualquier servicio de hosting estático.

| Plataforma | Configuración |
|---|---|
| **Vercel** | Conectar repositorio · comando de build `npm run build` · directorio de salida `dist` |
| **Netlify** | Igual que Vercel |
| **GitHub Pages** | Usar la [GitHub Action oficial de Astro](https://docs.astro.build/en/guides/deploy/github/) |

---

## Licencia

Todo el contenido visual (vídeos, fotografías, activos de marca) es propiedad intelectual de Pablo del Rincón y los clientes correspondientes. El código del sitio se proporciona únicamente con fines de referencia.
