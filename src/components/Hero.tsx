import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, ChefHat, Sparkles } from 'lucide-react';

const slides = ['/teppan1.jpg', '/teppan2.jpg'];

function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollToContact = () => {
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <img
            src={slides[current]}
            alt="Show teppanyaki en vivo"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-negro-base/75 via-negro-base/55 to-negro-base/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-negro-base/40 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-dorado-suave/20 border border-dorado-suave/40 text-dorado-claro text-sm font-medium mb-6">
              <Sparkles size={16} />
              Show gastronómico a domicilio
            </span>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold text-blanco-contraste leading-[1.1] mb-6">
              Experiencias
              <span className="block text-dorado-suave">inolvidables</span>
            </h1>

            <p className="text-lg sm:text-xl text-blanco-contraste/85 leading-relaxed max-w-xl mb-10">
              Llevamos el arte del teppanyaki a tu hogar. Un chef en vivo, fuego, sabor y
              entretenimiento para convertir tu reunión familiar en un evento extraordinario.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button type="button" onClick={scrollToContact} className="btn-primary">
                Reserva tu evento
              </button>
              <button
                type="button"
                onClick={() => document.getElementById('galeria')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline !border-white/30 !text-blanco-contraste hover:!border-dorado-suave hover:!text-dorado-claro !bg-white/5"
              >
                Ver galería
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl"
          >
            {[
              { icon: ChefHat, label: 'Chef profesional', desc: 'Técnica y show en vivo' },
              { icon: Users, label: 'Eventos familiares', desc: 'Grupos de todos los tamaños' },
              { icon: Calendar, label: 'Reserva sencilla', desc: 'WhatsApp o teléfono' },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm"
              >
                <div className="w-11 h-11 rounded-full bg-red-acento/20 flex items-center justify-center shrink-0">
                  <item.icon className="text-dorado-suave" size={22} />
                </div>
                <div>
                  <p className="font-semibold text-blanco-contraste text-sm">{item.label}</p>
                  <p className="text-xs text-blanco-contraste/60">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`Ir a imagen ${i + 1}`}
              className={`h-1 rounded-full transition-all duration-300 ${
                current === i ? 'w-8 bg-dorado-suave' : 'w-3 bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
