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
    "nav.clothing": "Clothing",
    "nav.testimonials": "Testimonials",
    "nav.contact": "Contact",
    "nav.cta": "Shop Now",

    // Hero
    "hero.badge": "Forged in Silence",
    "hero.welcome": "Welcome to",
    "hero.description": "Premium sportswear designed for those who train hard and live with purpose. Style, performance and elegance in every piece.",
    "hero.cta1": "Explore Collection",
    "hero.cta2": "Watch Video",

    // About
    "about.label": "About Us",
    "about.title": "NØIRVAEL",
    "about.description": "Born from the fusion of style and discipline, NØIRVAEL is more than a brand — it's a movement. We create premium sportswear for those who train hard and live with purpose. Every piece is forged in silence, designed to perform and built to last.",
    "about.floatStat": "Products Sold",
    "about.cert.title": "Premium Quality",
    "about.cert.sub": "Certified materials",
    "about.focus.title": "Unique Design",
    "about.focus.sub": "Original collections",
    "about.passion.title": "Community",
    "about.passion.sub": "Growing worldwide",
    "about.results.title": "Proven Results",
    "about.results.sub": "500+ happy clients",
    "about.cta": "Know Our Story",

    // About Page
    "aboutPage.hero": "Our Story",
    "aboutPage.heroSub": "The journey behind NØIRVAEL — from vision to movement",
    "aboutPage.mission.label": "Our Mission",
    "aboutPage.mission.title": "Forged in Silence",
    "aboutPage.mission.text": "NØIRVAEL was born from the belief that greatness is built in silence — in the early mornings, the late nights, the reps no one sees. We create sportswear that honors that grind, combining premium materials with designs that move from the gym to the street seamlessly.",
    "aboutPage.vision.label": "Our Vision",
    "aboutPage.vision.title": "Beyond the Gym",
    "aboutPage.vision.text": "To become the global reference in premium sportswear that bridges performance and lifestyle. We envision a world where what you wear reflects the discipline you carry — a community united by purpose, style and the silent pursuit of greatness.",
    "aboutPage.team.label": "The Team",
    "aboutPage.team.title": "The people behind NØIRVAEL",
    "aboutPage.team.role": "Role",
    "aboutPage.back": "Back to Home",

    // Video
    "video.label": "Videos",
    "video.title": "NØIRVAEL in Motion",
    "video.description": "Watch our latest campaigns and see the collection come to life",
    "video.coming": "Coming Soon",
    "video.comingSub": "New promotional videos dropping soon",

    // Clothing
    "clothing.label": "Collection",
    "clothing.title": "NØIRVAEL Sportswear",
    "clothing.description": "Garments designed for peak performance with the elegance that defines our brand",
    "clothing.add": "Add",
    "clothing.viewAll": "View Full Collection",

    // Collection Page
    "collection.title": "Full Collection",
    "collection.subtitle": "Every piece, forged in silence",
    "collection.description": "Browse our complete catalog. For sizes, availability and orders, reach out via WhatsApp.",
    "collection.cta": "Order via WhatsApp",
    "collection.back": "Back to Home",

    // Testimonials
    "testimonials.label": "Testimonials",
    "testimonials.title": "What our clients say",
    "testimonials.description": "Discover why NØIRVAEL is the brand of choice for those who demand style and quality",
    "testimonials.0.role": "Loyal customer",
    "testimonials.0.text": "The quality of NØIRVAEL clothing is unmatched. The fabrics feel premium and the fit is perfect for training and everyday wear.",
    "testimonials.1.role": "Fitness enthusiast",
    "testimonials.1.text": "I've tried many sportswear brands but NØIRVAEL stands out. The designs are clean, the material breathes well, and I always get compliments.",
    "testimonials.2.role": "Athlete",
    "testimonials.2.text": "The Forged in Silence hoodie is my favorite piece. Perfect for the gym and going out. The attention to detail is next level.",
    "testimonials.3.role": "Repeat buyer",
    "testimonials.3.text": "I started with one t-shirt and now I have the full collection. The joggers and caps are incredible. NØIRVAEL is my go-to brand.",
    "testimonials.4.role": "Fashion lover",
    "testimonials.4.text": "NØIRVAEL nails the balance between sporty and stylish. I wear their pieces everywhere, not just the gym. The quality lasts.",
    "testimonials.5.role": "Brand ambassador",
    "testimonials.5.text": "From packaging to product, everything about NØIRVAEL screams quality. The Thank You Pack was a great touch. Highly recommend.",

    // Contact
    "contact.label": "Contact",
    "contact.title": "Order your NØIRVAEL gear",
    "contact.description": "Place your order, ask about sizes and availability, or get in touch with us",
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
    "contact.form.phonePh": "+34 612 345 678",
    "contact.form.message": "Message",
    "contact.form.messagePh": "I'm interested in... (sizes, availability, bulk orders, collaborations...)",
    "contact.form.send": "Send Message",
    "contact.location.title": "Location",
    "contact.schedule.title": "Schedule",
    "contact.schedule.weekdays": "Monday - Friday: 9:00 - 19:00",
    "contact.schedule.saturday": "Saturdays: 10:00 - 15:00",
    "contact.schedule.sunday": "Sundays: Closed",
    "contact.ready.title": "Ready to rep NØIRVAEL?",
    "contact.ready.description": "Place your order now. We ship nationwide. Elevate your style.",
    "contact.ready.cta": "Place Order",

    // Footer
    "footer.description": "Your premium sportswear brand. Designed for those who live with purpose and move with style.",
    "footer.shop": "Shop",
    "footer.shop.collection": "Full Collection",
    "footer.shop.new": "New Arrivals",
    "footer.shop.bestsellers": "Bestsellers",
    "footer.shop.accessories": "Accessories",
    "footer.company": "Company",
    "footer.company.about": "About Us",
    "footer.company.testimonials": "Testimonials",
    "footer.company.contact": "Contact",
    "footer.company.blog": "Blog",
    "footer.company.faq": "FAQ",
    "footer.legal": "Legal",
    "footer.legal.privacy": "Privacy Policy",
    "footer.legal.terms": "Terms & Conditions",
    "footer.legal.cookies": "Cookie Policy",
    "footer.legal.notice": "Legal Notice",
    "footer.copyright": "All rights reserved.",
    "footer.tagline": "Forged in Silence",

    // Banner
    "banner.noirvael.sub": "Performance without compromise",
  },
  es: {
    // Nav
    "nav.about": "Nosotros",
    "nav.clothing": "Ropa",
    "nav.testimonials": "Testimonios",
    "nav.contact": "Contacto",
    "nav.cta": "Comprar Ahora",

    // Hero
    "hero.badge": "Forged in Silence",
    "hero.welcome": "Bienvenido a",
    "hero.description": "Ropa deportiva premium diseñada para quienes entrenan duro y viven con propósito. Estilo, rendimiento y elegancia en cada pieza.",
    "hero.cta1": "Explorar Colección",
    "hero.cta2": "Ver Video",

    // About
    "about.label": "Sobre Nosotros",
    "about.title": "NØIRVAEL",
    "about.description": "Nacida de la fusión entre estilo y disciplina, NØIRVAEL es más que una marca — es un movimiento. Creamos ropa deportiva premium para quienes entrenan duro y viven con propósito. Cada pieza es forjada en silencio, diseñada para rendir y construida para durar.",
    "about.floatStat": "Productos Vendidos",
    "about.cert.title": "Calidad Premium",
    "about.cert.sub": "Materiales certificados",
    "about.focus.title": "Diseño Único",
    "about.focus.sub": "Colecciones originales",
    "about.passion.title": "Comunidad",
    "about.passion.sub": "Creciendo mundialmente",
    "about.results.title": "Resultados Comprobados",
    "about.results.sub": "500+ clientes felices",
    "about.cta": "Conoce Nuestra Historia",

    // About Page
    "aboutPage.hero": "Nuestra Historia",
    "aboutPage.heroSub": "El camino detrás de NØIRVAEL — de la visión al movimiento",
    "aboutPage.mission.label": "Nuestra Misión",
    "aboutPage.mission.title": "Forged in Silence",
    "aboutPage.mission.text": "NØIRVAEL nació de la creencia de que la grandeza se construye en silencio — en las madrugadas, las noches largas, las repeticiones que nadie ve. Creamos ropa deportiva que honra ese esfuerzo, combinando materiales premium con diseños que van del gym a la calle sin esfuerzo.",
    "aboutPage.vision.label": "Nuestra Visión",
    "aboutPage.vision.title": "Más Allá del Gym",
    "aboutPage.vision.text": "Convertirnos en la referencia global de ropa deportiva premium que conecta rendimiento y estilo de vida. Visualizamos un mundo donde lo que vistes refleja la disciplina que llevas — una comunidad unida por propósito, estilo y la búsqueda silenciosa de la grandeza.",
    "aboutPage.team.label": "El Equipo",
    "aboutPage.team.title": "Las personas detrás de NØIRVAEL",
    "aboutPage.team.role": "Rol",
    "aboutPage.back": "Volver al Inicio",

    // Video
    "video.label": "Videos",
    "video.title": "NØIRVAEL en Movimiento",
    "video.description": "Mira nuestras últimas campañas y ve la colección cobrar vida",
    "video.coming": "Próximamente",
    "video.comingSub": "Nuevos videos promocionales muy pronto",

    // Clothing
    "clothing.label": "Colección",
    "clothing.title": "Ropa Deportiva NØIRVAEL",
    "clothing.description": "Prendas diseñadas para el máximo rendimiento con la elegancia que define nuestra marca",
    "clothing.add": "Agregar",
    "clothing.viewAll": "Ver Toda la Colección",

    // Collection Page
    "collection.title": "Colección Completa",
    "collection.subtitle": "Cada pieza, forjada en silencio",
    "collection.description": "Explora nuestro catálogo completo. Para tallas, disponibilidad y pedidos, escríbenos por WhatsApp.",
    "collection.cta": "Pedir por WhatsApp",
    "collection.back": "Volver al Inicio",

    // Testimonials
    "testimonials.label": "Testimonios",
    "testimonials.title": "Lo que dicen nuestros clientes",
    "testimonials.description": "Descubre por qué NØIRVAEL es la marca elegida por quienes exigen estilo y calidad",
    "testimonials.0.role": "Cliente fiel",
    "testimonials.0.text": "La calidad de la ropa NØIRVAEL no tiene comparación. Las telas se sienten premium y el corte es perfecto para entrenar y para el día a día.",
    "testimonials.1.role": "Entusiasta del fitness",
    "testimonials.1.text": "He probado muchas marcas de ropa deportiva pero NØIRVAEL destaca. Los diseños son limpios, el material respira bien y siempre recibo cumplidos.",
    "testimonials.2.role": "Atleta",
    "testimonials.2.text": "El hoodie Forged in Silence es mi pieza favorita. Perfecto para el gym y para salir. La atención al detalle es de otro nivel.",
    "testimonials.3.role": "Comprador recurrente",
    "testimonials.3.text": "Empecé con una camiseta y ahora tengo la colección completa. Los joggers y las gorras son increíbles. NØIRVAEL es mi marca de cabecera.",
    "testimonials.4.role": "Amante de la moda",
    "testimonials.4.text": "NØIRVAEL logra el balance perfecto entre deportivo y elegante. Uso sus prendas en todos lados, no solo en el gym. La calidad perdura.",
    "testimonials.5.role": "Embajador de marca",
    "testimonials.5.text": "Desde el empaque hasta el producto, todo en NØIRVAEL grita calidad. El Thank You Pack fue un gran detalle. Totalmente recomendado.",

    // Contact
    "contact.label": "Contacto",
    "contact.title": "Ordena tu ropa NØIRVAEL",
    "contact.description": "Haz tu pedido, pregunta por tallas y disponibilidad, o ponte en contacto con nosotros",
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
    "contact.form.phonePh": "+34 612 345 678",
    "contact.form.message": "Mensaje",
    "contact.form.messagePh": "Me interesa... (tallas, disponibilidad, pedidos, colaboraciones...)",
    "contact.form.send": "Enviar Mensaje",
    "contact.location.title": "Ubicación",
    "contact.schedule.title": "Horario",
    "contact.schedule.weekdays": "Lunes - Viernes: 9:00 - 19:00",
    "contact.schedule.saturday": "Sábados: 10:00 - 15:00",
    "contact.schedule.sunday": "Domingos: Cerrado",
    "contact.ready.title": "¿Listo para vestir NØIRVAEL?",
    "contact.ready.description": "Haz tu pedido ahora. Envíos a todo el país. Eleva tu estilo.",
    "contact.ready.cta": "Hacer Pedido",

    // Footer
    "footer.description": "Tu marca de ropa deportiva premium. Diseñada para quienes viven con propósito y se mueven con estilo.",
    "footer.shop": "Tienda",
    "footer.shop.collection": "Colección Completa",
    "footer.shop.new": "Novedades",
    "footer.shop.bestsellers": "Más Vendidos",
    "footer.shop.accessories": "Accesorios",
    "footer.company": "Empresa",
    "footer.company.about": "Sobre Nosotros",
    "footer.company.testimonials": "Testimonios",
    "footer.company.contact": "Contacto",
    "footer.company.blog": "Blog",
    "footer.company.faq": "Preguntas Frecuentes",
    "footer.legal": "Legal",
    "footer.legal.privacy": "Política de Privacidad",
    "footer.legal.terms": "Términos y Condiciones",
    "footer.legal.cookies": "Política de Cookies",
    "footer.legal.notice": "Aviso Legal",
    "footer.copyright": "Todos los derechos reservados.",
    "footer.tagline": "Forged in Silence",

    // Banner
    "banner.noirvael.sub": "Rendimiento sin compromisos",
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
