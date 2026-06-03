import type { MouseEvent } from 'react';
import { Phone, Mail, MessageCircle, Heart, Home, Image, BookOpen } from 'lucide-react';
import Logo from './Logo';

function Footer() {
  const phoneNumber = '3144483086';
  const whatsappNumber = '573144483086';
  const emailAddress = 'showtomodachi@gmail.com';

  const scrollTo = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-negro-base text-blanco-contraste">
      <div className="h-1 bg-gradient-to-r from-transparent via-red-acento to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <Logo className="w-12 h-12" />
              <div>
                <span className="block font-display text-xl font-semibold leading-none">
                  Tomodachi
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-dorado-claro/80">
                  Teppanyaki
                </span>
              </div>
            </div>
            <p className="text-gris-neutro leading-relaxed text-sm max-w-xs">
              Creando momentos inolvidables para tu familia. Experiencia, calidad y pasión en cada
              evento.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-dorado-suave mb-5">
              Navegación
            </h3>
            <ul className="space-y-3">
              {[
                { id: 'inicio', icon: Home, label: 'Inicio' },
                { id: 'galeria', icon: Image, label: 'Galería' },
                { id: 'contacto', icon: BookOpen, label: 'Contacto' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={scrollTo(link.id)}
                    className="flex items-center gap-2 text-gris-neutro hover:text-blanco-contraste transition-colors text-sm"
                  >
                    <link.icon size={16} className="text-red-acento" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-dorado-suave mb-5">
              Contacto
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={`tel:${phoneNumber}`}
                className="flex items-center gap-3 text-gris-neutro hover:text-blanco-contraste transition-colors"
              >
                <Phone size={16} className="text-red-acento shrink-0" />
                {phoneNumber}
              </a>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gris-neutro hover:text-blanco-contraste transition-colors"
              >
                <MessageCircle size={16} className="text-red-acento shrink-0" />
                WhatsApp — reserva rápida
              </a>
              <a
                href={`mailto:${emailAddress}`}
                className="flex items-center gap-3 text-gris-neutro hover:text-blanco-contraste transition-colors break-all"
              >
                <Mail size={16} className="text-red-acento shrink-0" />
                {emailAddress}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-gris-neutro flex items-center justify-center gap-2 text-sm mb-2">
            Hecho con <Heart size={14} className="text-red-acento fill-red-acento" /> para familias
            extraordinarias
          </p>
          <p className="text-gris-neutro/70 text-xs">
            © {new Date().getFullYear()} Tomodachi Teppanyaki. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
