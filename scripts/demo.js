import { mkdir, writeFile } from 'node:fs/promises'
import { build } from 'vite'

// Bundle the fonts, artwork, styles, and app into one offline file.
const result = await build({
  mode: 'demo',
  build: { write: false, assetsInlineLimit: Infinity },
})
const files = result.output
const icon = files.find(file => file.fileName.endsWith('.svg'))
const script = files.find(file => file.isEntry).code
const css = files.find(file => file.fileName.endsWith('.css')).source
const html = files.find(file => file.fileName === 'index.html').source
  .replace('./' + icon.fileName, 'data:image/svg+xml;base64,' + Buffer.from(icon.source).toString('base64'))
  .replace(/<script type="module"[^>]*><\/script>/, () => '<script type="module">' + script.replace(/<\/script/gi, '<\\/script') + '</script>')
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')

await mkdir('exports', { recursive: true })
await writeFile('exports/Lakshin-Khurana.html', html)
