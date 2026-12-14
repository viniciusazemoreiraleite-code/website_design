# Vinícius Azeredo (VA) — Portfólio de Design Gráfico

Portfólio interativo de **Vinícius Azeredo Moreira Leite**, Designer Gráfico e Diretor de Arte com mais de 5 anos de experiência em redes sociais, identidade visual, UX/UI, CRO e projetos editoriais.

## Stack
- **React 18 + Vite 6**
- **React Router 6** com rotas indexadas e pré-renderização estática (SSR/SSG)
- **GSAP + ScrollTrigger + Lenis** com suporte automático a `prefers-reduced-motion`
- **Assets 100% em WebP** com `loading="lazy"` e proporções preservadas

## Rotas Indexadas
| Rota | Conteúdo |
|---|---|
| `/` | Vitrine principal com seletor radial giratório e navegação por scroll |
| `/bullsbet` | Case Bullsbet — feed, carrosséis contínuos, banners e pop-ups |
| `/jogao` | Case SevenX Jogão — feed e banners promocionais |
| `/metropax-moleskine` | Case Metropax — Moleskine corporativo (papelaria premium) |
| `/metropax-wallpaper` | Case Metropax — Coleção anual de 9 wallpapers institucionais |
| `/sobre-mim` | Trajetória profissional, formação, cursos e filtro interativo de ferramentas |

## SEO, Acessibilidade & GEO
- **SSR/SSG:** `npm run build` gera HTML pré-renderizado com texto completo, `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph, Twitter Cards e **JSON-LD (`Person`, `WebSite`, `CreativeWork`, `ProfilePage`)** para cada rota.
- **GEO (Generative Engine Optimization):** `public/llms.txt`, `public/robots.txt` liberado para buscadores tradicionais e motores de IA, `public/sitemap.xml` e `vercel.json` com redirecionamentos 301.
- **Acessibilidade (WCAG 2.1 AA):** skip-link, foco visível em superfícies claras e escuras, gestão e retorno de foco no Lightbox, alvos de toque `>= 44×44px` e `prefers-reduced-motion` desativando scroll suave e parallax.

## Como rodar localmente
```bash
npm install
npm run dev
```

## Build de produção (Client + SSR Prerender)
```bash
npm run build
npm run preview
```

## Estrutura do Projeto
```text
├── public/
│   ├── assets/          # Imagens em WebP e CV em PDF
│   ├── llms.txt         # Resumo estruturado para motores de IA (GEO)
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/
│   └── prerender.mjs    # Pré-renderização HTML (SSR) de todas as rotas
├── src/
│   ├── components/      # Navbar, WheelSelector, SeamlessCarousel, Lightbox, Footer
│   ├── data/            # cases.js e about.js
│   ├── hooks/           # usePageMeta, useReducedMotion, useSmoothScroll
│   ├── pages/           # HomePage, CasePage, AboutPage
│   ├── styles/          # global.css
│   ├── App.jsx
│   ├── entry-server.jsx
│   └── main.jsx
├── DESIGN.md            # Documentação do Design System
└── vercel.json          # Redirects 301 e rewrites SPA
```
