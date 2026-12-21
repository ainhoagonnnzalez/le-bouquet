// imagen: versión ligera y recortada de tus PNG (public/flores/web).
//   Cada imagen está centrada en su tallo, así todas giran desde el mismo punto.
// alto: tamaño de la flor dentro del ramo (1 = normal). Ajustado a ojo para que
//   las cabezas de las flores tengan un tamaño proporcionado entre ellas.
// grupo: las flores que comparten grupo salen en una sola fila con elección de color.
const flores = {
  rosa: { nombre: 'Rosa', imagen: '/flores/web/rosa.webp', precio: 4, alto: 1 },
  peonia: { nombre: 'Peonía', imagen: '/flores/web/peonia.webp', precio: 6, alto: 0.8 },
  ranunculo: { nombre: 'Ranúnculo', imagen: '/flores/web/ranunculo.webp', precio: 3, alto: 0.68 },
  lirio: { nombre: 'Lirio', imagen: '/flores/web/lirio.webp', precio: 5, alto: 0.85 },
  anthurium: { nombre: 'Anthurium', imagen: '/flores/web/anthurium.webp', precio: 7, alto: 0.95 },
  'tulipan-rosa': {
    nombre: 'Tulipán',
    color: 'Rosa',
    muestra: '#d9667f',
    grupo: 'tulipan',
    imagen: '/flores/web/tulipan-rosa.webp',
    precio: 4,
    alto: 0.72,
  },
  'tulipan-crema': {
    nombre: 'Tulipán',
    color: 'Crema',
    muestra: '#f3ecb0',
    grupo: 'tulipan',
    imagen: '/flores/web/tulipan-crema.webp',
    precio: 4,
    alto: 0.62,
  },
  'tulipan-multicolor': {
    nombre: 'Tulipán',
    color: 'Multicolor',
    muestra: 'linear-gradient(135deg, #e8343a 50%, #f5c400 50%)',
    grupo: 'tulipan',
    imagen: '/flores/web/tulipan-multicolor.webp',
    precio: 4,
    alto: 0.85,
  },
}

export default flores
