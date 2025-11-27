'use client';

'use client';

import React, { memo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, Bars3Icon } from '@heroicons/react/24/outline';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  categories: string[];
}

const Sidebar = memo(({ isOpen, onClose, categories }: SidebarProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCategoryClick = (category: string) => {
    console.log(`Selected category: ${category}`);
    onClose();
  };

  if (!mounted) return null;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 z-40"
              onClick={onClose}
            />
            
            {/* Sidebar */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 left-0 h-full w-80 bg-gradient-to-b from-gray-900 via-blue-900 to-cyan-800 shadow-2xl z-50 overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-cyan-500/30">
                <h2 className="text-xl font-bold text-white">Motos Fran Run</h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-cyan-600/20 rounded-lg transition-colors duration-200"
                  aria-label="Cerrar menú"
                >
                  <XMarkIcon className="w-6 h-6 text-cyan-300" />
                </button>
              </div>

              {/* Navigation */}
              <nav className="p-6" aria-label="Navegación principal">
                <ul className="space-y-4">
                  <li>
                    <button
                      onClick={() => handleCategoryClick('inicio')}
                      className="w-full text-left px-4 py-3 text-white hover:bg-gradient-to-r hover:from-yellow-500/20 hover:to-cyan-500/20 rounded-lg transition-all duration-200 font-semibold border-l-4 border-yellow-400"
                    >
                      Inicio
                    </button>
                  </li>
                  
                  {/* Categories */}
                  {categories.map((category, index) => (
                    <li key={category}>
                      <button
                        onClick={() => handleCategoryClick(category)}
                        className="w-full text-left px-4 py-3 text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-600/20 hover:to-cyan-600/20 rounded-lg transition-all duration-200 border-l-4 border-transparent hover:border-cyan-400"
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Featured Products */}
              <div className="p-6 border-t border-cyan-500/30">
                <h3 className="text-lg font-semibold text-white mb-4">Productos Destacados</h3>
                <div className="space-y-3">
                  {[
                    'Cascos Deportivos',
                    'Guantes Térmicos', 
                    'Chaquetas de Cuero',
                    'Sistemas de Navegación'
                  ].map((product) => (
                    <div
                      key={product}
                      className="flex items-center space-x-3 p-3 bg-gray-800/50 rounded-lg hover:bg-gray-700/50 transition-colors cursor-pointer"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-cyan-400 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-gray-900">MF</span>
                      </div>
                      <span className="text-sm text-gray-200">{product}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Info */}
              <div className="p-6 border-t border-cyan-500/30">
                <h3 className="text-lg font-semibold text-white mb-4">Contacto</h3>
                <div className="space-y-2 text-sm text-gray-300">
                  <p>📞 +34 912 345 678</p>
                  <p>✉️ info@motosfranrun.com</p>
                  <p>📍 Calle Moto 123, Madrid</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="p-6 border-t border-cyan-500/30">
                <div className="flex space-x-4">
                  {['Facebook', 'Instagram', 'Twitter', 'YouTube'].map((social) => (
                    <button
                      key={social}
                      className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-200"
                      aria-label={`Síguenos en ${social}`}
                    >
                      <span className="text-xs font-bold text-white">{social[0]}</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
});

Sidebar.displayName = 'Sidebar';

export default Sidebar;