'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDownIcon, PhoneIcon, EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/outline';

const testimonials = [
  {
    id: 1,
    name: "Carlos Rodríguez",
    role: "Motociclista profesional",
    content: "Excelente calidad en cascos y accesorios. La atención al cliente es excepcional.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "María González",
    role: "Viajera frecuente",
    content: "Encontré todo lo que necesitaba para mi viaje por carretera. Muy recomendable.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Roberto Silva",
    role: "Mecánico especializado",
    content: "Las herramientas y repuestos son de primera calidad. Precios competitivos.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 4,
    name: "Ana Martínez",
    role: "Motociclista urbana",
    content: "Me encanta la variedad de chaquetas y equipamiento de seguridad que ofrecen.",
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 5,
    name: "David López",
    role: "Aventurero",
    content: "El equipo de camping y aventura es perfecto para mis expediciones en moto.",
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 6,
    name: "Laura Fernández",
    role: "Instructora de manejo",
    content: "Recomiendo Fran Run a todos mis estudiantes. Calidad y seguridad garantizadas.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop&crop=face"
  }
];

const galleryImages = [
  "https://images.unsplash.com/photo-1552664730-d307ca884978?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=450&h=300&fit=crop"
];

const faqs = [
  {
    question: "¿Hacen envíos a todo el país?",
    answer: "Sí, realizamos envíos a toda la república con diferentes opciones de entrega."
  },
  {
    question: "¿Ofrecen garantía en sus productos?",
    answer: "Todos nuestros productos cuentan con garantía del fabricante y soporte técnico."
  },
  {
    question: "¿Puedo probarme la ropa antes de comprar?",
    answer: "Sí, en nuestra tienda física puedes probarte todo el equipo y recibir asesoramiento."
  }
];

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-blue-900 to-cyan-600">
      {/* Navigation */}
      <nav className="bg-black/80 backdrop-blur-md border-b border-cyan-500/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex-shrink-0"
              >
                <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Motos Fran Run
                </h1>
              </motion.div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {['Inicio', 'Productos', 'Servicios', 'Galería', 'Contacto'].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-gray-300 hover:text-yellow-400 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-400 hover:text-white focus:outline-none focus:text-white"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black/95">
              {['Inicio', 'Productos', 'Servicios', 'Galería', 'Contacto'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-gray-300 hover:text-yellow-400 block px-3 py-2 rounded-md text-base font-medium"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-blue-900/60 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1200&h=800&fit=crop")'
          }}
        ></div>
        
        <div className="relative z-20 text-center text-white max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-yellow-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Vive la Aventura
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-8 text-gray-200"
          >
            Todo para el motociclista moderno. Calidad, seguridad y estilo.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105">
              Ver Productos
            </button>
            <button className="border-2 border-cyan-400 hover:bg-cyan-400/10 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300">
              Contactar
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        >
          <ChevronDownIcon className="h-8 w-8 text-yellow-400 animate-bounce" />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-blue-900/50 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Lo Mejor para tu Moto
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Descubre nuestra amplia gama de productos y servicios diseñados para motociclistas exigentes
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title:"Cascos de Seguridad",
                description:"Protección certificada con los últimos diseños y tecnologías",
                icon:"🛡️"
              },
              {
                title:"Equipamiento Completo",
                description:"Chaquetas, guantes, botas y protecciones de alta calidad",
                icon:"🧥"
              },
              {
                title:"Accesorios y Repuestos",
                description:"Todo lo que necesitas para personalizar y mantener tu moto",
                icon:"🔧"
              }
            ].map((feature,index)=>(
              <motion.div
                key={feature.title}
                initial={{opacity:0,y:30}}
                whileInView={{opacity:1,y:0}}
                transition={{duration:0.6,delay:index*0.2}}
                className="bg-black/40 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-8 text-center hover:border-cyan-400/40 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-b from-black to-blue-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{opacity:0,y:30}}
            whileInView={{opacity:1,y:0}}
            transition={{duration:0.6}}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Lo Que Dicen Nuestros Clientes
            </h2>
            <p className="text-xl text-gray-300">
              Experiencias reales de motociclistas como tú
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial,index)=>(
              <motion.div
                key={testimonial.id}
                initial={{opacity :0,y :30}}
                whileInView={{opacity :1,y :0}}
                transition={{duration :0.6,delay :index *0.1}}
                className="bg-black/40 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-400/40 transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="text-white font-semibold">{testimonial.name}</h4>
                    <p className="text-yellow-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 italic">"{testimonial.content}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-gradient-to-b from-blue-900/50 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{opacity:0,y:30}}
            whileInView={{opacity:1,y:0}}
            transition={{duration:0.6}}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Nuestro Mundo
            </h2>
            <p className="text-xl text-gray-300">
              Descubre la pasión por las dos ruedas
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image,index)=>(
              <motion.div
                key={index}
                initial={{opacity :0,scale :0.9}}
                whileInView={{opacity :1,scale :1}}
                transition={{duration :0.6,delay :index *0.1}}
                className="relative group overflow-hidden rounded-xl cursor-pointer"
              >
                <img
                  src={image}
                  alt={`Gallery image ${index +1}`}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-semibold text-lg">Ver más</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gradient-to-b from-black to-blue-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{opacity:0,x:-30}}
              whileInView={{opacity:1,x:0}}
              transition={{duration:0.6}}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Sobre Motos Fran Run
              </h2>
              <p className="text-gray-300 text-lg mb-6">
                Con más de 15 años en el sector, somos tu aliado confiable en el mundo del motociclismo. 
                Nos especializamos en ofrecer productos de calidad que combinan seguridad, estilo y rendimiento.
              </p>
              <p className="text-gray-300 text-lg mb-8">
                Nuestra misión es proporcionar a cada motociclista el equipamiento perfecto para vivir 
                su pasión con total confianza y comodidad.
              </p>
              <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105">
                Conoce Más
              </button>
            </motion.div>
            <motion.div
              initial={{opacity:0,x:30}}
              whileInView={{opacity:1,x:0}}
              transition={{duration:0.6}}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&h=400&fit=crop"
                alt="Nuestra tienda"
                className="rounded-xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-b from-blue-900/50 to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{opacity:0,y:30}}
            whileInView={{opacity:1,y:0}}
            transition={{duration:0.6}}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Preguntas Frecuentes
            </h2>
            <p className="text-xl text-gray-300">
              Resolvemos tus dudas más comunes
            </p>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{opacity:0,y:20}}
                whileInView={{opacity:1,y:0}}
                transition={{duration:0.6,delay:index*0.1}}
                className="bg-black/40 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-400/40 transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-white mb-3">{faq.question}</h3>
                <p className="text-gray-300">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-b from-black to-blue-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{opacity:0,y:30}}
            whileInView={{opacity:1,y:0}}
            transition={{duration:0.6}}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Contáctanos
            </h2>
            <p className="text-xl text-gray-300">
              Estamos aquí para ayudarte
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{opacity:0,y:30}}
              whileInView={{opacity:1,y:0}}
              transition={{duration:0.6}}
              className="text-center"
            >
              <PhoneIcon className="h-8 w-8 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Teléfono</h3>
              <p className="text-gray-300">+1 (555) 123-4567</p>
            </motion.div>
            <motion.div
              initial={{opacity:0,y:30}}
              whileInView={{opacity:1,y:0}}
              transition={{duration:0.6,delay:0.2}}
              className="text-center"
            >
              <EnvelopeIcon className="h-8 w-8 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Email</h3>
              <p className="text-gray-300">info@franrun.com</p>
            </motion.div>
            <motion.div
              initial={{opacity:0,y:30}}
              whileInView={{opacity:1,y:0}}
              transition={{duration:0.6,delay:0.4}}
              className="text-center"
            >
              <MapPinIcon className="h-8 w-8 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Dirección</h3>
              <p className="text-gray-300">Av. Principal 123, Ciudad</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-cyan-500/20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4">
                Motos Fran Run
              </h3>
              <p className="text-gray-300 mb-4 max-w-md">
                Tu destino confiable para todo lo relacionado con motociclismo. Calidad, seguridad y pasión sobre ruedas.
              </p>
              <div className="flex space-x-4">
                {['Facebook', 'Instagram', 'Twitter', 'YouTube'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="text-gray-400 hover:text-yellow-400 transition-colors duration-200"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Enlaces Rápidos</h4>
              <ul className="space-y-2">
                {['Inicio', 'Productos', 'Servicios', 'Galería', 'Contacto'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2">
                {['Términos y Condiciones', 'Política de Privacidad', 'Aviso Legal', 'Garantías'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Motos Fran Run. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}