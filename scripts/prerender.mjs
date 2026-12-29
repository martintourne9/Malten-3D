import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { build } from 'vite'
import { products } from '../src/data/products.js'
import { christmasPages, christmasPagePath } from '../src/data/christmasPages.js'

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
for (const product of products.filter(item => christmasPagePath(item.id))) {
  const path = christmasPagePath(product.id)
  pages.push({ path, file: path.slice(1), title: product.name + ' impreso en 3D | Malten 3D Lab', description: christmasPages[product.id].description, product })
}

for (const page of pages) {
  let html = replaceRequired(template, '<!--app-html-->', render(page.path))
  html = replaceRequired(html, /<title>[^<]*<\/title>/, `<title>${page.title}</title>`)
  html = replaceRequired(html, /<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${page.description}" />`)
  for (const [property, value] of [['og:title', page.title], ['og:description', page.description], ['og:url', origin + page.path]]) {
    html = replaceRequired(html, new RegExp(`<meta property="${property}" content="[^"]*"\\s*\\/>`), `<meta property="${property}" content="${value}" />`)
  }
  html = replaceRequired(html, /<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${origin + page.path}" />`)
  if (page.product) {
    const { name, image, alt, priceUyu } = page.product
    const shareImage = '<meta property="og:image" content="' + escapeHtml(origin + image) + '" /><meta property="og:image:alt" content="' + escapeHtml(alt) + '" />'
    const productData = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name,
      description: page.description,
      image: [origin + image],
      brand: { '@type': 'Brand', name: 'Malten 3D Lab' },
      offers: {
        '@type': 'Offer',
        url: origin + page.path,
        price: priceUyu,
        priceCurrency: 'UYU',
      },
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

// Shared links must describe the item even for clients that never run JavaScript.
const catalogHtml = await readFile(new URL('../dist/productos.html', import.meta.url), 'utf8')
const directory = new URL('../dist/fichas/', import.meta.url)
await mkdir(directory, { recursive: true })
for (const product of products) {
  if (christmasPagePath(product.id)) continue
  const target = '/productos?producto=' + encodeURIComponent(product.id)
  const shareUrl = origin + '/fichas/' + product.id + '.html'
  const title = escapeHtml(product.name + ' · Malten 3D Lab')
  const price = product.priceUyu == null ? '' : '$' + product.priceUyu.toLocaleString('es-UY') + ' UYU. '
  const description = escapeHtml(price + product.description)
  const sharePhoto = (product.id === 'llaveros'
    ? product.galleryPhotos?.find(photo => photo.image === '/images/catalogo/llaveros-variedad.webp')
    : undefined) ?? product
  const imageTags = sharePhoto.image
    ? '<meta property="og:image" content="' + escapeHtml(origin + sharePhoto.image) + '" /><meta property="og:image:alt" content="' + escapeHtml(sharePhoto.alt) + '" />'
    : ''
  let html = replaceRequired(catalogHtml, /<title>[^<]*<\/title>/, '<title>' + title + '</title>')
  for (const [selector, value] of [
    ['name="description"', description],
    ['property="og:title"', title],
    ['property="og:description"', description],
    ['property="og:url"', escapeHtml(shareUrl)],
  ]) {
    html = replaceRequired(html, new RegExp('<meta ' + selector + ' content="[^"]*"\\s*\\/>'), '<meta ' + selector + ' content="' + value + '" />')
  }
  html = html.replace('href="' + origin + '/productos"', 'href="' + origin + target + '"')
  html = html.replace('</head>', imageTags + '<meta name="malten-product" content="' + escapeHtml(product.id) + '" /></head>')
  await writeFile(new URL(product.id + '.html', directory), html)
}
