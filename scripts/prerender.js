import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { parseArgs } from 'node:util'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { build, createServer } from 'vite'

const { values: { mode = 'production' } } = parseArgs({
  options: { mode: { type: 'string', short: 'm' } },
})

const home = 'https://lakshin-khurana.vercel.app/'
const year = new Date().getFullYear()
const projects = [
  {
    slug: 'kodeks',
    title: 'How Kodeks Reviews Code Across Files — Lakshin Khurana',
    description: 'Trace how Kodeks follows function calls across files and checks which changed lines should receive GitHub pull request feedback.',
  },
  {
    slug: 'music-transformer',
    title: 'Why Predicting Padding Made My Music Model Look Accurate — Lakshin Khurana',
    description: 'See how masking padding changed the way Lakshin Khurana evaluated a Transformer trained on Bach chorales, and hear its generated melody.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      url: home,
      mainEntity: {
        '@type': 'Person',
        '@id': home + '#lakshin-khurana',
        name: 'Lakshin Khurana',
        alternateName: 'lakshinkhurana',
        url: home,
        sameAs: [
          'https://github.com/lakshinkhurana',
          'https://www.linkedin.com/in/lakshin-khurana-b610402a1/',
        ],
      },
    },
    { '@type': 'WebSite', name: 'Lakshin Khurana', url: home },
  ],
}

const htmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }

function escapeHtml(value) {
  return value.replace(/[&<>"]/g, character => htmlEntities[character])
}

await build({ mode })

const template = await readFile('dist/index.html', 'utf8')
const urls = []
const vite = await createServer({
  mode,
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, ws: false, watch: null },
})

try {
  const { default: Portfolio } = await vite.ssrLoadModule('/src/Portfolio.jsx')
  const { default: ProjectPage } = await vite.ssrLoadModule('/src/ProjectPage.jsx')

  for (const project of [null, ...projects]) {
    const path = project ? `projects/${project.slug}/` : ''
    const element = project ? createElement(ProjectPage, { slug: project.slug }) : createElement(Portfolio, { year })
    const url = home + path
    urls.push(url)
    const canonical = `<link rel="canonical" href="${url}" />`
    let html = template

    if (project) {
      html = html
        .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(project.title)}</title>`)
        .replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/, () => `<meta name="description" content="${escapeHtml(project.description)}" />`)
    }

    const metadata = project
      ? canonical
      : canonical + `\n    <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`
    const pageData = project ? `data-project="${project.slug}"` : `data-year="${year}"`
    html = html
      .replace('</head>', () => `  ${metadata}\n  </head>`)
      .replace('<div id="root"></div>', () => `<div id="root" ${pageData}>${renderToString(element)}</div>`)

    const output = join('dist', path, 'index.html')
    if (!html.includes('<h1>') || !html.includes(canonical)) {
      throw new Error(`Missing prerendered content or canonical URL for ${url}`)
    }
    await mkdir(dirname(output), { recursive: true })
    await writeFile(output, html)
  }
} finally {
  await vite.close()
}

await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`)
