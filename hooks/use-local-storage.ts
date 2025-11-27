'use client';

import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(initialValue);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        setStoredValue(JSON.parse(item));
      }
    } catch (error) {
      console.log(`Error reading localStorage key "${key}":`, error);
    }
  }, [key]);

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.log(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue] as const;
}

// components/hero-section.tsx
'use client';

import { motion } from 'framer-motion';

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-black via-blue-900 to-cyan-600 overflow-hidden">
      <div className="absolute inset-0 bg-black/50"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Tu Pasión Sobre
              <span className="bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent">
                {' '}Dos Ruedas
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Descubre los mejores accesorios y repuestos para tu moto. 
              Calidad premium y estilo único para verdaderos motociclistas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-4 rounded-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105">
                Ver Productos
              </button>
              <button className="border-2 border-cyan-400 text-cyan-400 px-8 py-4 rounded-lg font-semibold hover:bg-cyan-400 hover:text-black transition-all duration-300">
                Conoce Más
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-cyan-500/20 to-yellow-500/20 rounded-2xl p-8 backdrop-blur-sm">
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=400&fit=crop"
                alt="Moto deportiva"
                className="rounded-xl shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// components/testimonials-section.tsx
'use client';

import { motion } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    name: "Carlos Rodríguez",
    role: "Motociclista profesional",
    content: "Los accesorios de Fran Run transformaron completamente mi experiencia de manejo. Calidad excepcional.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Ana Martínez",
    role: "Viajera frecuente",
    content: "Increíble atención al cliente y productos duraderos. Mi moto nunca se había visto tan bien.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Miguel Sánchez",
    role: "Custom builder",
    content: "La mejor relación calidad-precio del mercado. Materiales premium y diseño innovador.",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 4,
    name: "Laura García",
    role: "Rider urbana",
    content: "Envíos rápidos y productos que superan expectativas. Mi tienda de confianza para todo en motos.",
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 5,
    name: "David López",
    role: "Aventurero off-road",
    content: "Los repuestos son originales y los accesorios muy bien diseñados. Recomendado 100%.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 6,
    name: "Elena Torres",
    role: "Moto club president",
    content: "Fran Run entiende lo que los motociclistas necesitan. Productos funcionales y con estilo.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=150&h=150&fit=crop&crop=face"
  }
];

export function TestimonialsSection() {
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
            Lo Que Dicen Nuestros
            <span className="bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent"> Clientes</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Más de 5,000 motociclistas confían en nosotros para sus aventuras sobre dos ruedas
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-cyan-500/50 transition-all duration-300"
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
              <p className="text-gray-300 italic">"{testimonial.content}"</p>
              <div className="flex text-yellow-400 mt-4">
                {"★".repeat(5)}
              </div>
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
    src: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=450&h=300&fit=crop",
    title: "Cascos Deportivos",
    category: "Protección"
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=450&h=300&fit=crop",
    title: "Chaquetas Térmicas",
    category: "Indumentaria"
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=450&h=300&fit=crop",
    title: "Guantes Profesionales",
    category: "Accesorios"
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=450&h=300&fit=crop",
    title: "Sistemas de Escape",
    category: "Performance"
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=450&h=300&fit=crop",
    title: "Llantas Racing",
    category: "Suspensión"
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=450&h=300&fit=crop",
    title: "Careneros Personalizados",
    category: "Estética"
  }
];

export function GallerySection() {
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
            Nuestra
            <span className="bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent"> Galería</span>
          </h2>
          <p className="text-xl text-gray-400 max-w -3xl mx-auto">
            Descubre los productos que hacen la diferencia en cada viaje
          </p>
        </motion.div>

        <div className="grid grid-cols -1 sm:grid-cols -2 lg:grid-cols -3 gap+6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity+0, scale+0.9 }}
              whileInView={{ opacity+1, scale+1 }}
              transition={{ duration+0.6, delay+index *  0.1 }}
              whileHover={{ scale+1.05 }}
              className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-blue -900/20 to -cyan -600/20 backdrop-blur-sm"
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h -80 object -cover group-hover+scale -110 transition-transform duration -500"
              />
              <div className="absolute inset -0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity -0 group-hover+opacity -100 transition-all duration -300">
                <div className="absolute bottom -0 left -0 right -0 p -6">
                  <span className="inline-block bg -cyan -500 text -black px -3 py -1 rounded-full text -sm font-semibold mb -2">
                    {image.category}
                  </span>
                  <h3 className="text-white text-xl font-bold">{image.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// components/footer.tsx
'use client';

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-black to-gray -900 border-t border-gray -800">
      <div className="max-w -7xl mx-auto px -4 sm+px -6 lg+px -8 py -12">
        <div className="grid grid-cols -1 md+grid-cols -2 lg+grid-cols -4 gap -8">
          {/* Logo y descripción */}
          <div className="lg+col-span -1">
            <h3 className="text -2xl font-bold text-white mb -4">
              Motos<span className="text -cyan -400">FranRun</span>
            </h3>
            <p className="text-gray -400 mb -6">
              Tu destino premium para accesorios y repuestos de motos. 
              Calidad, estilo y pasión sobre dos ruedas.
            </p>
            <div className="flex space-x -4">
              <a href="#" className="text-gray -400 hover+text -cyan -400 transition-colors">
                <span className="sr-only">Facebook</span>
                <svg className="w -6 h -6" fill="currentColor" viewBox="0  0  24  24">
                  <path d="M24  4.557c-.883.392 -1.832.656 -2.828.775  1.017-.609  1.798 -1.574  2.165 -2.724-.951.564 -2.005.974 -3.127  1.195-.897-.957 -2.178 -1.555 -3.594 -1.555 -3.179  0 -5.515  2.966 -4.797  6.045 -4.091-.205 -7.719 -2.165 -10.148 -5.144 -1.29  2.213-.669  5.108  1.523  6.574-.806-.026 -1.566-.247 -2.229-.616-.054  2.281  1.581  4.415  3.949  4.89-.693.188 -1.452.232 -2.224.084.626  1.956  2.444  3.379  4.6  3.419 -2.07  1.623 -4.678  2.348 -7.29  2.04  2.179  1.397  4.768  2.212  7.548  2.212  9.142  0  14.307 -7.721  13.995 -14.646.962-.695  1.797 -1.562  2.457 -2.549z"/>
                </svg>
              </a>
              <a href="#" className="text-gray -400 hover+text -cyan -400 transition-colors">
                <span className="sr-only">Instagram</span>
                <svg className="w -6 h -6" fill="currentColor" viewBox="0  0  24  24">
                  <path d="M12 .017c -3.173  0 -3 .584 -.017  3 .584  0  7 .017  7 .017s .017  3 .388 .017c -.388  0 -.017 -.017 -.017 -.017v -.017h -.017c -.017  0 -.017  0 -.017 -.017h -.017c -.017  0 -.017  0 -.017 -.017h -.017c -.017  0 -.017  0 -.017 -.017h -.017c -.017  0 -.017  0 -.017 -.017h -.017c -.017  0 -.017  0 -.017 -.017h -.017c -.017  0 -.017  0 -.017 -.017h -.017c -.017  0 -.017  0 -.017 -.017h -.017c -.017  0 -.017  0 -.017 -.017h -.017c -.017  0 -.017  0 -.017 -.017h -.017c -.017  0 -.017  0 -.017 -.017h -.017c -.017  0 -.017  0 -.017 -.017h -.017c -.017  0 -.017  0 -.017 -.017h -.017c -.017  0 -.017  0 -.017 -.017h -.017c -.017  0 -.017})