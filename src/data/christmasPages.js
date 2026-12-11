export const christmasPages = {
  'gnomo-navideno': {
    badge: 'Navidad · Decoración',
    description: 'Gnomo navideño impreso en 3D en Minas, de gorro rojo y barba blanca con textura de tejido. Consultá por disponibilidad y entrega.',
    detail: 'El gorro rojo y la barba blanca le dan protagonismo en una repisa, junto al arbolito o en el centro de la mesa. De cerca se aprecia el relieve que le da el aspecto de una figura tejida.',
    companion: 'osito-navideno',
  },
  'osito-navideno': {
    badge: 'Navidad · Regalos',
    description: 'Osito navideño impreso en 3D en Minas, blanco, con gorro rojo y textura de tejido. Consultá por disponibilidad y entrega.',
    detail: 'Un osito blanco con gorrito rojo para sumar al rincón navideño o regalar como detalle. La textura se nota en el cuerpo y contrasta con el borde del gorro.',
    companion: 'gnomo-navideno',
  },
}

export function christmasPagePath(id) {
  return Object.hasOwn(christmasPages, id) ? '/fichas/' + id + '.html' : null
}

export function christmasIdFromPath(pathname) {
  return Object.keys(christmasPages).find(id => christmasPagePath(id) === pathname)
}
