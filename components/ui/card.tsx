'use client';

'use client';

import React, { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Star, Shield, Truck, ArrowRight } from 'lucide-react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

interface ProductCardProps {
  title: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
}

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

const Card = memo(({ children, className = '' }: CardProps) => {
  return (
    <div className={`bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl shadow-2xl ${className}`}>
      {children}
    </div>
  );
});

Card.displayName = 'Card';

const ProductCard = memo(({ title, description, price, image, category, rating }: ProductCardProps) => {
  const stars = useMemo(() => Array.from({ length: 5 }, (_, i) => (
    <Star
      key={i}
      className={`w-4 h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}`}
    />
  )), [rating]);

  return (
    <Card className="group hover:scale-105 transition-all duration-300 cursor-pointer">
      <div className="relative overflow-hidden rounded-t-xl">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-gradient-to-r from-blue-500 to-turquoise-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
            {category}
          </span>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-white text-lg">{title}</h3>
          <div className="flex items-center space-x-1">
            {stars}
          </div>
        </div>
        
        <p className="text-gray-300 text-sm mb-3 line-clamp-2">{description}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
            ${price}
          </span>
          <button className="bg-gradient-to-r from-blue-600 to-turquoise-600 hover:from-blue-700 hover:to-turquoise-700 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-200 hover:shadow-lg">
            Comprar
          </button>
        </div>
      </div>
    </Card>
  );
});

ProductCard.displayName = 'ProductCard';

const TestimonialCard = memo(({ name, role, content, avatar, rating }: TestimonialCardProps) => {
  const stars = useMemo(() => Array.from({ length: 5 }, (_, i) => (
    <Star
      key={i}
      className={`w-4 h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}`}
    />
  )), [rating]);

  return (
    <Card className="p-6 hover:bg-white/15 transition-all duration-300">
      <div className="flex items-center space-x-1 mb-4">
        {stars}
      </div>
      
      <p className="text-gray-200 mb-6 italic">"{content}"</p>
      
      <div className="flex items-center space-x-3">
        <img
          src={avatar}
          alt={name}
          className="w-12 h-12 rounded-full object-cover border-2 border-blue-500"
        />
        <div>
          <h4 className="font-bold text-white">{name}</h4>
          <p className="text-gray-400 text-sm">{role}</p>
        </div>
      </div>
    </Card>
  );
});

TestimonialCard.displayName = 'TestimonialCard';

