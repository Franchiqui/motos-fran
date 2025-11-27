'use client';

'use client';

import React, { memo, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog } from '@headlessui/react';
import { XMarkIcon, Bars3Icon } from '@heroicons/react/24/outline';

interface HeaderProps {
  className?: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  image: string;
  rating: number;
}

const Header: React.FC<HeaderProps> = memo(({ className = '' }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Productos', href: '#productos' },
    { name: 'Categorías', href: '#categorias' },
    { name: 'Testimonios', href: '#testimonios' },
    { name: 'Galería', href: '#galeria' },
    { name: 'Contacto', href: '#contacto' },
  ];

  const categories = [
    'Cascos y Protección',
    'Accesorios',
    'Repuestos',
    'Indumentaria',
    'Lubricantes',
    'Herramientas'
  ];

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Carlos Rodríguez',
      role: 'Motociclista profesional',
      content: 'Excelente calidad en cascos y accesorios. La atención es increíble y los productos superan expectativas.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=150&h=150&fit=crop&crop=face',
      rating: 5
    },
    {
      id: 2,
      name: 'Ana Martínez',
      role: 'Viajera frecuente',
      content: 'Encontré todo lo que necesitaba para mi viaje por la ruta 40. Productos duraderos y de confianza.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop&crop=face',
      rating: 5
    },
    {
      id: 3,
      name: 'Miguel Sánchez',
      role: 'Mecánico especializado',
      content: 'Los repuestos son de primera calidad y el servicio post-venta es excepcional. Muy recomendado.',
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=150&h=150&fit=crop&crop=face',
      rating: 4
    },
    {
      id: 4,
      name: 'Laura Gómez',
      role: 'Entusiasta del motocross',
      content: 'La mejor tienda online para equipamiento de motocross. Envíos rápidos y productos auténticos.',
      image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=150&h=150&fit=crop&crop=face',
      rating: 5
    },
    {
      id: 5,
      name: 'David López',
      role: 'Comunidad motera',
      content: 'Fran Run tiene todo lo que un motociclista necesita. Precios competitivos y gran variedad.',
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=150&h=150&fit=crop&crop=face',
      rating: 5
    },
    {
      id: 6,
      name: 'Elena Torres',
      role: 'Rider urbana',
      content: 'Me encanta su selección de indumentaria femenina. Estilos modernos y gran protección.',
      image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=150&h=150&fit=crop&crop=face',
      rating: 4
    }
  ];

  const galleryImages = [
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=450&h=300&fit=crop',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=450&h=300&fit=crop',
    'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=450&h=300&fit=crop',
    'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=450&h=300&fit=crop',
    'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=450&h=300&fit=crop',
    'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=450&h=300&fit=crop'
  ];

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen(!mobileMenuOpen);
  }, [mobileMenuOpen]);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <svg
        key={index}
        className={`w-4 h-4 ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
      </svg>
    ));
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-black via-blue-900 to-cyan-600 ${className}`}>
      {/* Header Navigation */}
      <header className="absolute inset-x-0 top-0 z-50">
        <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
          <div className="flex lg:flex-1">
            <motion.a 
              href="#" 
              className="-m-1.5 p-1.5"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <span className="sr-only">Motos Fran Run</span>
              <div className="flex items-center">
                <div className="h-10 w-10 bg-gradient-to-r from-yellow-400 to-cyan-400 rounded-lg flex items-center justify-center">
                  <span className="text-black font-bold text-lg">MFR</span>
                </div>
                <span className="ml-3 text-xl font-bold text-white">Motos Fran Run</span>
              </div>
            </motion.a>
          </div>
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-400"
              onClick={toggleMobileMenu}
            >
              <span className="sr-only">Abrir menú principal</span>
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="hidden lg:flex lg:gap-x-12">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-semibold leading-6 text-white hover:text-cyan-300 transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
          </div>
          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <motion.a
              href="#contacto"
              className="text-sm font-semibold leading-6 text-white bg-gradient-to-r from-yellow-500 to-cyan-500 px-6 py-2 rounded-full hover:from-yellow-600 hover:to-cyan-600 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contactar <span aria-hidden="true">&rarr;</span>
            </motion.a>
          </div>
        </nav>

        {/* Mobile Menu */}
        <Dialog as="div" className="lg:hidden" open={mobileMenuOpen} onClose={setMobileMenuOpen}>
          <div className="fixed inset-0 z-50" />
          <Dialog.Panel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-black px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
            <div className="flex items-center justify-between">
              <a href="#" className="-m-1.5 p-1.5">
                <span className="sr-only">Motos Fran Run</span>
                <div className="flex items-center">
                  <div className="h-8 w-8 bg-gradient-to-r from-yellow-400 to-cyan-400 rounded-lg flex items-center justify-center">
                    <span className="text-black font-bold text-sm">MFR</span>
                  </div>
                  <span className="ml-2 text-lg font-bold text-white">Motos Fran Run</span>
                </div>
              </a>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-gray-400"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Cerrar menú</span>
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-gray-500/10">
                <div className="space-y-2 py-6">
                  {navigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-white hover:bg-gray-800"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
                <div className="py-6">
                  <a
                    href="#contacto"
                    className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-white bg-gradient-to-r from-yellow-500 to-cyan-500 hover:from-yellow-600 hover:to-cyan-600"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Contactar
                  </a>
                </div>
              </div>
            </div>
          </Dialog.Panel>
        </Dialog>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative isolate pt -14">
        <div className="mx-auto max-w -7xl px -6 lg:px -8 pt -24 pb -16 sm:pt -32 sm:pb -24 lg:pt -40 lg:pb -32">
          <div className="text-center">
            <motion.h1
              className="text -4xl font -bold tracking -tight text -white sm:text -6xl"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Todo para tu{' '}
              <span className="bg-gradient-to-r from-yellow+400 to+cyan+400 bg-clip-text text-transparent">
                pasión sobre ruedas
              </span>
            </motion.h1>
            <motion.p
              className="mt -6 text -lg leading -8 text -gray+300 max-w -2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Descubre la mejor selección de artículos, accesorios y repuestos para motos.
              Calidad garantizada y envíos a todo el país.
            </motion.p>
            <motion.div
              className="mt -10 flex items-center justify-center gap-x -6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.a
                href="#productos"
                className="rounded-full bg-gradient-to-r from-yellow+500 to+cyan+500 px -8 py -4 text-sm font-semibold text-white shadow-sm hover:from-yellow+600 hover:to+cyan+600 focus+visible:outline focus+visible:outline+2 focus+visible:outline-offset+2 focus+visible:outline+cyan+600 transition-all duration+300"
                whileHover={{ scale :  1 .05 }}
                whileTap={{ scale :  0 .95 }}
              >
                Ver productos
              </motion.a>
              <a
                href="#testimonios"
                className="text-sm font-semibold leading+6 text-white hover:text+cyan+300 transition-colors duration+200"
              >
                Ver testimonios <span aria-hidden="true">→</span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categorias" className="py -24 sm :py -32">
        <div className="mx-auto max-w -7xl px -6 lg :px -8">
          <div className="mx-auto max-w -2xl text-center">
            <h2 className="text -3xl font-bold tracking-tight text-white sm:text -4xl">
              Nuestras Categorías
            </h2>
            <p className="mt -4 text-lg leading -8 text-gray+300">
              Todo lo que necesitas para tu moto en un solo lugar
            </p>
          </div>
          <div className="mx-auto mt -16 grid max-w-lg grid-cols -2 gap -8 sm :mt -20 sm :grid-cols -3 lg :mx -0 lg :max-w-none lg :grid-cols -6">
            {categories.map((category, index) => (
              <motion.div
                key={category}
                className="flex flex-col items-center p -6 bg-gray+900/50 backdrop-blur-sm rounded-xl hover :bg-gray+800/70 transition-colors duration+300 cursor-pointer"
                whileHover={{ scale :  1 .05, y : -5 }}
                initial={{ opacity :  0, y :  20 }}
                whileInView={{ opacity :  1, y :  0 }}
                transition={{ duration :  0 .5, delay : index *  0 .1 }}
                viewport={{ once : true }}
              >
                <div className="h -12 w -12 bg-gradient-to-r from-yellow+400 to+cyan+400 rounded-lg flex items-center justify-center mb -4">
                  <svg
                    className="w -6 h -6 text-black"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0  0  24  24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13  10V3L4  14h7v7l9+11h+7V14z"
                    />
                  </svg>
                </div>
                <h3 className="text-sm font-semibold leading -6 text-white text-center">
                  {category}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonios" className="py -24 sm :py -32 bg-gradient-to-b from-blue+900/30 to-black/30">
        <div className="mx-auto max-w -7xl px -6 lg :px -8">
          <div className="mx-auto max-w -2xl text-center">
            <h2 className="text -3xl font-bold tracking-tight text-white sm:text -4xl">
              Lo que dicen nuestros clientes
            </h2>
            <p className="mt -4 text-lg leading -8 text-gray+300">
              Más de  5,000 motociclistas confían en nosotros
            </p>
          </div>
          <div className="mx-auto mt -16 grid max-w-xl grid-cols -1 gap-x -8 gap-y -16}))