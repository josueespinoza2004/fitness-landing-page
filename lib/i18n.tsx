"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Locale = "en" | "es"

interface I18nContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string) => string
}

const I18nContext = createContext<I18nContextType | null>(null)

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error("useI18n must be used within I18nProvider")
  return ctx
}

const dict: Record<Locale, Record<string, string>> = {
  en: {
    // Nav
    "nav.about": "About",
    "nav.clothing": "Collection",
    "nav.testimonials": "Community",
    "nav.contact": "Contact",
    "nav.cta": "Shop Now",

    // Hero
    "hero.badge": "Forged in Silence",
    "hero.welcome": "Welcome to",
    "hero.description": "We are not a clothing brand. We are a premium lifestyle brand built for those who choose discipline over comfort. Greatness is never given — it's earned.",
    "hero.cta1": "Explore Collection",
    "hero.cta2": "Watch Video",

    // About
    "about.label": "The Code",
    "about.title": "NØIRVAEL",
    "about.description": "NØIRVAEL is not a brand. It's a code. Discipline before motivation. Consistency before talent. Character before appearance. Legacy before recognition. Every decision, every design and every detail exists to represent those values.",
    "about.floatStat": "Pieces Sold",
    "about.cert.title": "Premium Materials",
    "about.cert.sub": "Heavyweight cotton & french terry",
    "about.focus.title": "Purposeful Design",
    "about.focus.sub": "Every graphic tells a story",
    "about.passion.title": "Global Community",
    "about.passion.sub": "Different roots, one legacy",
    "about.results.title": "Limited Drops",
    "about.results.sub": "Never mass-produced",
    "about.cta": "Know Our Story",

    // About Page
    "aboutPage.hero": "Our Story",
    "aboutPage.heroSub": "Different roots. One legacy.",
    "aboutPage.mission.label": "Our Purpose",
    "aboutPage.mission.title": "Built in Silence",
    "aboutPage.mission.text": "NØIRVAEL didn't start on a runway. It wasn't born in a design office. It didn't appear following a market trend. It was born from the decision to create something that represents a way of living. Because we believe true greatness never makes noise. It's built when no one is watching.",
    "aboutPage.vision.label": "Our Vision",
    "aboutPage.vision.title": "The Legacy",
    "aboutPage.vision.text": "Our goal was never to become the biggest brand. Our goal is to become the brand that inspires people to build the best version of themselves. We want that when someone sees the NV symbol or the Ø, they think of discipline, resilience, character and excellence. That is our legacy. That is our code.",
    "aboutPage.team.label": "The Team",
    "aboutPage.team.title": "The people behind NØIRVAEL",
    "aboutPage.team.role": "Role",
    "aboutPage.back": "Back to Home",

    // Video
    "video.label": "Videos",
    "video.title": "NØIRVAEL in Motion",
    "video.description": "Real people. Real discipline. Real progress. That is our marketing.",
    "video.coming": "Coming Soon",
    "video.comingSub": "New campaign videos dropping soon",

    // Clothing
    "clothing.label": "Drop 001",
    "clothing.title": "Forged in Silence",
    "clothing.description": "The collection that introduces the philosophy behind NØIRVAEL. Timeless. Minimal. Premium construction. Limited quantities.",
    "clothing.add": "Add",
    "clothing.viewAll": "View Full Collection",

    // Collection Page
    "collection.title": "Full Collection",
    "collection.subtitle": "Every piece has meaning",
    "collection.description": "Limited quantities. Premium construction. Story-driven design. For sizes, availability and orders, reach out via WhatsApp.",
    "collection.cta": "Order via WhatsApp",
    "collection.back": "Back to Home",

    // Testimonials
    "testimonials.label": "Community",
    "testimonials.title": "Built by builders",
    "testimonials.description": "NØIRVAEL is not built by influencers. It's built by athletes, entrepreneurs, photographers, designers and creators who live the philosophy.",
    "testimonials.0.role": "Athlete",
    "testimonials.0.text": "The quality of NØIRVAEL clothing is unmatched. The fabrics feel premium and the fit is perfect for training and everyday wear.",
    "testimonials.1.role": "Entrepreneur",
    "testimonials.1.text": "I've tried many sportswear brands but NØIRVAEL stands out. The designs are clean, the material breathes well, and I always get compliments.",
    "testimonials.2.role": "Creator",
    "testimonials.2.text": "The Forged in Silence hoodie is my favorite piece. Perfect for the gym and going out. The attention to detail is next level.",
    "testimonials.3.role": "Builder",
    "testimonials.3.text": "I started with one t-shirt and now I have the full collection. The joggers and caps are incredible. NØIRVAEL is my go-to brand.",
    "testimonials.4.role": "Designer",
    "testimonials.4.text": "NØIRVAEL nails the balance between sporty and stylish. I wear their pieces everywhere, not just the gym. The quality lasts.",
    "testimonials.5.role": "Ambassador",
    "testimonials.5.text": "From packaging to product, everything about NØIRVAEL screams quality. Quality is remembered long after price is forgotten.",

    // Contact
    "contact.label": "Contact",
    "contact.title": "Join the movement",
    "contact.description": "Place your order, ask about sizes and availability, or inquire about collaborations",
    "contact.phone": "Phone",
    "contact.email": "Email",
    "contact.whatsapp": "WhatsApp",
    "contact.instagram": "Instagram",
    "contact.form.title": "Send us a message",
    "contact.form.name": "Name",
    "contact.form.namePh": "Your name",
    "contact.form.lastName": "Last Name",
    "contact.form.lastNamePh": "Your last name",
    "contact.form.email": "Email",
    "contact.form.emailPh": "you@email.com",
    "contact.form.phone": "Phone",
    "contact.form.phonePh": "+1 555 123 4567",
    "contact.form.message": "Message",
    "contact.form.messagePh": "I'm interested in... (sizes, availability, collaborations, wholesale...)",
    "contact.form.send": "Send Message",
    "contact.location.title": "Location",
    "contact.schedule.title": "Hours",
    "contact.schedule.weekdays": "Monday - Friday: 9:00 - 19:00",
    "contact.schedule.saturday": "Saturdays: 10:00 - 15:00",
    "contact.schedule.sunday": "Sundays: Closed",
    "contact.ready.title": "Ready to rep NØIRVAEL?",
    "contact.ready.description": "Some people wear brands. Others build them. Choose wisely.",
    "contact.ready.cta": "Place Order",

    // Footer
    "footer.description": "A premium lifestyle brand built for those who choose discipline over comfort. Forged in Silence.",
    "footer.shop": "Shop",
    "footer.shop.collection": "Full Collection",
    "footer.shop.new": "New Drops",
    "footer.shop.bestsellers": "Bestsellers",
    "footer.shop.accessories": "Accessories",
    "footer.company": "Company",
    "footer.company.about": "Our Story",
    "footer.company.testimonials": "Community",
    "footer.company.contact": "Contact",
    "footer.company.blog": "Journal",
    "footer.company.faq": "FAQ",
    "footer.legal": "Legal",
    "footer.legal.privacy": "Privacy Policy",
    "footer.legal.terms": "Terms & Conditions",
    "footer.legal.cookies": "Cookie Policy",
    "footer.legal.notice": "Legal Notice",
    "footer.copyright": "All rights reserved.",
    "footer.tagline": "Forged in Silence",

    // Banner
    "banner.noirvael.sub": "Different roots. One legacy.",
  },
  es: {
    // Nav
    "nav.about": "Nosotros",
    "nav.clothing": "Colección",
    "nav.testimonials": "Comunidad",
    "nav.contact": "Contacto",
    "nav.cta": "Comprar Ahora",

    // Hero
    "hero.badge": "Forged in Silence",
    "hero.welcome": "Bienvenido a",
    "hero.description": "No somos una marca de ropa. Somos una marca de estilo de vida premium creada para quienes eligen la disciplina en lugar de la comodidad. La grandeza nunca se da — se gana.",
    "hero.cta1": "Explorar Colección",
    "hero.cta2": "Ver Video",

    // About
    "about.label": "El Código",
    "about.title": "NØIRVAEL",
    "about.description": "NØIRVAEL no es una marca. Es un código. Disciplina antes que motivación. Constancia antes que talento. Carácter antes que apariencia. Legado antes que reconocimiento. Cada decisión, cada diseño y cada detalle existe para representar esos valores.",
    "about.floatStat": "Piezas Vendidas",
    "about.cert.title": "Materiales Premium",
    "about.cert.sub": "Algodón pesado y french terry",
    "about.focus.title": "Diseño con Propósito",
    "about.focus.sub": "Cada gráfico cuenta una historia",
    "about.passion.title": "Comunidad Global",
    "about.passion.sub": "Raíces diferentes, un legado",
    "about.results.title": "Drops Limitados",
    "about.results.sub": "Nunca producción en masa",
    "about.cta": "Conoce Nuestra Historia",

    // About Page
    "aboutPage.hero": "Nuestra Historia",
    "aboutPage.heroSub": "Raíces diferentes. Un legado.",
    "aboutPage.mission.label": "Nuestro Propósito",
    "aboutPage.mission.title": "Construido en Silencio",
    "aboutPage.mission.text": "NØIRVAEL no comenzó en una pasarela. No nació en una oficina de diseño. No apareció siguiendo una tendencia del mercado. Nació en la decisión de crear algo que representara una forma de vivir. Porque creemos que la verdadera grandeza nunca hace ruido. Se construye cuando nadie está mirando.",
    "aboutPage.vision.label": "Nuestra Visión",
    "aboutPage.vision.title": "El Legado",
    "aboutPage.vision.text": "Nuestro objetivo nunca fue convertirnos en la marca más grande. Nuestro objetivo es convertirnos en la marca que inspire a las personas a construir la mejor versión de sí mismas. Queremos que, cuando alguien vea el símbolo NV o la Ø, piense en disciplina, resiliencia, carácter y excelencia. Ese es nuestro legado. Ese es nuestro código.",
    "aboutPage.team.label": "El Equipo",
    "aboutPage.team.title": "Las personas detrás de NØIRVAEL",
    "aboutPage.team.role": "Rol",
    "aboutPage.back": "Volver al Inicio",

    // Video
    "video.label": "Videos",
    "video.title": "NØIRVAEL en Movimiento",
    "video.description": "Personas reales. Disciplina real. Progreso real. Eso es nuestro marketing.",
    "video.coming": "Próximamente",
    "video.comingSub": "Nuevos videos de campaña muy pronto",

    // Clothing
    "clothing.label": "Drop 001",
    "clothing.title": "Forged in Silence",
    "clothing.description": "La colección que introduce la filosofía detrás de NØIRVAEL. Atemporal. Mínimo. Construcción premium. Cantidades limitadas.",
    "clothing.add": "Agregar",
    "clothing.viewAll": "Ver Toda la Colección",

    // Collection Page
    "collection.title": "Colección Completa",
    "collection.subtitle": "Cada pieza tiene significado",
    "collection.description": "Cantidades limitadas. Construcción premium. Diseño guiado por la historia. Para tallas, disponibilidad y pedidos, escríbenos por WhatsApp.",
    "collection.cta": "Pedir por WhatsApp",
    "collection.back": "Volver al Inicio",

    // Testimonials
    "testimonials.label": "Comunidad",
    "testimonials.title": "Construido por constructores",
    "testimonials.description": "NØIRVAEL no está construido por influencers. Está construido por deportistas, emprendedores, fotógrafos, diseñadores y creadores que viven la filosofía.",
    "testimonials.0.role": "Atleta",
    "testimonials.0.text": "La calidad de la ropa NØIRVAEL no tiene comparación. Las telas se sienten premium y el corte es perfecto para entrenar y para el día a día.",
    "testimonials.1.role": "Emprendedor",
    "testimonials.1.text": "He probado muchas marcas de ropa deportiva pero NØIRVAEL destaca. Los diseños son limpios, el material respira bien y siempre recibo cumplidos.",
    "testimonials.2.role": "Creador",
    "testimonials.2.text": "El hoodie Forged in Silence es mi pieza favorita. Perfecto para el gym y para salir. La atención al detalle es de otro nivel.",
    "testimonials.3.role": "Constructor",
    "testimonials.3.text": "Empecé con una camiseta y ahora tengo la colección completa. Los joggers y las gorras son increíbles. NØIRVAEL es mi marca de cabecera.",
    "testimonials.4.role": "Diseñador",
    "testimonials.4.text": "NØIRVAEL logra el balance perfecto entre deportivo y elegante. Uso sus prendas en todos lados, no solo en el gym. La calidad perdura.",
    "testimonials.5.role": "Embajador",
    "testimonials.5.text": "Desde el empaque hasta el producto, todo en NØIRVAEL grita calidad. La calidad se recuerda mucho después de que se olvida el precio.",

    // Contact
    "contact.label": "Contacto",
    "contact.title": "Únete al movimiento",
    "contact.description": "Haz tu pedido, pregunta por tallas y disponibilidad, o consulta sobre colaboraciones",
    "contact.phone": "Teléfono",
    "contact.email": "Email",
    "contact.whatsapp": "WhatsApp",
    "contact.instagram": "Instagram",
    "contact.form.title": "Envíanos un mensaje",
    "contact.form.name": "Nombre",
    "contact.form.namePh": "Tu nombre",
    "contact.form.lastName": "Apellido",
    "contact.form.lastNamePh": "Tu apellido",
    "contact.form.email": "Email",
    "contact.form.emailPh": "tu@email.com",
    "contact.form.phone": "Teléfono",
    "contact.form.phonePh": "+1 555 123 4567",
    "contact.form.message": "Mensaje",
    "contact.form.messagePh": "Me interesa... (tallas, disponibilidad, colaboraciones, mayoreo...)",
    "contact.form.send": "Enviar Mensaje",
    "contact.location.title": "Ubicación",
    "contact.schedule.title": "Horario",
    "contact.schedule.weekdays": "Lunes - Viernes: 9:00 - 19:00",
    "contact.schedule.saturday": "Sábados: 10:00 - 15:00",
    "contact.schedule.sunday": "Domingos: Cerrado",
    "contact.ready.title": "¿Listo para vestir NØIRVAEL?",
    "contact.ready.description": "Algunas personas llevan marcas. Otros las construyen. Elige con sabiduría.",
    "contact.ready.cta": "Hacer Pedido",

    // Footer
    "footer.description": "Una marca de estilo de vida premium creada para quienes eligen la disciplina en lugar de la comodidad. Forged in Silence.",
    "footer.shop": "Tienda",
    "footer.shop.collection": "Colección Completa",
    "footer.shop.new": "Nuevos Drops",
    "footer.shop.bestsellers": "Más Vendidos",
    "footer.shop.accessories": "Accesorios",
    "footer.company": "Empresa",
    "footer.company.about": "Nuestra Historia",
    "footer.company.testimonials": "Comunidad",
    "footer.company.contact": "Contacto",
    "footer.company.blog": "Journal",
    "footer.company.faq": "Preguntas Frecuentes",
    "footer.legal": "Legal",
    "footer.legal.privacy": "Política de Privacidad",
    "footer.legal.terms": "Términos y Condiciones",
    "footer.legal.cookies": "Política de Cookies",
    "footer.legal.notice": "Aviso Legal",
    "footer.copyright": "Todos los derechos reservados.",
    "footer.tagline": "Forged in Silence",

    // Banner
    "banner.noirvael.sub": "Raíces diferentes. Un legado.",
  },
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en")

  useEffect(() => {
    const saved = localStorage.getItem("noirvael-lang") as Locale | null
    if (saved && (saved === "en" || saved === "es")) {
      setLocaleState(saved)
    }
  }, [])

  const setLocale = (l: Locale) => {
    setLocaleState(l)
    localStorage.setItem("noirvael-lang", l)
  }

  const t = (key: string): string => dict[locale][key] ?? key

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  )
}
