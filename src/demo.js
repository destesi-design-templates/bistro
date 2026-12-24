// The sample shop this template shows where no shop is behind the page (its
// live demo, or your project before the workspace sets up a shop). It never
// reaches a live shop: there the page draws the shop's own catalog, banner and
// settings. Replace it with your own sample shop, or leave it: a live shop
// never loads these photos.
import hero from './demo/hero.webp'
import story from './demo/story.webp'
import p1 from './demo/p1.webp'
import p2 from './demo/p2.webp'
import p3 from './demo/p3.webp'
import p4 from './demo/p4.webp'
import p5 from './demo/p5.webp'
import p6 from './demo/p6.webp'
import p7 from './demo/p7.webp'
import p8 from './demo/p8.webp'

export const demo = {
  name: 'Fogón Vecino',
  tagline: 'Cocina de barrio',
  about: 'Platos, entradas, bebidas y postres para pedir desde el celular. Una tienda de demostración de la plantilla Bistro.',
  announcement: 'Nuestra carta ya está en línea',
  hero,
  story,
  detail: 'Para comer con calma o compartir en la mesa. Elige la cantidad y súmalo a tu pedido.',
  benefits: ['La carta siempre a la mano', 'Pide desde tu celular', 'Resolvemos tus dudas'],
  categories: [
    { id: 'fuertes', name: 'Platos fuertes' },
    { id: 'entradas', name: 'Entradas' },
    { id: 'postres', name: 'Bebidas y postres' },
  ],
  products: [
    { id: '1', name: 'Hamburguesa de la casa', price_cents: 2800000, category_id: 'fuertes', badge: 'Nuevo', image: p1 },
    { id: '2', name: 'Pizza margarita', price_cents: 3400000, category_id: 'fuertes', image: p2 },
    { id: '3', name: 'Tacos al pastor', price_cents: 2600000, category_id: 'fuertes', image: p3 },
    { id: '4', name: 'Ensalada de aguacate', price_cents: 2200000, category_id: 'entradas', image: p4 },
    { id: '5', name: 'Espagueti al pomodoro', price_cents: 2900000, category_id: 'fuertes', image: p5 },
    { id: '6', name: 'Papas rústicas', price_cents: 1400000, category_id: 'entradas', image: p6 },
    { id: '7', name: 'Limonada de coco', price_cents: 1200000, category_id: 'postres', image: p7 },
    { id: '8', name: 'Brownie con helado', price_cents: 1600000, category_id: 'postres', badge: 'Nuevo', image: p8 },
  ],
}
