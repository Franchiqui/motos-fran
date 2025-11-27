export const SITE_CONFIG = {
  name: "Motos Fran Run",
  description: "Tienda especializada en artículos para motos y motociclistas",
  url: "https://motosfranrun.com",
  ogImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=630&fit=crop",
  links: {
    twitter: "https://twitter.com/motosfranrun",
    github: "https://github.com/motosfranrun",
  },
}

export const NAVIGATION = [
  { name: "Inicio", href: "/" },
  { name: "Productos", href: "/productos" },
  { name: "Categorías", href: "/categorias" },
  { name: "Ofertas", href: "/ofertas" },
  { name: "Contacto", href: "/contacto" },
]

export const CATEGORIES = [
  {
    name: "Cascos",
    description: "Cascos de seguridad certificados",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
    href: "/cascos"
  },
  {
    name: "Chaquetas",
    description: "Protección y estilo para el camino",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    href: "/chaquetas"
  },
  {
    name: "Guantes",
    description: "Protección para tus manos",
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=400&h=300&fit=crop",
    href: "/guantes"
  },
  {
    name: "Accesorios",
    description: "Mejora tu experiencia de manejo",
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=400&h=300&fit=crop",
    href: "/accesorios"
  }
]

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Carlos Rodríguez",
    role: "Motociclista profesional",
    content: "Excelente calidad en sus productos. Los cascos que compré superaron mis expectativas en seguridad y comodidad.",
    avatar: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop&crop=face",
    rating: 5
  },
  {
    id: 2,
    name: "María González",
    role: "Viajera frecuente",
    content: "La chaqueta que adquirí es perfecta para mis viajes largos. Material resistente y diseño moderno.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    rating: 5
  },
  {
    id: 3,
    name: "Roberto Silva",
    role: "Entusiasta de motos",
    content: "Los guantes tienen un agarre excelente y la protección es de primera calidad. Muy recomendados.",
    avatar: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=150&h=150&fit=crop&crop=face",
    rating: 4
  },
  {
    id: 4,
    name: "Ana Martínez",
    role: "Comunidad motera",
    content: "El servicio al cliente es excepcional y los productos llegan en perfecto estado. Siempre compro aquí.",
    avatar: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=150&h=150&fit=crop&crop=face",
    rating: 5
  },
  {
    id: 5,
    name: "David López",
    role: "Mecánico especializado",
    content: "Los accesorios que venden son de alta calidad y duraderos. Precios competitivos y buen stock.",
    avatar: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=150&h=150&fit=crop&crop=face",
    rating: 5
  },
  {
    id: 6,
    name: "Laura Pérez",
    role: "Turista motera",
    content: "Compré todo mi equipo aquí para mi viaje por Sudamérica. Todo funcionó perfectamente durante 6 meses.",
    avatar: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=150&h=150&fit=crop&crop=face",
    rating: 5
  }
]

export const GALLERY_IMAGES = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
    alt: "Cascos de motociclista"
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
    alt: "Chaquetas de protección"
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=600&h=400&fit=crop",
    alt: "Guantes profesionales"
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=600&h=400&fit=crop",
    alt: "Accesorios para motos"
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=400&fit=crop",
    alt: "Equipamiento completo"
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
    alt: "Comunidad motera"
  }
]

export const FOOTER_LINKS = {
  products: [
    { name: "Cascos", href: "/cascos" },
    { name: "Chaquetas", href: "/chaquetas" },
    { name: "Guantes", href: "/guantes" },
    { name: "Botas", href: "/botas" },
    { name: "Accesorios", href: "/accesorios" },
  ],
  company: [
    { name: "Sobre Nosotros", href: "/nosotros" },
    { name: "Blog", href: "/blog" },
    { name: "Carreras", href: "/carreras" },
    { name: "Contacto", href: "/contacto" },
  ],
  support: [
    { name: "Preguntas Frecuentes", href: "/faq" },
    { name: "Envíos", href: "/envios" },
    { name: "Devoluciones", href: "/devoluciones" },
    { name: "Garantías", href: "/garantias" },
  ],
}

export const SOCIAL_LINKS = [
  { name: "Facebook", href: "#", icon: "Facebook" },
  { name: "Instagram", href: "#", icon: "Instagram" },
  { name: "Twitter", href: "#", icon: "Twitter" },
  { name: "YouTube", href: "#", icon: "YouTube" },
]