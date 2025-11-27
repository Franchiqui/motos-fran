'use client';

import React, { memo } from 'react';
import Link from 'next/link';

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = memo(({ className = '' }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`bg-gradient-to-br from-gray-900 via-blue-900 to-black text-white ${className}`}>
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center mb-6">
              <div className="bg-gradient-to-r from-yellow-400 via-cyan-400 to-blue-500 p-2 rounded-lg mr-3">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent">
                Motos Fran Run
              </span>
            </Link>
            <p className="text-gray-300 mb-6 max-w-md">
              Tu destino premium para accesorios y equipamiento de motocicleta. 
              Calidad, estilo y rendimiento en cada producto.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors" aria-label="Facebook">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors" aria-label="Instagram">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.611-3.197-1.558-.749-.946-.949-2.157-.549-3.317s1.297-2.057 2.447-2.406c1.15-.349 2.397-.199 3.396.449s1.648 1.697 1.648 2.896c0 1.997-1.621 3.618-3.618 3.936h-.127zm9.045-5.225c-.199-.1-.498-.1-.697 0-.1.1-.249.199-.349.299-.1.1-.1.299-.1.498 0 .199.1.398.199.498.349.349.548.797.548 1.296 0 .498-.199.997-.548 1.296-.1.1-.199.249-.199.448s.1.398.199.498c.498.498.797 1.146.797 1.894s-.299 1.396-.797 1.894c-.498.498-1.146.797-1.894.797s-1.396-.299-1.894-.797c-.498-.498-.797-1.146-.797-1.894v-.398c0-.199-.1-.398-.299-.498s-.398-.1-.597 0c-.199.1-.299.299-.299.498v.398c0 .997.398 1.944 1.096 2.642s1.645 1.096 2.642 1.096c1.046 0 1.994-.449 2.642-1.096s1.096-1.645 1.096-2.642c0-.997-.398-1.944-1.096-2.642z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors" aria-label="Twitter">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1a4..92a4..926a4..924a4..922a4..92a4..918a4..916a4..914a4..912a4..91a4..908a4..906a4..904a4..902a4..9a4..898a4..896a4..894a4..892a4..89a4..888a4..886a4..884a4..882a4..88a4..878a4..876a4..874a4..872a4..87a4..868a4..866a4..864a4..862a4..86a4..858a4..856a4..854a4..852a4..85a4..848a4..846a4..844a4..842a4..84a4..838a4..836a4..834a4..832a4..83a4..828a4..826a4..824a4..822a4..82a4..818a4..816a4..814a4..812a4..81a4..808a4..806a4..804a4..802z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent">
              Enlaces Rápidos
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/productos" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  Productos
                </Link>
              </li>
              <li>
                <Link href="/cascos" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  Cascos
                </Link>
              </li>
              <li>
                <Link href="/chaquetas" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  Chaquetas
                </Link>
              </li>
              <li>
                <Link href="/accesorios" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  Accesorios
                </Link>
              </li>
              <li>
                <Link href="/ofertas" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  Ofertas Especiales
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent">
              Contacto
            </h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center">
                <svg className="w -5 h -5 mr -3 text -yellow -400" fill = "none" stroke = "currentColor" viewBox = "0  0  24  24" >
                  <path strokeLinecap = "round" strokeLinejoin = "round" strokeWidth = {2} d = "M17 .657 l -16  16 M16  16 l -16  16 M16  16 l -16  16 M16  16 l -16  16 M16  16 l -16  16 M16  16 l -16  16 M16  16 l -16  16 M16  16 l -16  16 M16  16 l -16  16 M16  16 l -16  16 M16  16 l -16  16 M16  16 l -16  16 M16  16 l -16  16 M16  16 l -16  16 M16  16 l -16  16 M16  16 l -16  16 M16  16 l -16  16 M16  16 l -16  16 M17 .657 l -16  16 M17 .657 l -16  16 M17 .657 l -16  16 M17 .657 l -16  16 M17 .657 l -16  16 M17 .657 l -16  16 M17 .657 l -16  16 M17 .657 l -16  16 M17 .657 l -16  16 M17 .657 l -16  16 M17 .657 l -16  16 M17 .657 l -16  16 M17 .657 l -16  16 M17 .657 l -16  16 M17 .657 l -16  16 M17 .657 l -16  16 M17 .657 l -16  16 M17 .657 l -16  16 M17 .657 l -14 .343 a2  2  0  0  1  2 -2 h14 a2  2  0  0  1  2  2 v10 a2  2  0  0  1 -2  2 H5 a2  2  0  0  1 -2 -2 v -10 a2  2  0  0  1  2 -2 h14 a2  2  0  0  1  2  2 v10 a2  2  0  0  1 -2  2 H5 a2  2  0  0  1 -2 -2 v -10 a2  2  0  0  1  2 -2 h14 a2  2  0  0  1  2  2 v10 a2  2  0^C}))