import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Logo from "./Logo";

const images = [
  "teppan1.jpg",
  "teppan2.jpg",
  "teppan1.jpg",
  "teppan2.jpg",
  "teppan1.jpg",
];

function Header() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000); // cambia cada 4 segundos
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="relative bg-negro-base shadow-lg fixed w-full top-0 z-50 border-b border-gris-neutro/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <div className="flex items-center space-x-3">
            <Logo className="w-20 h-20" />
            <span className="text-4xl font-bold text-blanco-contraste hidden sm:block font-japon">
              Tomodachi Teppanyaki
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("inicio")}
              className="text-blanco-contraste hover:text-red-acento transition-colors font-medium"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection("galeria")}
              className="text-blanco-contraste hover:text-red-acento transition-colors font-medium"
            >
              Galería
            </button>
            <button
              onClick={() => scrollToSection("contacto")}
              className="text-blanco-contraste hover:text-red-acento transition-colors font-medium"
            >
              Contacto
            </button>
          </nav>
        </div>
      </div>

      {/* Abanico o carrusel de fotos */}
      <div className="relative w-full overflow-hidden h-56 sm:h-72 md:h-96">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <img
            src={images[current]}
            alt={`Imagen ${current + 1}`}
            className="w-full h-full object-cover opacity-90"
          />
        </motion.div>

        {/* Indicadores inferiores */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-3 h-3 rounded-full ${
                current === i ? "bg-red-acento" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </header>
  );
}

export default Header;