const HeroSection = memo(() => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-blue-900 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          <span className="bg-gradient-to-r from-yellow-400 via-turquoise-400 to-blue-500 bg-clip-text text-transparent">
            Motos Fran Run
          </span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto"
        >
          Todo lo que necesitas para tu moto y aventura en un solo lugar
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button className="bg-gradient-to-r from-blue-600 to-turquoise-600 hover:from-blue-700 hover:to-turquoise-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 hover:shadow-xl hover:scale-105 flex items-center space-x-2">
            <span>Explorar Productos</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          
          <button className="border border-white/30 hover:border-white/50 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 hover:bg-white/10">
            Ver Ofertas
          </button>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
        >
          {[
            { icon: Shield, label: 'Garantía', desc: '12 meses' },
            { icon: Truck, label: 'Envío', desc: 'Gratis' },
            { icon: Star, label: 'Calidad', desc: 'Premium' },
            { icon: '🛡️', label: 'Seguro', desc: 'Incluido' }
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              className="text-center"
            >
              <div className="bg-white/10 rounded-xl p-4 inline-block mb-2">
                {typeof item.icon === 'string' ? (
                  <span className="text-2xl">{item.icon}</span>
                ) : (
                  <item.icon className="w-8 h-8 text-blue-400 mx-auto" />
                )}
              </div>
              <div className="text-white font-semibold">{item.label}</div>
              <div className="text-gray-400 text-sm">{item.desc}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
});

HeroSection.displayName = 'HeroSection';

const TestimonialsSection = memo(() => {
  const testimonials = useMemo(() => [
    {
      name: "Carlos Rodríguez",
      role: "Motociclista Profesional",
      content: "Los cascos que compré son de excelente calidad. La entrega fue rápida y el servicio al cliente excepcional.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      rating: 5
    },
    {
      name: "Ana Martínez",
      role: "Viajera Aventurera",
      content: "He comprado varios accesorios para mis viajes en moto. Siempre encuentro lo que necesito y a buen precio.",
      avatar: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=100&h=100&fit=crop&crop=face",
      rating: 5
    },
    {
      name: "Miguel Sánchez",
      role: "Mecánico Especializado",
      content: "Como profesional, valoro la calidad de los repuestos. Motos Fran Run nunca me ha defraudado.",
      avatar: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=100&h=100&fit=crop&crop=face",
      rating: 4
    },
    {
      name: "Laura García",
      role: "Entusiasta de Moto",
      content: "La variedad de productos es increíble. Desde ropa hasta accesorios técnicos, todo de primera calidad.",
      avatar: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop&crop=face",
      rating: 5
    },
    {
      name: "David López",
      role: "Corredor de Competición",
      content: "Los componentes de alto rendimiento son exactamente lo que necesito para las competencias.",
      avatar: "https://images.unsplash.com/photo -1559136555 -9303baea8ebd?w=100&h=100&fit=crop&crop=face",
      rating :5
    },
    {
      name :"Elena Torres",
      role :"Instructora de Manejo",
      content :"Recomiendo Motos Fran Run a todos mis estudiantes. Productos seguros y confiables para principiantes.",
      avatar :"https://images.unsplash.com/photo -1542744173 -8e7e53415bb0?w=100&h=100&fit=crop&crop=face",
      rating :4
    }
  ], []);

  return (
    <section className="py -20 bg -gradient -to -br from -gray -900 to -black">
      <div className ="max -w -7xl mx -auto px -4 sm :px -6 lg :px -8">
        <motion.div
          initial ={{ opacity :0 , y :30 }}
          whileInView ={{ opacity :1 , y :0 }}
          transition ={{ duration :0.6 }}
          viewport ={{ once :true }}
          className ="text -center mb -16"
        >
          <h2 className ="text -4xl md :text -5xl font -bold mb -4">
            <span className ="bg -gradient -to -r from -yellow -400 to -turquoise -400 bg -clip -text text -transparent">
              Lo Que Dicen Nuestros Clientes
            </span>
          </h2>
          <p className ="text -xl text -gray -300 max -w -3xl mx -auto">
            Más de 10 ,000 motociclistas confían en nosotros para sus aventuras sobre dos ruedas
          </p>
        </motion.div>

        <div className ="grid grid -cols -1 md :grid -cols -2 lg :grid -cols -3 gap -6">
          {testimonials.map((testimonial , index ) => (
            <motion.div
              key ={testimonial.name}
              initial ={{ opacity :0 , y :30 }}
              whileInView ={{ opacity :1 , y :0 }}
              transition ={{ duration :0.5 , delay :index *0.1 }}
              viewport ={{ once :true }}
            >
              <TestimonialCard {...testimonial} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

TestimonialsSection.displayName = 'TestimonialsSection';

const GallerySection = memo(() => {
  const images = useMemo(() => [
    {
      src :"https://images.unsplash.com/photo -1559136555 -9303baea8ebd?w=450&h=300&fit=crop",
      alt :"Cascos de motociclista premium",
      title :"Cascos Deportivos"
    },
    {
      src :"https://images.unsplash.com/photo -1556740749 -887f6717d7e4?w=450&h=300&fit=crop",
      alt :"Accesorios para motocross",
      title :"Equipo Off -Road"
    },
    {
      src :"https://images.unsplash.com/photo -1507003211169 -0a1dd7228f2d?w=450&h=300&fit=crop",
      alt :"Chaquetas de cuero para moto",
      title :"Protección Premium"
    },
    {
      src :"https://images.unsplash.com/photo -1556761175 -4b46a572b786?w=450&h=300&fit=crop",
      alt :"Repuestos y herramientas",
      title :"Repuestos Originales"
    },
    {
      src :"https://images.unsplash.com/photo -1571019613454 -1cb2f99b2d8b?w=450&h=300&fit=crop",
      alt :"Accesorios de iluminación LED",
      title :"Iluminación LED"
    },
    {
      src :"https://images.unsplash.com/photo -1542744173 -8e7e53415bb0?w=450&h=300&fit=crop",
      alt :"Equipamiento completo motociclista",
      title :"Kits Completos"
    }
  ], []);

  return (
    <section className ="py -20 bg -gradient -to -tr from -blue -900/50 to -turquoise -900/50">
      <div className ="max -w -7xl mx -auto px -4 sm :px -6 lg :px -8">
        <motion.div
          initial ={{ opacity :0 , y :30 }}
          whileInView ={{ opacity :1 , y :0 }}
          transition ={{ duration :0.6 }}
          viewport ={{ once :true }}
          className ="text -center mb -16"
        >
          <h2 className ="text -4xl md :text -5xl font -bold mb -4">
            <span className ="bg -gradient -to -r from -turquoise -400 to -blue -500 bg -clip -text text -transparent">
              Nuestra Galería
            </span>
          </h2>
          <p className ="text -xl text -gray -300 max -w -3xl mx -auto">
            Descubre nuestra amplia gama de productos para motociclistas exigentes
          </p>
        </motion.div>

        <div className ="grid grid -cols -1 sm :grid -cols -2 lg :grid -cols -3 gap -6">
          {images.map((image , index ) => (
            <motion.div
              key ={image.src}
              initial ={{ opacity :0 , scale :0.9 }}
              whileInView ={{ opacity :1 , scale :1 }}
              transition ={{ duration :0.5 , delay :index *0.1 }}
              viewport ={{ once :true }}
              className ="group relative overflow-hidden rounded-xl cursor-pointer"
            >
              <img
                src ={image.src}
                alt ={image.alt}
                className ="w-full h-64 object-cover group-hover:scale-110 transition-transform duration+300"
              />
              <div className ="absolute inset+0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity+0 group-hover:opacity+100 transition-all duration+300">
                <div className ="absolute bottom+4 left+4 right+4">
                  <h3 className ="text-white font-bold text-lg">{image.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

GallerySection.displayName = 'GallerySection';

const Footer = memo(() => {
  return (
    <footer className ="bg-black border-t border-gray+800">
      <div className ="max-w+7xl mx-auto px+4 sm+px+6 lg+px+8 py+12">
        <div className ="grid grid-cols+1 md+grid-cols+2 lg+grid-cols+4 gap+8">
          {/* Logo y descripción */}
          <div className}))