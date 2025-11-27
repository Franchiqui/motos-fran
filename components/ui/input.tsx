'use client';

'use client'

import React from 'react'
import { cn } from '@/lib/utils'

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }

// app/page.tsx
'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Star, Shield, Truck, Headphones } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: "Carlos Rodríguez",
    role: "Motociclista profesional",
    content: "Los mejores accesorios para mi Harley. Calidad premium y entrega inmediata.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Ana Martínez",
    role: "Viajera frecuente",
    content: "El casero que compré me salvó en un accidente. Excelente protección.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Miguel Sánchez",
    role: "Mecánico especializado",
    content: "Repuestos originales y asesoramiento técnico de primera calidad.",
    rating: 4,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 4,
    name: "Laura García",
    role: "Motociclista urbana",
    content: "Encontré todo lo que necesitaba para personalizar mi scooter.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 5,
    name: "David López",
    role: "Aventurero off-road",
    content: "Equipamiento resistente para mis travesías por la montaña.",
    rating: 4,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 6,
    name: "Elena Torres",
    role: "Instructora de manejo",
    content: "Recomiendo Fran Run a todos mis estudiantes. Confianza total.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=150&h=150&fit=crop&crop=face"
  }
]

const galleryImages = [
  "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=450&h=300&fit=crop"
]

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-800">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-r from-black via-blue-900 to-cyan-600">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent"
          >
            Motos Fran Run
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-8 text-gray-200"
          >
            Todo para tu moto y tu aventura
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
              Ver Catálogo
            </button>
            <button className="border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black font-bold py-3 px-8 rounded-lg transition-all duration-300">
              Contactar
            </button>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gradient-to-b from-blue-900 to-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center text-white p-6">
              <Shield className="w-16 h-16 mx-auto mb-4 text-yellow-400" />
              <h3 className="text-xl font-bold mb-2">Calidad Garantizada</h3>
              <p className="text-gray-300">Productos testados y certificados para máxima seguridad</p>
            </div>
            <div className="text-center text-white p-6">
              <Truck className="w-16 h-16 mx-auto mb-4 text-cyan-400" />
              <h3 className="text-xl font-bold mb-2">Envío Rápido</h3>
              <p className="text-gray-300">Entrega en 24/48 horas en toda la península</p>
            </div>
            <div className="text-center text-white p-6">
              <Headphones className="w-16 h-16 mx-auto mb-4 text-blue-400" />
              <h3 className="text-xl font-bold mb-2">Soporte Expertos</h3>
              <p className="text-gray-300">Asesoramiento técnico especializado en motos</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <h2 className="text -4xl font-bold text-center text-white mb -12">
            Lo que dicen nuestros clientes
          </h2>
          <div className="grid grid-cols -1 md:grid-cols -2 lg:grid-cols -3 gap -8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-blue -800/50 to -cyan -700/30 backdrop-blur-sm rounded-xl p -6 border border -cyan -500/30"
              >
                <div className="flex items-center mb -4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w -12 h -12 rounded-full mr -4"
                  />
                  <div>
                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                    <p className="text -cyan -300 text -sm">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb -3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w -4 h -4 ${
                        i < testimonial.rating ? 'text-yellow -400 fill-current' : 'text-gray -400'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray -200">{testimonial.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py -20 bg-gradient-to-b from-black to-gray -900">
        <div className="container mx-auto px -4">
          <h2 className="text -4xl font-bold text-center text-white mb -12">
            Nuestros Productos
          </h2>
          <div className="grid grid-cols -1 sm:grid-cols -2 lg:grid-cols -3 gap -6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="overflow-hidden rounded-lg shadow-lg"
              >
                <img
                  src={image}
                  alt={`Producto ${index + 1}`}
                  className="w-full h -64 object -cover transition-transform duration -300 hover:scale -110"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-black via-blue -900 to -cyan -800 text-white py -12">
        <div className="container mx-auto px -4">
          <div className="grid grid-cols -1 md:grid-cols -4 gap -8">
            <div>
              <h3 className="text -2xl font-bold mb -4 bg-gradient-to-r from-yellow -400 to -cyan -400 bg-clip-text text-transparent">
                Motos Fran Run
              </h3>
              <p className="text-gray -300">
                Tu tienda de confianza para artículos de moto y accesorios de calidad.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb -4">Categorías</h4>
              <ul className="space-y -2 text-gray -300">
                <li>Cascos</li>
                <li>Guantes</li>
                <li>Chaquetas</li>
                <li>Repuestos</li>
                <li>Accesorios</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb -4">Contacto</h4>
              <ul className="space-y -2 text-gray -300">
                <li>📞 +34 912 345 678</li>
                <li>✉️ info@franrun.com</li>
                <li>📍 Calle Moto 123, Madrid</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb -4">Legal</h4>
              <ul className="space-y -2 text-gray -300">
                <li>Términos y condiciones</li>
                <li>Política de privacidad</li>
                <li>Aviso legal</li>
                <li>Política de cookies</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray -700 mt -8 pt -8 text-center text-gray -400">
            <p>&copy; 2024 Motos Fran Run. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

// lib/utils.ts
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}