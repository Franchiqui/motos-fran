import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// components/hero-section.tsx
'use client';

import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-black via-blue-900 to-cyan-600 overflow-hidden">
      <div className="absolute inset-0 bg-black/50"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent">
              Motos Fran Run
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl">
            Todo lo que necesitas para tu moto y aventura. Accesorios premium, repuestos de calidad y equipamiento profesional.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all"
            >
              Ver Catálogo
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-cyan-400 text-cyan-400 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-cyan-400/10 transition-all"
            >
              Contactar
            </motion.button>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}

// components/testimonials-section.tsx
'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Carlos Rodríguez",
    role: "Motociclista Profesional",
    content: "La calidad de los productos es excepcional. Los cascos que compré superaron todas mis expectativas.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Ana Martínez",
    role: "Viajera Aventurera",
    content: "Perfecto para mis viajes largos. El equipamiento es cómodo y duradero incluso en condiciones extremas.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Miguel Sánchez",
    role: "Mecánico Especializado",
    content: "Los repuestos son de primera calidad y el servicio al cliente es excelente. Muy recomendado.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 4,
    name: "Laura González",
    role: "Entusiasta del Motocross",
    content: "Encontré todo lo que necesitaba para mi moto de cross. Los precios son muy competitivos.",
    rating: 4,
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 5,
    name: "David López",
    role: "Comunidad MotoClub",
    content: "Excelente variedad de productos y envíos rápidos. Siempre son mi primera opción.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 6,
    name: "Sofía Ramírez",
    role: "Turismo en Moto",
    content: "Los accesorios de navegación y comfort han mejorado mucho mis viajes. Calidad premium.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Miles de motociclistas confían en nosotros para sus aventuras y necesidades diarias
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-cyan-500/50 transition-all"
            >
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h3 className="text-white font-semibold">{testimonial.name}</h3>
                  <p className="text-cyan-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
              
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'
                    }`}
                  />
                ))}
              </div>
              
              <p className="text-gray-300 leading-relaxed">{testimonial.content}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// components/gallery-section.tsx
'use client';

import { motion } from 'framer-motion';

const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=450&h=300&fit=crop",
    title: "Cascos Deportivos",
    category: "Protección"
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=450&h=300&fit=crop",
    title: "Chaquetas Térmicas",
    category: "Indumentaria"
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=450&h=300&fit=crop",
    title: "Repuestos Originales",
    category: "Mecánica"
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=450&h=300&fit=crop",
    title: "Accesorios LED",
    category: "Iluminación"
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=450&h=300&fit=crop",
    title: "Sistemas de Navegación",
    category: "Tecnología"
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=450&h=300&fit=crop",
    title: "Equipaje Especializado",
    category: "Viaje"
  }
];

export default function GallerySection() {
  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Nuestros Productos
          </h2>
          <p className="text-xl text-gray-300 max-w -3xl mx-auto">
            Descubre nuestra amplia gama de productos para motociclistas exigentes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap -8">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale : 1.05 }}
              className="group relative overflow-hidden rounded-xl bg-gray -800"
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h -80 object -cover group-hover :scale -110 transition-transform duration -500"
              />
              <div className="absolute inset -0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity -0 group-hover :opacity -100 transition-opacity duration -300">
                <div className="absolute bottom -0 left -0 right -0 p -6">
                  <span className="inline-block bg-gradient-to-r from-yellow -500 to -cyan -500 text-black px -3 py -1 rounded-full text-sm font-semibold mb -2">
                    {image.category}
                  </span>
                  <h3 className="text-white text-xl font-bold">{image.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity :0, y :20 }}
          whileInView={{ opacity :1, y :0 }}
          transition={{ duration :0.6, delay :0.4 }}
          className="text-center mt -12"
        >
          <button className="bg-gradient-to-r from-blue -600 to -cyan -600 text-white px -8 py -4 rounded-lg font-semibold text-lg hover :shadow-xl transition-all hover :from-blue -700 hover :to -cyan -700">
            Ver Catálogo Completo
          </button>
        </motion.div>
      </div>
    </section>
  );
}

// components/footer.tsx
'use client';

import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray -900 to-black text-white">
      <div className="max-w -7xl mx-auto px -4 sm :px -6 lg :px -8 py -16">
        <div className="grid grid-cols -1 md :grid-cols -2 lg :grid-cols -4 gap -8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity :0, y :20 }}
            whileInView={{ opacity :1, y :0 }}
            transition={{ duration :0.6 }}
            className="lg :col-span -1"
          >
            <h3 className="text -2xl font-bold bg-gradient-to-r from-yellow -400 to -cyan -400 bg-clip-text text-transparent mb -4">
              Motos Fran Run
            </h3>
            <p className="text-gray -300 mb -6 leading-relaxed">
              Tu tienda de confianza para todo lo relacionado con motos. Calidad, seguridad y pasión por las dos ruedas.
            </p>
            <div className="flex space-x -4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, index) => (
                <motion.a
                  key={index}
                  whileHover={{ scale :1.1 }}
                  whileTap={{ scale :0.9 }}
                  href="#"
                  className="w -10 h -10 bg-gray -800 rounded-full flex items-center justify-center hover :bg-gradient-to-r hover :from-yellow -500 hover :to -cyan -500 transition-all"
                >
                  <Icon className="w -5 h -5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity :0, y :20 }}
            whileInView={{ opacity :1, y :0 }}
            transition={{ duration :0.6, delay :0.1 }}
          >
            <h4 className="text-lg font-semibold mb -4 text-white">Categorías</h4>
            <ul className="space-y -2">
              {['Cascos y Protección', 'Indumentaria', 'Repuestos', 'Accesorios', 'Lubricantes', 'Herramientas'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray -300 hover:text-yellow -400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Customer Service */}
          <motion.div
            initial={{ opacity :0, y :20 }}
            whileInView={{ opacity :1, y :0 }}
            transition={{ duration :0.6, delay :0.2 }}
          >
            <h4 className="text-lg font-semibold mb -4 text-white">Servicio al Cliente</h4>
            <ul className="space-y -2">
              {['Contacto', 'Envíos y Entregas', 'Devoluciones', 'Garantías', 'Preguntas Frecuentes', 'Talleres Afiliados'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray -300 hover:text-yellow -400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity :0, y :20 }}
            whileInView={{ opacity :1, y :0 }}
            transition={{ duration :0.6, delay :0.3 }}
          >
            <h4 className="text})