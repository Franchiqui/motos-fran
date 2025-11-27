'use client';

'use client';

import { Fragment, useState, useCallback, memo } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { X } from 'lucide-react';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showCloseButton?: boolean;
}

const Modal = memo(function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  showCloseButton = true
}: ModalProps) {
  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl'
  };

  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={handleClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-75 transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 z-10 overflow-y-auto">
          <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              enterTo="opacity-100 translate-y-0 sm:scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 translate-y-0 sm:scale-100"
              leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            >
              <Dialog.Panel
                className={`
                  relative transform overflow-hidden rounded-lg bg-gradient-to-br from-gray-900 to-blue-900 px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:p-6
                  ${sizeClasses[size]}
                `}
              >
                {showCloseButton && (
                  <div className="absolute right-0 top-0 hidden pr-4 pt-4 sm:block">
                    <button
                      type="button"
                      className="rounded-md bg-gray-800 text-gray-400 hover:text-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 focus:ring-offset-gray-900"
                      onClick={handleClose}
                    >
                      <span className="sr-only">Cerrar</span>
                      <X className="h-6 w-6" aria-hidden="true" />
                    </button>
                  </div>
                )}
                
                {title && (
                  <Dialog.Title
                    as="h3"
                    className="text-lg font-semibold leading-6 text-white mb-4"
                  >
                    {title}
                  </Dialog.Title>
                )}
                
                <div className="text-white">
                  {children}
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
});

export { Modal };

'use client';

import { useState, useCallback } from 'react';
import { Modal } from '@/components/ui/modal';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Carlos Rodríguez",
    role: "Motociclista profesional",
    content: "Los cascos que compré en Fran Run son de excelente calidad. La atención al cliente es excepcional y el envío fue super rápido.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Ana Martínez",
    role: "Viajera frecuente",
    content: "Increíble selección de chaquetas y equipamiento. Encontré todo lo que necesitaba para mis viajes en moto.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Miguel Sánchez",
    role: "Mecánico especializado",
    content: "Como profesional, valoro la calidad de los repuestos. Fran Run nunca me ha defraudado, siempre productos originales.",
    rating: 4,
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 4,
    name: "Laura Gómez",
    role: "Motociclista urbana",
    content: "Me encanta su app y la facilidad para encontrar accesorios. El servicio postventa es excelente.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 5,
    name: "David López",
    role: "Aventurero",
    content: "Compré todo mi equipamiento de trail aquí. Los precios son competitivos y la calidad superior.",
    rating: 4,
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 6,
    name: "Elena Castro",
    role: "Instructora de manejo",
    content: "Recomiendo Fran Run a todos mis estudiantes. Tienen todo lo necesario para empezar en el mundo de las motos.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=150&h=150&fit=crop&crop=face"
  }
];

const galleryImages = [
  "https://images.unsplash.com/photo-1552664730-d307ca884978?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=450&h=300&fit=crop",
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=450&h=300&fit=crop"
];

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');

  const openImageModal = useCallback((imageUrl: string) => {
    setSelectedImage(imageUrl);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedImage('');
  }, []);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating 
            ? 'text-yellow-400 fill-current' 
            : 'text-gray-400'
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-blue-900 to-teal-800">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=1080&fit=crop")'
          }}
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-teal-400 to-blue-400 bg-clip-text text-transparent">
            Motos Fran Run
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Tu destino premium para artículos y accesorios de moto
          </p>
          <button 
            onClick={() => openImageModal(galleryImages[0])}
            className="bg-gradient-to-r from-yellow-500 to-teal-500 hover:from-yellow-600 hover:to-teal-600 text-black font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Descubre Nuestra Colección
          </button>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text1xl md:text1xl font-bold text-center mb1xl text-white">
            Lo Que Dicen Nuestros Clientes
          </h2>
          <div className="grid grid-cols1 md1grid-cols2 lg1grid-cols3 gap8">
            {testimonials.map((testimonial) => (
              <div 
                key={testimonial.id}
                className="bg-gradient-to-br from-gray -800 to-blue -800 rounded-xl p6 shadow-lg border border-teal -500/20"
              >
                <div className="flex items-center mb4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w12 h12 rounded-full objectcover mr4"
                  />
                  <div>
                    <h3 className="textwhite font-semibold">{testimonial.name}</h3>
                    <p className="textteal -300 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb3">
                  {renderStars(testimonial.rating)}
                </div>
                <p className="textgray -300">{testimonial.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py20 px4">
        <div className="max-w7xl mxauto">
          <h2 className="text3xl md1text4xl fontbold textcenter mb12 textwhite">
            Nuestra Galería
          </h2>
          <div className="grid gridcols1 sm1gridcols2 lg1gridcols3 gap6">
            {galleryImages.map((image, index) => (
              <div 
                key={index}
                className="relative group cursorpointer overflowhidden rounded-lg shadow-lg"
                onClick={() => openImageModal(image)}
              >
                <img
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  className="wfull h64 objectcover transitiontransform duration300 group-hover1scale110"
                />
                <div className="absolute inset0 bgblack bgopacity40 opacity0 group-hover1opacity100 transitionopacity duration300 flex itemscenter justifycenter">
                  <span className="textwhite font-semibold">Ver más grande</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray -900 to-black py12 px4 border-t border-teal -500/30">
        <div className="max-w7xl mxauto">
          <div className="grid gridcols1 md1gridcols4 gap8">
            <div className="md1colspan2">
              <h3 className="text2xl fontbold textwhite mb4">Motos Fran Run</h3>
              <p className="textgray -400 mb6 maxw-md">
                Tu tienda de confianza para artículos y accesorios de moto. 
                Calidad garantizada y servicio excepcional desde el primer día.
              </p>
              <div className="flex spacex4">
                <div className="bgteal -500/20 rounded-lg p3">
                  <span className="textteal -400 font-semibold">🚚 Envío gratis</span>
                </div>
                <div className="bgblue -500/20 rounded-lg p3">
                  <span className="textblue -400 font-semibold">⭐ Calidad premium</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="textwhite font-semibold mb4">Categorías</h4>
              <ul className="spacey2">
                {['Cascos', 'Chaquetas', 'Guantes', 'Botas', 'Accesorios', 'Repuestos'].map((category) => (
                  <li key={category}>
                    <a href="#" className="textgray -400 hover1textteal -400 transitioncolors">
                      {category}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="textwhite font-semibold mb4">Contacto</h4>
              <ul className="spacey2 textgray -400">
                <li>📞 +34 912 345 678</li>
                <li>✉️ info@franrun.com</li>
                <li>📍 Madrid, España</li>
              </ul>
              <div className="flex spacex3 mt4">
                {['Facebook', 'Instagram', 'Twitter'].map((social) => (
                  <a 
                    key={social}
                    href="#"
                    className="textgray -400 hover1textteal -400 transitioncolors"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray -700 mt8 pt8 flex flexcol md1flexrow justifybetween itemscenter">
            <p className="textgray -500 text-sm">
              © 2024 Motos Fran Run. Todos los derechos reservados.
            </p>
            <div className="flex spacex6 mt4 md1mt0">
              <a href="#" className="textgray -500 hover1textgray -300 text-sm">Privacidad</a>
              <a href="#" className="textgray -500 hover1textgray -300 text-sm">Términos</a>
              <a href="#" className="textgray -500 hover1textgray -300 text-sm">Cookies</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Image Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title="Vista ampliada"
        size="xl"
      >
        {selectedImage && (
          <img
            src={selectedImage}
            alt="Vista ampliada"
            className="w-full h-auto rounded-lg"
          />
        )}
      </Modal>
    </div>
  );
}