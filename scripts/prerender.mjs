import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { build } from 'vite'
import { products } from '../src/data/products.js'
import { christmasPages } from '../src/data/christmasPages.js'
import { productPageDetails, productPagePath, productPhotos } from '../src/data/productPages.js'

await build({
  publicDir: false,
  build: { ssr: 'src/entry-server.jsx', outDir: 'dist-ssr', emptyOutDir: true },
})
const { render } = await import('../dist-ssr/entry-server.js')
const template = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
const origin = 'https://malten-3-d.vercel.app'
const pages = [
  { path: '/disena-tu-llavero', file: 'disena-tu-llavero.html', title: 'Diseñá tu llavero personalizado | Malten 3D Lab', description: 'Creá un boceto de tu llavero con nombre o logo, elegí forma y colores y consultá el presupuesto con Malten 3D Lab en Minas.' },
  { path: '/arrepentimiento', file: 'arrepentimiento.html', title: 'Botón de arrepentimiento | Malten 3D Lab', description: 'Información y solicitud de arrepentimiento en compras a distancia de Malten 3D Lab.' },
  {
    path: '/', file: 'index.html',
    title: 'Malten 3D Lab | Impresión 3D y páginas web en Minas',
    description: 'Impresión 3D personalizada y creación de páginas web en Minas, Uruguay. Regalos, decoración, piezas funcionales y soluciones digitales para tu negocio.',
  },
  {
    path: '/productos', file: 'productos.html',
    title: 'Catálogo de productos impresos en 3D | Malten 3D Lab',
    description: 'Explorá el catálogo de Malten 3D Lab: lámparas, floreros, macetas, accesorios y exhibidores impresos en 3D. Consultá por tu modelo desde Minas, Uruguay.',
  },
]

function replaceRequired(html, pattern, replacement) {
  if (!(typeof pattern === 'string' ? html.includes(pattern) : pattern.test(html))) {
    throw new Error(`Missing HTML template field: ${pattern}`)
  }
  return html.replace(pattern, () => replacement)
}

await mkdir(new URL('../dist/fichas/', import.meta.url), { recursive: true })
for (const product of products) {
  const path = productPagePath(product.id)
  const description = christmasPages[product.id]?.description ?? productPageDetails[product.id]?.meta
  if (!description) throw new Error('Missing product page description: ' + product.id)
  const title = product.name + ' | Impresión 3D en Minas · Malten 3D Lab'
  pages.push({ path, file: path.slice(1), title: christmasPages[product.id] ? product.name + ' impreso en 3D | Malten 3D Lab' : title, description, product })
}

for (const page of pages) {
  let html = replaceRequired(template, '<!--app-html-->', render(page.path))
  html = replaceRequired(html, /<title>[^<]*<\/title>/, `<title>${escapeHtml(page.title)}</title>`)
  html = replaceRequired(html, /<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeHtml(page.description)}" />`)
  for (const [property, value] of [['og:title', page.title], ['og:description', page.description], ['og:url', origin + page.path]]) {
    html = replaceRequired(html, new RegExp(`<meta property="${property}" content="[^"]*"\\s*\\/>`), `<meta property="${property}" content="${escapeHtml(value)}" />`)
  }
  html = replaceRequired(html, /<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${origin + page.path}" />`)
  if (page.product) {
    const { name, priceUyu } = page.product
    const photos = productPhotos(page.product)
    const mainPhoto = photos[0]
    const shareImage = mainPhoto ? '<meta property="og:image" content="' + escapeHtml(origin + mainPhoto.image) + '" /><meta property="og:image:alt" content="' + escapeHtml(mainPhoto.alt) + '" />' : ''
    const productData = {
      '@context': 'https://schema.org',
      '@type': priceUyu == null ? 'Service' : 'Product',
      name,
      description: page.product.description,
      image: photos.map(photo => origin + photo.image),
      ...(priceUyu == null ? { provider: { '@type': 'Organization', name: 'Malten 3D Lab' } } : {
        brand: { '@type': 'Brand', name: 'Malten 3D Lab' },
        offers: {
          '@type': 'Offer',
          url: origin + page.path,
          price: priceUyu,
          priceCurrency: 'UYU',
        },
      }),
    }
    const productMarkup = '<script type="application/ld+json">' + JSON.stringify(productData).replaceAll('<', '\\u003c') + '</script>'
    html = replaceRequired(html, '</head>', shareImage + productMarkup + '</head>')

  }
  await writeFile(new URL(`../dist/${page.file}`, import.meta.url), html)
  console.log(`Prerendered ${page.path} → ${page.file}`)
}

function escapeHtml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

// Generate sitemap from the same route inventory used by the renderer.
const sitemapPages = pages.filter(page => page.path !== '/arrepentimiento')
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  sitemapPages.map(page => '  <url><loc>' + origin + page.path + '</loc></url>').join('\n') +
  '\n</urlset>\n'
await writeFile(new URL('../dist/sitemap.xml', import.meta.url), sitemap)
