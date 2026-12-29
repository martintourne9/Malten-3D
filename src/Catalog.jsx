import { useEffect, useState } from 'react'
import { categories, products } from './data/products'
import { christmasPagePath } from './data/christmasPages'
import Icon from './Icon'
import Cart, { pesos } from './Cart'
import ProductDetail from './ProductDetail'
import { DesignerLink } from './KeyringDesigner'
import { recordEvent } from './analytics'
import './catalog-refinement.css'

const categoryIcons = { navidad: 'gift', lamparas: 'lamp', floreros: 'vase', decoracion: 'leaf', escritorio: 'pencil', accesorios: 'wrench', souvenirs: 'gift', riego: 'droplet', comercios: 'store' }

const seasonLast=(a,b)=>Number(a.category==='navidad')-Number(b.category==='navidad')
const orderedCategories=[...categories].sort((a,b)=>Number(a.id==='navidad')-Number(b.id==='navidad'))
const sortOptions=[['recommended','Catálogo'],['price-asc','Menor precio'],['price-desc','Mayor precio'],['name','Nombre (A–Z)']]
const normalized=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('es-UY').trim()
function searchFromLocation(){return typeof window==='undefined'?'':(new URLSearchParams(window.location.search).get('buscar')||'').slice(0,100)}
function sortFromLocation(){const value=typeof window==='undefined'?'recommended':new URLSearchParams(window.location.search).get('orden');return sortOptions.some(o=>o[0]===value)?value:'recommended'}
function matchProduct(product,query){
  const category=categories.find(c=>c.id===product.category)?.name
  const haystack=normalized([product.name,product.description,product.dimensions].filter(Boolean).join(' '))
  const term=normalized(query)
  return term===normalized(category)||term.split(/\s+/).every(token=>haystack.includes(token))
}
function sortedProducts(list,sort){
  return [...list].sort((a,b)=>{
    if(sort==='name')return a.name.localeCompare(b.name,'es-UY')
    if(sort==='price-asc'||sort==='price-desc'){
      if(a.priceUyu==null||b.priceUyu==null)return Number(a.priceUyu==null)-Number(b.priceUyu==null)
      return sort==='price-asc'?a.priceUyu-b.priceUyu:b.priceUyu-a.priceUyu
    }
    return seasonLast(a,b)
  })
}
function categoryFromLocation() {
  if (typeof window === 'undefined') return 'todos'
  const id = new URLSearchParams(window.location.search).get('categoria')
  return categories.some(category => category.id === id) ? id : 'todos'
}

function productFromLocation() {
  if (typeof window === 'undefined') return null
  const id = new URLSearchParams(window.location.search).get('producto')
  return products.find(product => product.id === id) || null
}

