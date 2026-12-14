import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrEntry = path.join(rootDir, 'dist-ssr', 'entry-server.js');
const SITE_URL = 'https://designgvinicius.vercel.app';

const personSchema = {
  '@type': 'Person',
  name: 'Vinícius Azeredo Moreira Leite',
  alternateName: 'Vinícius Azeredo',
  jobTitle: 'Designer Gráfico e Diretor de Arte',
  description:
    'Designer Gráfico com mais de 5 anos de experiência em identidade visual, redes sociais, direção de arte, UX/UI, CRO e projetos impressos.',
  url: SITE_URL,
  email: 'mailto:viniciusazeredomleite@hotmail.com',
  image: `${SITE_URL}/assets/Vinícius_Azeredo_Img.webp`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Belo Horizonte',
    addressRegion: 'MG',
    addressCountry: 'BR'
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Centro Universitário UNA'
  },
  knowsAbout: [
    'Design Gráfico',
    'Direção de Arte',
    'Redes Sociais',
    'Identidade Visual',
    'Design System',
    'UX/UI',
    'CRO',
    'Design Editorial',
    'Figma',
    'Adobe Photoshop',
    'Adobe Illustrator'
  ]
};

const ROUTES = [
  {
    path: '/',
    title: 'Vinícius Azeredo — Portfólio de Design Gráfico (5+ anos de experiência)',
    description:
      'Portfólio de Design Gráfico de Vinícius Azeredo com mais de 5 anos de experiência em redes sociais, direção de arte, identidade visual, UX/UI e projetos editoriais.',
    image: '/assets/hero-bullsbet.webp',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          name: 'Vinícius Azeredo — Portfólio de Design Gráfico',
          url: `${SITE_URL}/`,
          inLanguage: 'pt-BR'
        },
        personSchema,
        {
          '@type': 'ItemList',
          name: 'Cases de Portfólio',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Bullsbet', url: `${SITE_URL}/bullsbet` },
            { '@type': 'ListItem', position: 2, name: 'SevenX Jogão', url: `${SITE_URL}/jogao` },
            { '@type': 'ListItem', position: 3, name: 'Metropax — Moleskine', url: `${SITE_URL}/metropax-moleskine` },
            { '@type': 'ListItem', position: 4, name: 'Metropax — Wallpaper', url: `${SITE_URL}/metropax-wallpaper` }
          ]
        }
      ]
    }
  },
  {
    path: '/bullsbet',
    title: 'Bullsbet — Design Gráfico & Redes Sociais | Vinícius Azeredo',
    description:
      'Peças para Instagram e Telegram, banners, pop-ups e atualização do manual de marca da Bullsbet com foco em aquisição e retenção.',
    image: '/assets/hero-bullsbet.webp',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: 'Bullsbet — Design Gráfico & Redes Sociais',
      url: `${SITE_URL}/bullsbet`,
      image: `${SITE_URL}/assets/hero-bullsbet.webp`,
      inLanguage: 'pt-BR',
      author: personSchema,
      description:
        'Atuação como designer gráfico da Bullsbet, focado em peças para Instagram e Telegram, divulgação dos jogos da plataforma, atualização do manual de marca e aquisição/retenção.'
    }
  },
  {
    path: '/jogao',
    title: 'SevenX Jogão — Design Gráfico & Redes Sociais | Vinícius Azeredo',
    description:
      'Design gráfico para Instagram e Telegram, banners e campanhas de aquisição e retenção da SevenX Jogão.',
    image: '/assets/hero-jogao.webp',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: 'SevenX Jogão — Design Gráfico & Redes Sociais',
      url: `${SITE_URL}/jogao`,
      image: `${SITE_URL}/assets/hero-jogao.webp`,
      inLanguage: 'pt-BR',
      author: personSchema,
      description:
        'Design gráfico para redes sociais (Instagram e Telegram), banners promocionais dos jogos da plataforma, atualização do manual de marca e peças de aquisição e retenção.'
    }
  },
  {
    path: '/metropax-moleskine',
    title: 'Metropax Moleskine — Design Editorial | Vinícius Azeredo',
    description:
      'Moleskine corporativo desenvolvido para mídia kit e fornecedores da Metropax com capa roxo fosco soft touch, verniz localizado e miolo offset 90g creme.',
    image: '/assets/Moleskine/thumbmoleskine.webp',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: 'Metropax — Moleskine Corporativo',
      url: `${SITE_URL}/metropax-moleskine`,
      image: `${SITE_URL}/assets/Moleskine/thumbmoleskine.webp`,
      inLanguage: 'pt-BR',
      author: personSchema,
      description:
        'Papelaria corporativa premium para mídia kit e fornecedores da Metropax com capa soft touch roxo fosco, verniz centralizado na estrela e páginas offset 90g creme.'
    }
  },
  {
    path: '/metropax-wallpaper',
    title: 'Metropax Wallpaper — Direção de Arte | Vinícius Azeredo',
    description:
      'Série anual de 9 wallpapers institucionais (Janeiro Branco a Novembro Azul) criados para os computadores corporativos da Metropax.',
    image: '/assets/Wallpaper/thumwallpaper.webp',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: 'Metropax — Coleção de Wallpapers Institucionais',
      url: `${SITE_URL}/metropax-wallpaper`,
      image: `${SITE_URL}/assets/Wallpaper/thumwallpaper.webp`,
      inLanguage: 'pt-BR',
      author: personSchema,
      description:
        'Série de nove wallpapers sazonais e institucionais para os computadores da Metropax.'
    }
  },
  {
    path: '/sobre-mim',
    title: 'Sobre mim — Vinícius Azeredo | Designer Gráfico (5+ anos)',
    description:
      'Conheça a trajetória de Vinícius Azeredo Moreira Leite: mais de 5 anos em design gráfico, passagens por SevenX Gaming, Hipromed, Metropax e Super Compra do Dia.',
    image: '/assets/Vinícius_Azeredo_Img.webp',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: `${SITE_URL}/sobre-mim`,
      inLanguage: 'pt-BR',
      mainEntity: personSchema
    }
  }
];

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const { render } = await import(pathToFileURL(ssrEntry).href);

for (const route of ROUTES) {
  const appHtml = render(route.path);
  const fullUrl = `${SITE_URL}${route.path}`;
  const fullImage = `${SITE_URL}${route.image}`;
  const jsonLd = `<script type="application/ld+json">${JSON.stringify(route.schema)}</script>`;

  let html = template
    .replace('<!--app-html-->', appHtml)
    .replace('<!--json-ld-->', jsonLd)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="description" content="${escapeAttr(route.description)}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
      `<link rel="canonical" href="${fullUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:title" content="${escapeAttr(route.title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:description" content="${escapeAttr(route.description)}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:url" content="${fullUrl}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:image" content="${fullImage}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:image" content="${fullImage}" />`
    );

  const outFile =
    route.path === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.path.slice(1), 'index.html');

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, 'utf-8');
  console.log(`Prerendered ${route.path} -> ${path.relative(rootDir, outFile)}`);
}

fs.rmSync(path.join(rootDir, 'dist-ssr'), { recursive: true, force: true });
