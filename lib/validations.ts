import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  phone: z.string().min(10, 'Teléfono inválido'),
  message: z.string().min(10, 'El mensaje debe tener al menos 10 caracteres')
});

export const newsletterSchema = z.object({
  email: z.string().email('Email inválido')
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
export type NewsletterData = z.infer<typeof newsletterSchema>;

// app/page.tsx
'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactFormSchema, newsletterSchema, type ContactFormData, type NewsletterData } from '@/lib/validations';

const testimonials = [
  {
    id: 1,
    name: "Carlos Rodríguez",
    role: "Motociclista profesional",
    content: "Excelente calidad en cascos y accesorios. La atención es increíble y los productos son de primera.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Ana Martínez",
    role: "Viajera frecuente",
    content: "Compré todo mi equipo de viaje aquí. Los precios son justos y la variedad es impresionante.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Miguel Sánchez",
    role: "Mecánico especializado",
    content: "Como profesional, confío en Motos Fran Run para repuestos y herramientas de calidad.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 4,
    name: "Laura González",
    role: "Motociclista urbana",
    content: "Encontré exactamente lo que necesitaba para mi moto diaria. Envío rápido y seguro.",
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 5,
    name: "David López",
    role: "Aventurero off-road",
    content: "Los equipos de protección son excepcionales. Me salvaron en más de una caída.",
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 6,
    name: "Sofía Ramírez",
    role: "Custom bike builder",
    content: "La mejor tienda para personalización. Piezas únicas y asesoramiento experto.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=150&h=150&fit=crop&crop=face"
  }
];

const galleryImages = [
  "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=450&h=300&fit=crop"
];

export default function Home() {
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const {
    register: registerContact,
    handleSubmit: handleContactSubmit,
    formState: { errors: contactErrors }
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema)
  });

  const {
    register: registerNewsletter,
    handleSubmit: handleNewsletterSubmit,
    formState: { errors: newsletterErrors }
  } = useForm<NewsletterData>({
    resolver: zodResolver(newsletterSchema)
  });

  const onContactSubmit = (data: ContactFormData) => {
    console.log(data);
    setContactSubmitted(true);
  };

  const onNewsletterSubmit = (data: NewsletterData) => {
    console.log(data);
    setNewsletterSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-800">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-r from-black via-blue-900 to-cyan-600">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent"
          >
            Motos Fran Run
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-8 text-gray-200"
          >
            Tu destino premium para accesorios y equipamiento motero
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
              Ver Productos
            </button>
            <button className="border-2 border-cyan-400 hover:bg-cyan-400 hover:text-black text-cyan-400 font-bold py-3 px-8 rounded-lg transition-all duration-300">
              Conoce Más
            </button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-b from-gray-800 to-gray-900">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center text-white mb-12"
          >
            Lo Que Dicen Nuestros Clientes
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h3 className="text-white font-semibold">{testimonial.name}</h3>
                    <p className="text-cyan-300 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 italic">"{testimonial.content}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center text-white mb-12"
          >
            Nuestra Galería
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="overflow-hidden rounded-lg shadow-lg"
              >
                <img
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-64 object-cover transition-transform duration-300 hover:scale-110"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 via-cyan-800 to-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-white"
            >
              <h2 className="text-4xl font-bold mb-6">Contáctanos</h2>
              <p className="text-gray-300 mb -6 text-lg">
                ¿Tienes preguntas sobre nuestros productos? Estamos aquí para ayudarte. 
                Contáctanos y te responderemos a la brevedad.
              </p>
              <div className="space-y -4">
                <div className="flex items-center">
                  <div className="w+8 h+8 bg+cyan+500 rounded+full flex items+center justify+center mr+4">
                    <span className="text+black font+bold">📞</span>
                  </div>
                  <span className="text+gray+300">+1 (555) 123+4567</span>
                </div>
                <div className="flex items+center">
                  <div className="w+8 h+8 bg+yellow+500 rounded+full flex items+center justify+center mr+4">
                    <span className="text+black font+bold">✉️</span>
                  </div>
                  <span className="text+gray+300">info@motosfranrun.com</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity :0, x :50 }}
              whileInView={{ opacity :1, x :0 }}
              transition={{ duration :0 .6 }}
              className="bg+gray+800/50 backdrop+blur+sm rounded+xl p+8 border border+cyan+500/20"
            >
              {contactSubmitted ? (
                <div className="text+center py+8">
                  <div className="w+16 h+16 bg+green+500 rounded+full flex items+center justify+center mx+auto mb+4">
                    <span className="text+white text+2xl">✓</span>
                  </div>
                  <h3 className="text+2xl font+bold text+white mb+2">¡Mensaje Enviado!</h3>
                  <p className="text+gray+300">Te contactaremos pronto.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit(onContactSubmit)} className="space-y -6">
                  <div>
                    <label htmlFor="name" className="block text+white mb+2">Nombre</label>
                    <input
                      {...registerContact('name')}
                      type="text"
                      id="name"
                      className="w-full px -4 py -3 bg -gray -700 border border -gray -600 rounded -lg text -white placeholder -gray -400 focus :outline -none focus :border -cyan -400 transition -colors"
                      placeholder="Tu nombre completo"
                    />
                    {contactErrors.name && (
                      <p className="text -red -400 mt -1 text -sm">{contactErrors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text -white mb -2">Email</label>
                    <input
                      {...registerContact('email')}
                      type="email"
                      id="email"
                      className="w -full px -4 py -3 bg -gray -700 border border -gray -600 rounded -lg text -white placeholder -gray -400 focus :outline -none focus :border -cyan -400 transition -colors"
                      placeholder="tu@email.com"
                    />
                    {contactErrors.email && (
                      <p className="text -red -400 mt -1 text -sm">{contactErrors.email.message}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text -white mb -2">Teléfono</label>
                    <input
                      {...registerContact('phone')}
                      type="tel"
                      id="phone"
                      className="w -full px -4 py -3 bg -gray -700 border border -gray -600 rounded -lg text -white placeholder -gray -400 focus :outline -none focus :border -cyan -400 transition -colors"
                      placeholder="+1 (555) 123 -4567"
                    />
                    {contactErrors.phone && (
                      <p className="text -red -400 mt -1 text -sm">{contactErrors.phone.message}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="message" className="block text -white mb -2">Mensaje</label>
                    <textarea
                      {...registerContact('message')}
                      id="message"
                      rows={4}
                      className="w-full px -4 py -3 bg-gray -700 border border-gray -600 rounded-lg text-white placeholder-gray -400 focus :outline-none focus :border -cyan -400 transition-colors resize-none"
                      placeholder="¿En qué podemos ayudarte?"
                    ></textarea>
                    {contactErrors.message && (
                      <p className="text-red -400 mt -1 text-sm">{contactErrors.message.message}</p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-yellow -500 to-yellow -600 hover :from-yellow -600 hover :to-yellow -700 text-black font-bold py -3 px -8 rounded-lg transition-all duration -300 transform hover :scale -105"
                  >
                    Enviar Mensaje
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py -12">
        <div className="container mx-auto px -4">
          <div className="grid grid-cols -1 md :grid-cols -4 gap -8">
            <div className="col-span -1 md :col-span -2">
              <h3 className="text -2xl font-bold mb -4 bg-gradient-to-r from-yellow -400 to-cyan -400 bg-clip-text text-transparent">
                Motos Fran Run
              </h3>
              <p className="text-gray -400 mb -6">
                Tu tienda de confianza para accesorios y equipamiento motero de alta calidad. 
                Comprometidos con la seguridad y pasión por las motos.
              </p>
              {!newsletterSubmitted ? (
                <form onSubmit={handleNewsletterSubmit(onNewsletterSubmit)} className="flex flex-col sm :flex-row gap -2">
                  <input
                    {...registerNewsletter('email')}
                    type="email"
                    placeholder="}}))