export default function Catalog() {
  const [selected, setSelected] = useState(categoryFromLocation)
  const [query,setQuery]=useState(searchFromLocation)
  const [sort,setSort]=useState(sortFromLocation)
  const [added,setAdded]=useState('')
  const [activeProduct, setActiveProduct] = useState(productFromLocation)
  const [cartOpen, setCartOpen] = useState(() => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('carrito') === '1' && !productFromLocation())
  const [quantities, setQuantities] = useState(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem('malten-cart-v1'))
      return Object.fromEntries(products.filter(p => p.priceUyu != null && Number.isSafeInteger(saved?.[p.id]) && saved[p.id] > 0).map(p => [p.id, saved[p.id]]))
    } catch { return {} }
  })
  useEffect(() => {
    try { window.localStorage.setItem('malten-cart-v1', JSON.stringify(quantities)) } catch { /* Private browsing may disable storage. */ }
  }, [quantities])
  const items = products.filter(p => quantities[p.id] > 0).map(product => ({ product, quantity: quantities[product.id] }))
  const total = items.reduce((sum, { product, quantity }) => sum + product.priceUyu * quantity, 0)
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  function addProduct(product) {
    setQuantities(prev => ({ ...prev, [product.id]: (prev[product.id] || 0) + 1 }))
    setAdded(product.name)
    if (activeProduct) {closeProduct();setCartOpen(true)}
  }
  useEffect(()=>{
    if(!added)return
    const timeout=window.setTimeout(()=>setAdded(''),2600)
    return ()=>window.clearTimeout(timeout)
  },[added,count])
  function changeQuantity(id, quantity) {
    setQuantities(prev => {
      const next = { ...prev }
      if (quantity > 0) next[id] = quantity
      else delete next[id]
      return next
    })
  }
  const category = selected === 'todos' ? { name: 'Todos los productos' } : categories.find(item => item.id === selected)
  const matchingProducts=products.filter(product=>matchProduct(product,query))
  const visibleProducts=sortedProducts(matchingProducts.filter(product=>selected==='todos'||product.category===selected),sort)
  function openProduct(product) {
    const url = new URL(window.location.href)
    url.searchParams.delete('carrito')
    url.searchParams.set('producto', product.id)
    window.history.pushState({ ...window.history.state, productOpenedHere: true }, '', url)
    setActiveProduct(product)
    recordEvent('product_view', { product_id: product.id, product_name: product.name, category: product.category })
  }
  function closeProduct() {
    setActiveProduct(null)
    if (window.history.state?.productOpenedHere) {
      window.history.back()
      return
    }
    const url = new URL(window.location.href)
    url.searchParams.delete('producto')
    window.history.replaceState(window.history.state, '', url)
  }
  useEffect(() => {
    const restoreCategory = () => {
      setSelected(categoryFromLocation())
      setQuery(searchFromLocation())
      setSort(sortFromLocation())
      const product = productFromLocation()
      setActiveProduct(product)
      if (product) setCartOpen(false)
    }
    window.addEventListener('popstate', restoreCategory)
    return () => window.removeEventListener('popstate', restoreCategory)
  }, [])
  function selectCategory(id) {
    if (id === selected) return
    const url = new URL(window.location.href)
    if (id === 'todos') url.searchParams.delete('categoria')
    else url.searchParams.set('categoria', id)
    window.history.pushState(window.history.state, '', url)
    setSelected(id)
    recordEvent('category_selected', { category: id })
  }
  function updateQuery(value){
    setQuery(value);const url=new URL(window.location.href)
    if(value.trim())url.searchParams.set('buscar',value.trim());else url.searchParams.delete('buscar')
    window.history.replaceState(window.history.state,'',url)
  }
  function updateSort(value){
    setSort(value);const url=new URL(window.location.href)
    if(value==='recommended')url.searchParams.delete('orden');else url.searchParams.set('orden',value)
    window.history.pushState(window.history.state,'',url)
  }
  function resetFilters(){
    const url=new URL(window.location.href)
    for(const key of ['buscar','orden','categoria'])url.searchParams.delete(key)
    window.history.pushState(window.history.state,'',url)
    setQuery('');setSort('recommended');setSelected('todos')
  }
  return <section id="productos" className="section-wrap catalog catalog-refined">
    <div className="catalog-header-refined"><div><p className="eyebrow">Catálogo Malten</p><h1>Productos.</h1><p className="catalog-intro">Objetos para tu casa, tus plantas y tu negocio. Precios en pesos uruguayos. Consultá por WhatsApp los colores disponibles antes de pedir.</p></div>
    <button type="button" className="catalog-cart-top" onClick={()=>setCartOpen(true)} aria-label={`Abrir carrito, ${count} ${count===1?'producto':'productos'}`}><Icon name="cart"/><span>Mi carrito</span><span className="catalog-cart-count">{count}</span></button></div>
    <div className="catalog-confidence"><span><Icon name="pin"/>Hecho en Minas</span><span><Icon name="box"/>Retiro o envío a coordinar</span><span><Icon name="whatsapp"/>Confirmación por WhatsApp</span></div>
    <div className="catalog-search-sort">
      <div className="catalog-search-field"><label htmlFor="catalog-search">Buscá un producto</label><div className="catalog-search-input"><Icon name="search"/><input type="search" id="catalog-search" value={query} onChange={e=>updateQuery(e.target.value.slice(0,100))} placeholder="Ej. maceta, lámpara, llavero…" autoComplete="off" maxLength={100}/>{query&&<button type="button" className="catalog-search-clear" onClick={()=>updateQuery('')} aria-label="Limpiar búsqueda"><Icon name="close"/></button>}</div></div>
      <label className="catalog-category-select" htmlFor="catalog-category">Categoría<select id="catalog-category" value={selected} onChange={e=>selectCategory(e.target.value)}><option value="todos">Todas ({matchingProducts.length})</option>{orderedCategories.map(item=><option key={item.id} value={item.id}>{item.name} ({matchingProducts.filter(product=>product.category===item.id).length})</option>)}</select></label>
      <label className="catalog-sort-field" htmlFor="catalog-sort">Ordenar por<select id="catalog-sort" value={sort} onChange={e=>updateSort(e.target.value)}>{sortOptions.map(([id,name])=><option key={id} value={id}>{name}</option>)}</select></label>
    </div>
    <nav className="category-nav" aria-label="Secciones de productos"><button type="button" aria-label="Todos" aria-pressed={selected==='todos'} onClick={()=>selectCategory('todos')}><Icon name="grid"/>Todos <span>{matchingProducts.length}</span></button>{orderedCategories.map(item=><button key={item.id} type="button" aria-label={item.name} aria-pressed={selected===item.id} onClick={()=>selectCategory(item.id)}><Icon name={categoryIcons[item.id]}/>{item.name}<span>{matchingProducts.filter(product=>product.category===item.id).length}</span></button>)}</nav>
    <div className="category-content">
      <div className="catalog-section-title"><div><h2>{category.name}</h2><span role="status" className="catalog-results">{visibleProducts.length} {visibleProducts.length===1?'producto':'productos'}{query.trim()?' para «'+query.trim()+'»':''}</span></div>{(selected!=='todos'||query||sort!=='recommended')&&<button type="button" className="catalog-clear-filters" onClick={resetFilters}>Limpiar filtros</button>}</div>
      {visibleProducts.length?<div className="catalog-grid">{visibleProducts.map(product=>{
        const categoryName=categories.find(item=>item.id===product.category).name
        const seasonal=product.category==='navidad'
        const detailsPath=christmasPagePath(product.id)
        const isKeyring=product.id==='llaveros'
        const photoCount=1+Number(Boolean(product.alternatePhoto))+(product.galleryPhotos?.length||0)
        return <article className="catalog-card" key={product.id}>
          {product.image&&<button className="product-photo-button" type="button" aria-label={`Ver ${product.name}`} onClick={()=>openProduct(product)}><img src={product.image} srcSet={`${product.imageSmall} 640w, ${product.image} 1280w`} sizes="(max-width:760px) 46vw, (max-width:1000px) 50vw, 33vw" alt={product.alt} width={product.imageWidth} height={product.imageHeight} loading={product.imageLoading||'lazy'}/>{product.custom&&<span className="catalog-photo-badge">A medida</span>}{seasonal&&<span className="catalog-photo-badge">Temporada</span>}{photoCount>1&&<span className="catalog-photo-count"><Icon name="grid"/>{photoCount} fotos</span>}</button>}
          <div className="catalog-card-body">
            <p className="product-category">{categoryName}</p>
            <h3>{product.name}</h3><p className="catalog-card-description">{product.description}</p>
            <div className="catalog-card-price">{product.priceUyu!=null?<><strong>{pesos(product.priceUyu)}</strong><small>UYU{product.id==='macetas-suculentas'||isKeyring?' / unidad':''}</small></>:<strong>A cotizar</strong>}</div>
            <div className="catalog-card-actions">
              {product.priceUyu!=null?<button type="button" className="cart-add" onClick={()=>addProduct(product)} aria-label={'Agregar al carrito: '+product.name}><Icon name="cart"/><span>{isKeyring?'Agregar llavero':'Agregar'}</span></button>:<button type="button" className="catalog-custom-action" onClick={()=>openProduct(product)}><Icon name="message"/>Cotizar a medida</button>}
              {isKeyring&&<DesignerLink/>}
              {detailsPath?<a className="product-detail-button" href={detailsPath} aria-label={`Ver ficha de ${product.name}`}>Ver detalles</a>:<button type="button" className="product-detail-button" onClick={()=>openProduct(product)} aria-label={`Ver ficha de ${product.name}`}>Ver detalles</button>}
            </div>
          </div>
        </article>
      })}</div>:<div className="catalog-empty catalog-empty-refined"><Icon name="search"/><div><strong>No encontramos productos</strong><p>Probá otra palabra o explorá todas las categorías.</p><button type="button" onClick={resetFilters}>Ver todos los productos</button></div></div>}
    </div>
    {count>0&&<div className="cart-bar catalog-cart-floating"><button type="button" onClick={()=>{setAdded('');setCartOpen(true)}}><Icon name="cart"/><span>Ver carrito ({count})</span><strong>{pesos(total)}</strong></button></div>}
    {added&&<div className="catalog-added-notice" role="status"><Icon name="check"/><span>{added} agregado al carrito.</span></div>}
    {cartOpen&&<Cart items={items} total={total} onChange={changeQuantity} onClose={()=>setCartOpen(false)}/>}
    {activeProduct&&<ProductDetail onAdd={addProduct} product={activeProduct} onDismiss={closeProduct}/>}
  </section>
}
