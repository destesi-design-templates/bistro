import { Section } from './sections.jsx'

// This template's pages, in code. Each <Section> is an ordinary component
// call: change its props, replace it with your own JSX, add anything you
// like, delete what you do not want. Nothing reads a document to undo you.
// The look — fonts, colours, spacing, the header — is src/theme.css.

// The Google Fonts these pages and theme.css name. Add a key when you use a new one.
export const fonts = ["bricolage", "dm-sans"]

export function Header() {
  return <div style={{ display: 'contents' }}>
    <Section section={{
        id: "header",
        type: "shop_header",
        props: {
          search: true
        }
      }} />
    <Section section={{
        id: "ship-to",
        type: "ship_to",
        props: {
          label: "Enviar a",
          ask_on_entry: true
        }
      }} />
  </div>
}

export function Home() {
  return <main>
    <Section section={{
        id: "hero",
        type: "hero",
        props: {
          title: "¿Qué se te antoja hoy?",
          subtitle: "Mira la carta, elige lo tuyo y haz tu pedido desde aquí.",
          button_label: "Ver la carta",
          design: {
            variant: "split"
          }
        }
      }} />
    <Section section={{
        id: "collection",
        type: "product_grid",
        props: {
          title: "La carta",
          chips: true,
          limit: 12,
          design: {
            columns: 2
          }
        }
      }} />
    <Section section={{
        id: "cravings",
        type: "product_carousel",
        props: {
          title: "Para antojarse",
          limit: 8
        }
      }} />
    <Section section={{
        id: "table",
        type: "rich_text",
        props: {
          title: "Lo rico sabe mejor en compañía",
          body: "Una mesa se arma con poco: algo sabroso en el centro y ganas de compartir. Elige para ti, o pide para todos y que cada quien pruebe de lo del otro.",
          image_side: "left"
        }
      }} />
    <Section section={{
        id: "order",
        type: "cta",
        props: {
          title: "¿Ya sabes qué pedir?",
          body: "La carta te espera. Elige, agrega al carrito y listo.",
          button_label: "Volver a la carta"
        }
      }} />
    <Section section={{
        id: "benefits",
        type: "benefits",
        props: {}
      }} />
  </main>
}

export function Product() {
  return <main>
    <Section section={{
        id: "detail",
        type: "product_detail",
        props: {
          design: {
            variant: "split"
          }
        }
      }} />
    <Section section={{
        id: "suggested",
        type: "product_suggested",
        props: {
          title: "Para acompañar",
          limit: 4,
          design: {
            columns: 4
          }
        }
      }} />
  </main>
}
