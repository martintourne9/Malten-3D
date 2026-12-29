import { useEffect, useState } from 'react'
import Icon from './Icon'
import Cart, { pesos } from './Cart'
import { DesignerLink } from './KeyringDesigner'
import { categories, products } from './data/products'
import { productPageDetails, productPagePath, productPhotos } from './data/productPages'
import { recordEvent } from './analytics'
import './product-page.css'

const formatPrice = new Intl.NumberFormat('es-UY', { maximumFractionDigits: 0 })
const cartKey = 'malten-cart-v1'
const whatsappLink = message => 'https://wa.me/59899999101?text=' + encodeURIComponent(message)

function readCart() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(cartKey))
    return Object.fromEntries(products.filter(p => p.priceUyu != null && Number.isSafeInteger(saved?.[p.id]) && saved[p.id] > 0).map(p => [p.id, saved[p.id]]))
  } catch { return {} }
}

export default function PermanentProductPage({ id }) {
  const product = products.find(p => p.id === id)
  const detail = productPageDetails[id]
  const category = categories.find(c => c.id === product.category)
  const photos = productPhotos(product)
  const primary = photos[0]
  const categoryUrl = '/productos?categoria=' + product.category
  const isKeyring = product.id === 'llaveros'
  const custom = product.priceUyu == null
  const unitPrice = isKeyring || product.id === 'macetas-suculentas'
  const whatsapp = whatsappLink(custom ? [
    'Hola, Malten. Quiero cotizar un exhibidor a medida.',
    'Producto que quiero exhibir: ',
    'Medidas aproximadas (ancho × alto × profundidad): ',
    'Cantidad de exhibidores: ',
    'Fecha para la que los necesito: ',
  ].join('\n') : 'Hola, vengo desde la ficha de Malten 3D Lab. Me interesa: ' + product.name + '. ¿Hay disponibilidad y qué colores están disponibles?')
  const keyringQuote = whatsappLink([
    'Hola, Malten. Quiero cotizar un pedido de llaveros.',
    'Diseño o logo: ',
    'Cantidad aproximada: ',
    'Fecha para la que los necesito: ',
    'Si tengo un logo o foto de referencia, lo adjunto a este chat.',
  ].join('\n'))

  const [quantities, setQuantities] = useState(readCart)
  const [cartOpen, setCartOpen] = useState(false)
  const [photoIndex, setPhotoIndex] = useState(0)
  const photo = photos[photoIndex] ?? primary

  useEffect(() => {
    recordEvent('product_view', { product_id: product.id, product_name: product.name, category: product.category })
  }, [product])
  useEffect(() => {
    try { window.localStorage.setItem(cartKey, JSON.stringify(quantities)) } catch { /* Continue in memory. */ }
  }, [quantities])

  const items = products.filter(p => quantities[p.id] > 0).map(p => ({ product: p, quantity: quantities[p.id] }))
  const total = items.reduce((sum, entry) => sum + entry.product.priceUyu * entry.quantity, 0)
  const count = items.reduce((sum, entry) => sum + entry.quantity, 0)
  function addProduct() {
    setQuantities(prev => ({ ...prev, [product.id]: (prev[product.id] || 0) + 1 }))
    setCartOpen(true)
  }
  function changeQuantity(id, quantity) {
    setQuantities(prev => {
      const next = { ...prev }
      if (quantity > 0) next[id] = quantity
      else delete next[id]
      return next
    })
  }

  return <section id="ficha-producto" className="section-wrap christmas-product permanent-product">
    <nav className="christmas-breadcrumb" aria-label="Ruta de navegación">
      <a href="/">Inicio</a><span aria-hidden="true"> / </span><a href="/productos">Productos</a><span aria-hidden="true"> / </span><a href={categoryUrl}>{category.name}</a><span aria-hidden="true"> / </span><span aria-current="page">{product.name}</span>
    </nav>
    {count > 0 && <button type="button" className="permanent-cart-button" onClick={() => setCartOpen(true)} aria-label={'Abrir carrito, ' + count + ' productos'}><Icon name="cart"/>Ver carrito ({count}) · {pesos(total)}</button>}
    <div className="christmas-product-grid permanent-grid">
      <div className="permanent-media">
        <img className="christmas-photo permanent-photo" src={photo.imageSmall ?? photo.image} srcSet={photo.imageSmall ? photo.imageSmall + ' 640w, ' + photo.image + ' 1280w' : undefined} sizes="(max-width: 760px) 100vw, 45vw" alt={photo.alt} width={photo.imageWidth} height={photo.imageHeight} fetchPriority="high" />
        {photos.length > 1 && <div className="permanent-gallery" aria-label="Fotos del producto">
          {photos.map((item, index) => <button key={item.image} aria-label={item.galleryLabel || 'Ver foto ' + (index + 1)} aria-pressed={index === photoIndex} onClick={() => setPhotoIndex(index)} type="button"><img src={item.imageSmall || item.image} alt={item.alt} loading="lazy" width="80" height="80"/></button>)}
        </div>}
        {product.galleryNote && <p className="permanent-gallery-note">{product.galleryNote}</p>}
      </div>
      <div className="christmas-copy permanent-copy">
        <p className="eyebrow"><Icon name={custom ? 'store' : 'grid'}/>{category.name} · Impresión 3D</p>
        <h1>{product.name}</h1>
        <p className="christmas-intro">{product.description}</p>
        {custom ? <p className="christmas-price permanent-quote">A cotizar</p> : <p className="christmas-price">${formatPrice.format(product.priceUyu)} <span>UYU{unitPrice ? ' / unidad' : ''}</span></p>}
        <p className="permanent-price-note">{custom ? 'El presupuesto se prepara según diseño, medidas y cantidad.' : isKeyring ? 'Precio del catálogo. Los diseños personalizados se cotizan aparte.' : 'Confirmamos colores y disponibilidad antes de cerrar el pedido.'}</p>
        <div className="permanent-actions">
          {!custom && <button className="button primary" type="button" onClick={addProduct}><Icon name="cart"/>Agregar al carrito</button>}
          <a className={custom ? 'button primary' : 'hero-catalog-link permanent-contact'} data-product-id={product.id} data-product-name={product.name} data-category={product.category} href={whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp"/>{custom ? 'Cotizar mi exhibidor' : 'Consultar por WhatsApp'}</a>
          {isKeyring && <><DesignerLink/><a className="hero-catalog-link permanent-contact" data-product-id={product.id} data-product-name={product.name} data-category={product.category} href={keyringQuote} target="_blank" rel="noopener noreferrer"><Icon name="box"/>Cotizar llaveros por cantidad</a></>}
        </div>
        <dl className="catalog-detail-specs permanent-specs">
          <div><dt>Medidas</dt><dd>{product.dimensions || 'Consultar según modelo'}</dd></div>
          <div><dt>Material y colores</dt><dd>Confirmar según modelo</dd></div>
          <div><dt>Entrega</dt><dd>Retiro en Minas, Lavalleja, o envío a coordinar</dd></div>
        </dl>
        <p className="christmas-delivery">Hecho en Minas, Uruguay. Si corresponde envío, su costo se confirma antes del pedido.</p>
      </div>
    </div>
    <div className="permanent-information">
      <article><h2>Sobre el diseño</h2><p>{detail.intro}</p></article>
      <article><h2>{detail.question}</h2><p>{detail.answer}</p></article>
      <article><h2>Cómo pedir</h2><p>Consultá por el modelo, la cantidad y la fecha para la que lo necesitás. Confirmamos opciones, presupuesto y entrega antes de producir.</p></article>
    </div>
    <aside className="permanent-related" aria-label="Productos relacionados">
      <div className="permanent-related-heading"><h2>También te puede interesar</h2><a className="christmas-back" href={categoryUrl}>Ver categoría</a></div>
      <div className="permanent-related-grid">{detail.related.map(relatedId => products.find(p => p.id === relatedId)).filter(Boolean).map(related => {
        const image = productPhotos(related)[0]
        return <a key={related.id} href={productPagePath(related.id)}><img src={image.imageSmall || image.image} alt={image.alt} width="96" height="96" loading="lazy"/><span><strong>{related.name}</strong><small>{related.priceUyu == null ? 'A cotizar' : pesos(related.priceUyu) + ' UYU'}</small></span><Icon name="arrow-right"/></a>
      })}</div>
      <a className="christmas-back permanent-back" href="/productos">Volver al catálogo completo</a>
    </aside>
    {cartOpen && <Cart items={items} total={total} onChange={changeQuantity} onClose={() => setCartOpen(false)}/>}
  </section>
}
