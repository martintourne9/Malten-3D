import Icon from './Icon'
import { products } from './data/products'
import { christmasPages, christmasPagePath } from './data/christmasPages'

const formatPrice = new Intl.NumberFormat('es-UY', { maximumFractionDigits: 0 })

export default function ChristmasProductPage({ id }) {
  const product = products.find(item => item.id === id)
  const page = christmasPages[id]
  const companion = products.find(item => item.id === page.companion)
  const message = 'Hola, vengo desde la ficha de Malten 3D Lab. Me interesa: ' + product.name + '. ¿Hay disponibilidad?'
  const whatsapp = 'https://wa.me/59899999101?text=' + encodeURIComponent(message)

  return <section className="section-wrap christmas-product">
    <nav className="christmas-breadcrumb" aria-label="Ruta de navegación">
      <a href="/">Inicio</a><span aria-hidden="true"> / </span><a href="/productos?categoria=navidad">Navidad</a><span aria-hidden="true"> / </span><span aria-current="page">{product.name}</span>
    </nav>
    <div className="christmas-product-grid">
      <img className="christmas-photo" src={product.imageSmall} srcSet={product.imageSmall + ' 640w, ' + product.image + ' 1280w'} sizes="(max-width: 760px) 100vw, 45vw" alt={product.alt} width={product.imageWidth} height={product.imageHeight} fetchPriority="high" />
      <div className="christmas-copy">
        <p className="eyebrow"><Icon name="gift" />{page.badge}</p>
        <h1>{product.name}</h1>
        <p className="christmas-intro">{product.description}</p>
        <p className="christmas-price">${formatPrice.format(product.priceUyu)} <span>UYU</span></p>
        <a className="button primary" href={whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />Consultar por WhatsApp</a>
        <p className="christmas-delivery">Hecho en Minas, Lavalleja. Consultá por stock, retiro o envío a todo Uruguay.</p>
        <div className="christmas-details"><h2>Detalles de la figura</h2><p>{page.detail}</p></div>
      </div>
    </div>
    <aside className="christmas-related" aria-label="Más de Navidad">
      <a href={christmasPagePath(companion.id)}>
        <img src={companion.imageSmall} alt="" width={72} height={72} loading="lazy" />
        <span><small>También de Navidad</small><strong>{companion.name}</strong></span><Icon name="arrow-right" />
      </a>
      <a className="christmas-back" href="/productos?categoria=navidad">Ver catálogo de Navidad</a>
    </aside>
  </section>
}
