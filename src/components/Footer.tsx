import { Phone, Mail, MessageCircle, Heart, Home, Image, BookOpen } from 'lucide-react';
import Logo from './Logo';

// Definición de colores basada en la paleta anterior (asumiendo que están definidos en Tailwind/CSS)
// bg-negro-base: #1A1A1A
// text-blanco-contraste: #FFFFFF
// text-gris-neutro: #A8A8A8
// text-rojo-enfasis: #CC0000

function Footer() {
  const phoneNumber = "3144483086";
  const whatsappNumber = "3144483086";
  const emailAddress = "showtomodachi@gmail.com";

  return (
    <footer className="bg-negro-base text-blanco-contraste py-12">
      {/* Nota: La línea diagonal del footer anterior es probablemente un elemento visual del fondo.
        Para eliminarla en el código, simplemente asegura que no hay un div con un fondo de imagen 
        o un borde inclinado dentro de este componente.
      */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Sección Principal de 3 Columnas */}
        <div className="grid md:grid-cols-3 gap-8 mb-8 border-b border-gris-neutro/20 pb-8">
          
          {/* Columna 1: Información de la Marca */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Logo className="w-10 h-10" />
              <span className="text-2xl font-extrabold text-blanco-contraste tracking-wide">Tomodachi Teppanyaki</span>
            </div>
            <p className="text-gris-neutro leading-relaxed text-sm">
              Creando momentos inolvidables para tu familia desde 2024.
              <br />
              **Experiencia, calidad y pasión en cada evento**.
            </p>
          </div>

          {/* Columna 2: Enlaces Rápidos */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-rojo-enfasis">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              <li>
                {/* Usamos <a> para navegación real, con href="#" o a la ruta. */}
                <a
                  href="#inicio"
                  className="flex items-center space-x-2 text-gris-neutro hover:text-blanco-contraste transition-colors"
                >
                  <Home size={18} />
                  <span>Inicio</span>
                </a>
              </li>
              <li>
                <a
                  href="#galeria"
                  className="flex items-center space-x-2 text-gris-neutro hover:text-blanco-contraste transition-colors"
                >
                  <Image size={18} />
                  <span>Galería</span>
                </a>
              </li>
              <li>
                <a
                  href="#contacto"
                  className="flex items-center space-x-2 text-gris-neutro hover:text-blanco-contraste transition-colors"
                >
                  <BookOpen size={18} />
                  <span>Contacto</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Contacto */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-rojo-enfasis">Contáctanos</h3>
            <div className="space-y-3">
              {/* Teléfono */}
              <a
                href={`tel:${phoneNumber}`}
                className="flex items-center space-x-3 text-gris-neutro hover:text-blanco-contraste transition-colors"
              >
                <Phone size={18} className="text-rojo-enfasis" />
                <span>{phoneNumber}</span>
              </a>
              {/* WhatsApp */}
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gris-neutro hover:text-blanco-contraste transition-colors"
              >
                <MessageCircle size={18} className="text-rojo-enfasis" />
                <span>WhatsApp (Reserva rápida)</span>
              </a>
              {/* Email */}
              <a
                href={`mailto:${emailAddress}`}
                className="flex items-center space-x-3 text-gris-neutro hover:text-blanco-contraste transition-colors"
              >
                <Mail size={18} className="text-rojo-enfasis" />
                <span>{emailAddress}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Sección de Copyright */}
        <div className="pt-4 text-center">
          <p className="text-gris-neutro flex items-center justify-center space-x-2 text-sm">
            <span>Hecho con</span>
            <Heart size={16} className="text-rojo-enfasis fill-rojo-enfasis" /> 
            <span>para familias extraordinarias</span>
          </p>
          <p className="text-gris-neutro text-xs mt-2">
            © {new Date().getFullYear()} Tomodachi Teppanyaki. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;