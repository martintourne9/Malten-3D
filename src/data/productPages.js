import { products } from './products.js'

// Copy is based on catalogue descriptions and photographed features. Unknown
// materials, dimensions, availability and delivery times are always confirmed.
export const productPageDetails = {
  'lampara-facetada': {
    intro: 'Las líneas geométricas de la pantalla crean un contraste con la base oscura. Es una alternativa para decorar un rincón con una lámpara de formas definidas.',
    question: '¿Qué incluye la lámpara?',
    answer: 'Consultá por las medidas, el tipo de iluminación y los componentes incluidos antes de confirmar el pedido.',
    related: ['lampara-espiral', 'florero-calado'],
    meta: 'Lámpara facetada impresa en 3D con pantalla de relieves geométricos y base oscura. Consultá colores y componentes en Minas, Uruguay.',
  },
  'lampara-espiral': {
    intro: 'El patrón en espiral recorre la pantalla desde la base. Las imágenes muestran cómo cambia la percepción de sus relieves con la luz encendida.',
    question: '¿Qué tamaño tiene y qué iluminación incluye?',
    answer: 'Las medidas publicadas son aproximadas. Confirmá el color y los componentes de iluminación disponibles antes de pedir.',
    related: ['lampara-facetada', 'jarron-espiral'],
    meta: 'Lámpara espiral impresa en 3D, de aproximadamente 18 cm de alto y 10 cm de base. Consultá las opciones disponibles en Minas, Uruguay.',
  },
  'florero-helice': {
    intro: 'Los relieves helicoidales acompañan el giro de la silueta y terminan en una boca inclinada. Su perfil vertical permite contrastarlo con las formas redondeadas de otros modelos.',
    question: '¿Puedo colocar agua en el florero?',
    answer: 'Consultá si el modelo y el material son adecuados para contener agua; la impermeabilidad no está confirmada. Las flores de la foto no están incluidas.',
    related: ['florero-gota', 'florero-ondas', 'florero-calado'],
    meta: 'Florero hélice con relieves finos y boca inclinada, impreso en 3D. Consultá medidas, colores y entrega en Minas, Uruguay.',
  },
  'florero-gota': {
    intro: 'El cuerpo redondeado se estrecha hacia el cuello, mientras las líneas curvas dan movimiento a la superficie. Es una pieza decorativa de contorno suave.',
    question: '¿Viene con flores?',
    answer: 'No. Las flores y los accesorios de la foto son decorativos. Consultá el tamaño de la boca y si resulta adecuado para las flores que querés usar.',
    related: ['florero-helice', 'florero-ondas', 'florero-calado'],
    meta: 'Florero gota impreso en 3D con base redondeada, cuello estrecho y líneas curvas. Consultá medidas, colores y entrega en Minas.',
  },
  'florero-calado': {
    intro: 'Las perforaciones ovaladas hacen visible la trama del diseño; el borde superior contrasta con ella. Puede exhibirse como objeto decorativo incluso sin flores.',
    question: '¿Sirve para flores frescas con agua?',
    answer: 'La trama es abierta. Si necesitás usar flores frescas, consultá por una solución adecuada antes de comprar. Las flores y accesorios de la foto no forman parte del producto.',
    related: ['florero-helice', 'florero-gota', 'florero-pavo-real'],
    meta: 'Florero calado impreso en 3D, con trama abierta de formas ovaladas y borde de contraste. Consultá opciones en Minas, Uruguay.',
  },
  'florero-pavo-real': {
    intro: 'El motivo de pavo real y flores recorre la superficie en relieve. La boca asimétrica distingue a este modelo de los floreros de líneas acanaladas.',
    question: '¿Qué medidas tiene?',
    answer: 'Las medidas no están publicadas. Contanos dónde pensás colocarlo y te confirmamos las dimensiones y opciones disponibles. Las flores y accesorios no se incluyen.',
    related: ['florero-calado', 'florero-ondas', 'florero-gota'],
    meta: 'Florero pavo real impreso en 3D con motivos florales en relieve y boca asimétrica. Consultá medidas y entrega en Minas.',
  },
  'florero-ondas': {
    intro: 'Las ondas anchas en espiral forman una textura continua sobre una figura alargada. El dibujo del relieve es el rasgo distintivo frente al florero hélice, de líneas más finas.',
    question: '¿Cómo elijo el color y el tamaño?',
    answer: 'Consultá por WhatsApp las opciones disponibles y el tamaño del modelo. La foto ilustra el diseño; las flores y accesorios no están incluidos.',
    related: ['florero-helice', 'florero-gota', 'jarron-espiral'],
    meta: 'Florero ondas de Malten 3D Lab con relieves en espiral y forma alargada. Consultá tamaño y colores en Minas, Uruguay.',
  },
  'maceta-acanalada': {
    intro: 'Las estrías verticales recorren la maceta redonda y el plato completa el conjunto. El relieve aporta textura a la decoración de una repisa o mesa.',
    question: '¿Qué tamaño de planta puedo colocar?',
    answer: 'Antes de comprar, indicá las medidas aproximadas de tu planta o maceta actual. Confirmamos el diámetro, el tamaño y el color del modelo disponible.',
    related: ['maceta-dorada', 'macetas-suculentas', 'jarron-espiral'],
    meta: 'Maceta acanalada impresa en 3D, de forma redonda y con plato a juego. Consultá medidas y colores en Minas, Uruguay.',
  },
  'maceta-dorada': {
    intro: 'La fotografía muestra el acabado dorado, con canales verticales y plato circular. La forma del conjunto permite apreciar la continuidad de las líneas de la maceta.',
    question: '¿El plato está incluido?',
    answer: 'Sí, el modelo del catálogo es una maceta con su plato a juego. Consultá los colores y medidas disponibles antes de confirmar el pedido.',
    related: ['maceta-acanalada', 'macetas-suculentas', 'jarron-espiral'],
    meta: 'Maceta con plato impresa en 3D con textura acanalada; la imagen muestra el acabado dorado. Consultá opciones en Minas, Uruguay.',
  },
  'macetas-suculentas': {
    intro: 'El conjunto fotografiado reúne varias versiones del mismo modelo. Su forma simple y plato circular permiten combinar distintas macetas según el espacio disponible.',
    question: '¿El precio corresponde al juego completo?',
    answer: 'No. El precio mostrado es por cada maceta. Si necesitás varias unidades para una colección, regalos o reventa, consultá por cantidad.',
    related: ['maceta-acanalada', 'maceta-dorada', 'jarron-espiral'],
    meta: 'Macetas para suculentas impresas en 3D, precio por unidad. Consultá colores y presupuestos por cantidad en Minas, Uruguay.',
  },
  'jarron-espiral': {
    intro: 'La boca inclinada y los canales que recorren el cuerpo dan al jarrón un perfil asimétrico. Se puede considerar junto a otros floreros del catálogo para elegir una forma acorde al espacio.',
    question: '¿El jarrón se puede llenar de agua?',
    answer: 'Consultá el material y el uso antes de pedir; no se ha confirmado que este modelo sea impermeable. También podés consultarnos por medidas y colores.',
    related: ['florero-ondas', 'florero-helice', 'maceta-dorada'],
    meta: 'Jarrón espiral impreso en 3D con silueta curva y boca inclinada. Consultá medidas y colores en Minas, Uruguay.',
  },
  'portalapices-trenzado': {
    intro: 'El patrón entrelazado recorre la pared del organizador cilíndrico. Reúne lápices y lapiceras en un punto del escritorio sin perder el detalle de la textura exterior.',
    question: '¿Qué dimensiones tiene el interior?',
    answer: 'Consultá por diámetro y altura si tenés objetos de un tamaño particular. Confirmamos las medidas y las opciones de color antes de cerrar el pedido.',
    related: ['soporte-celular', 'exhibidores-personalizados'],
    meta: 'Portalápices trenzado impreso en 3D para escritorio, con relieve entrelazado y forma cilíndrica. Consultá disponibilidad en Minas.',
  },
  'soporte-celular': {
    intro: 'El respaldo inclinado y el borde frontal son las dos partes visibles que apoyan el equipo. Las fotos presentan el mismo diseño en distintos colores.',
    question: '¿Es compatible con mi celular y funda?',
    answer: 'Contanos el modelo de celular o las medidas con la funda colocada. Consultá el tamaño del apoyo antes de confirmar la compra.',
    related: ['portalapices-trenzado', 'exhibidores-personalizados'],
    meta: 'Soporte de escritorio para celular impreso en 3D, con respaldo inclinado y borde frontal. Consultá compatibilidad y colores en Minas.',
  },
  'llaveros': {
    intro: 'La galería reúne ejemplos del trabajo de Malten: modelos de fútbol, automotor y otros diseños. Para un llavero con nombre o logo propio podés armar un boceto en el diseñador gratuito.',
    question: '¿El precio incluye un diseño personalizado?',
    answer: 'No necesariamente. El precio publicado corresponde al catálogo. Los llaveros con nombre, logo o pedidos por cantidad se cotizan aparte, según el diseño y la cantidad.',
    related: ['exhibidores-personalizados', 'soporte-celular'],
    meta: 'Llaveros impresos en 3D en Minas: explorá modelos del catálogo o creá un boceto personalizado con nombre o logo. Consultá por cantidad.',
  },
  'anillo-riego': {
    intro: 'El diseño abierto permite ubicar la pieza alrededor de la planta y la conexión lateral permite evaluar cómo integrarla al sistema de riego que ya tenés.',
    question: '¿Se adapta a mi sistema de riego?',
    answer: 'Indicá el tipo y tamaño de conexión, las medidas de la maceta y el uso previsto. Consultá compatibilidad y material antes de realizar el pedido.',
    related: ['maceta-acanalada', 'macetas-suculentas'],
    meta: 'Anillo de riego impreso en 3D con conexión lateral y patas de apoyo. Consultá medidas y compatibilidad en Minas, Uruguay.',
  },
  'exhibidores-personalizados': {
    intro: 'El punto de partida es el producto que querés mostrar. El diseño se evalúa según el espacio disponible, las medidas, la cantidad de artículos y el uso que tendrá el exhibidor.',
    question: '¿Cómo puedo obtener un presupuesto?',
    answer: 'Mandanos una foto o referencia, las medidas aproximadas, la cantidad y la fecha para la que lo necesitás. Te confirmamos viabilidad, precio y propuesta antes de producir.',
    related: ['llaveros', 'portalapices-trenzado', 'soporte-celular'],
    meta: 'Exhibidores personalizados impresos en 3D para mostradores y comercios de Minas, Uruguay. Cotizá según tus productos y medidas.',
  },
}

export function productPagePath(id) {
  return products.some(product => product.id === id) ? '/fichas/' + id + '.html' : null
}

export function productIdFromPath(pathname) {
  return products.find(product => productPagePath(product.id) === pathname)?.id
}

export function productPhotos(product) {
  // The primary image in the catalogue for llaveros depicts the packaging;
  // select the actual product designs for the dedicated page and schema.
  if (product.id === 'llaveros' && product.galleryPhotos?.length) return product.galleryPhotos
  return [product, ...(product.alternatePhoto ? [product.alternatePhoto] : []), ...(product.galleryPhotos ?? [])].filter(photo => photo.image)
}
