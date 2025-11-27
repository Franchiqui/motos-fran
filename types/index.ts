export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: Array<{
    label: string;
    href: string;
  }>;
}

// components/HeroSection.tsx
'use client';

import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-black via-blue-900 to-cyan-600 min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-black/50"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Motos <span className="bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent">Fran Run</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Todo lo que necesitas para tu moto y tu pasión sobre dos ruedas. 
            Accesorios premium, repuestos de calidad y equipamiento profesional.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all duration-300"
            >
              Ver Productos
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-cyan-400 text-cyan-400 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-cyan-400/10 transition-all duration-300"
            >
              Conocer Más
            </motion.button>
          </div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
    </section>
  );
}

// components/TestimonialsSection.tsx
'use client';

import { motion } from 'framer-motion';
import { Testimonial } from '@/types';

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Carlos Rodríguez',
    role: 'Motociclista Profesional',
    content: 'Los productos de Fran Run son excepcionales. La calidad de los cascos y accesorios supera todas mis expectativas. ¡Recomendado al 100%!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: '2',
    name: 'María González',
    role: 'Viajera de Ruta',
    content: 'He recorrido más de 10,000 km con el equipamiento de Fran Run. Duradero, cómodo y con un estilo increíble. Mi marca favorita.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: '3',
    name: 'Alejandro Torres',
    role: 'Mecánico Especializado',
    content: 'Como profesional, valoro la calidad. Los repuestos de Fran Run son originales y de primera calidad. Mis clientes siempre satisfechos.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: '4',
    name: 'Laura Mendoza',
    role: 'Entusiasta del Motocross',
    content: 'La ropa técnica para motocross es increíble. Protección máxima sin sacrificar comodidad. ¡No cambio esta marca por ninguna otra!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: '5',
    name: 'Roberto Silva',
    role: 'Comunidad Motera',
    content: 'Fran Run entiende lo que necesitamos los moteros. Productos pensados para nosotros, con diseño y funcionalidad excepcionales.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: '6',
    name: 'Ana Castillo',
    role: 'Instructora de Conducción',
    content: 'Recomiendo Fran Run a todos mis estudiantes. La combinación perfecta entre seguridad, estilo y precio. Excelente servicio al cliente.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=150&h=150&fit=crop&crop=face'
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Lo que dicen nuestros <span className="bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent">clientes</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Más de 10,000 moteros confían en nosotros para sus aventuras sobre dos ruedas
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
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
              
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-600'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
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

// components/GallerySection.tsx
'use client';

import { motion } from 'framer-motion';

const galleryImages = [
  {
    id: '1',
    src: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=450&h=300&fit=crop',
    alt: 'Cascos de moto premium',
    category: 'Cascos'
  },
  {
    id: '2',
    src: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=450&h=300&fit=crop',
    alt: 'Chaquetas de cuero para motociclistas',
    category: 'Indumentaria'
  },
  {
    id: '3',
    src: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=450&h=300&fit=crop',
    alt: 'Guantes profesionales',
    category: 'Accesorios'
  },
  {
    id: '4',
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=450&h=300&fit=crop',
    alt: 'Comunidad motera',
    category: 'Eventos'
  },
  {
    id: '5',
    src: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=450&h=300&fit=crop',
    alt: 'Equipamiento completo',
    category: 'Kits'
  },
  {
    id: '6',
    src: 'https://images.unsplash.com/photo-1542744173 -8e7e53415bb0?w=450&h=300&fit=crop',
    alt: 'Repuestos originales',
    category: 'Repuestos'
  }
];

export default function GallerySection() {
  return (
    <section className="py -20 bg-black">
      <div className="max-w -7xl mx-auto px -4 sm :px -6 lg :px -8">
        <motion.div
          initial ={{ opacity :0 , y :30 }}
          whileInView ={{ opacity :1 , y :0 }}
          transition ={{ duration :0 .8 }}
          viewport ={{ once :true }}
          className ="text -center mb -16"
        >
          <h2 className ="text -4xl md :text -5xl font -bold text -white mb -4">
            Nuestro <span className ="bg -gradient -to -r from -yellow -400 to -cyan -400 bg -clip -text text -transparent">Mundo</span>
          </h2 >
          <p className ="text -xl text -gray -300 max -w -2xl mx -auto">
            Descubre la pasión y calidad que nos define en cada producto
          </p >
        </motion.div >

        <div className ="grid grid -cols -1 sm :grid -cols -2 lg :grid -cols -3 gap -6">
          {galleryImages.map((image , index ) => (
            <motion.div
              key ={image .id }
              initial ={{ opacity :0 , scale :0 .9 }}
              whileInView ={{ opacity :1 , scale :1 }}
              transition ={{ duration :0 .6 , delay :index *  0 .1 }}
              viewport ={{ once :true }}
              className ="relative group overflow -hidden rounded -xl cursor -pointer"
            >
              <img
                src ={image .src }
                alt ={image .alt }
                className ="w -full h -80 object -cover group -hover :scale -110 transition -transform duration -500"
              />
              
              <div className ="absolute inset -0 bg -gradient -to -t from -black via -black /50 to -transparent opacity -80"></div >
              
              <div className ="absolute bottom -0 left -0 right -0 p -6 text -white transform translate -y -2 group -hover :translate -y -0 transition -transform duration -300">
                <h3 className ="text -xl font -bold mb -2">{image .category }</h3 >
                <p className ="text -gray -300 text -sm opacity -0 group -hover :opacity -100 transition -opacity duration -300">
                  {image .alt }
                </p >
              </div >
              
              <div className ="absolute inset -0 border -2 border -transparent group -hover :border -cyan -400 /50 rounded -xl transition -all duration -300"></div >
            </motion.div >
          ))}
        </div >

        <motion.div
          initial ={{ opacity :0 , y :30 }}
          whileInView ={{ opacity :1 , y :0 }}
          transition ={{ duration :0 .8 , delay :0 .4 }}
          viewport ={{ once :true }}
          className ="text -center mt -12"
        >
          <button className ="bg -gradient -to -r from -cyan -500 to -blue -600 text -white px -8 py -4 rounded -lg font -semibold text -lg hover :shadow -lg transition -all duration -300 hover :from -cyan -600 hover :to -blue -700">
            Ver Galería Completa
          </button >
        </motion.div >
      </div >
    </section >
  );
}

// components/Footer.tsx
'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray+900 to-black border-t border-gray+800">
      <div className="max-w+7xl mx-auto px+4 sm+px+6 lg+px+8 py+12">
        <div className="grid grid-cols+1 md+grid-cols+2 lg+grid-cols+4 gap+8">
          {/* Logo y descripción */}
          <div className="lg+col-span+1">
            <h3 className="text+2xl font+bold text+white mb+4">
              Motos <span className="bg-gradient-to-r from-yellow+400 to+cyan+400 bg-clip-text text-transparent">Fran Run</span>
            </h3>
            <p className="text-gray+400 mb+6 leading-relaxed">
              Tu destino premium para accesorios, repuestos y equipamiento de moto. 
              Calidad garantizada y servicio excepcional para la comunidad motera.
            </p>
            <div className="flex space-x+4">
              {['facebook', 'twitter', 'instagram', 'youtube'].map((social) => (
                <button
                  key={social}
                  className="w+10 h+10 bg-gray+800 rounded-full flex items-center justify-center hover+bg+cyan+600 transition-colors duration+300"
                >
                  <span className="text-white text-sm font-semibold">
                    {social[0].toUpperCase()}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h4 className="text-lg font-semibold text-white mb+4">Productos</h4>
            <ul className="space-y+3">
              {['Cascos', 'Chaquetas', 'Guantes', 'Botas',}})]