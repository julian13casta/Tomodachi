import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const navItems = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'galeria', label: 'Galería' },
  { id: 'contacto', label: 'Contacto' },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-negro-base/95 backdrop-blur-md shadow-nav py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <button
            type="button"
            onClick={() => scrollToSection('inicio')}
            className="flex items-center gap-3 group"
          >
            <Logo className="w-12 h-12 sm:w-14 sm:h-14 transition-transform group-hover:scale-105" />
            <div className="hidden sm:block text-left">
              <span className="block font-display text-xl font-semibold text-blanco-contraste leading-none tracking-wide">
                Tomodachi
              </span>
              <span className="block text-[10px] uppercase tracking-[0.25em] text-dorado-claro/90 mt-0.5">
                Teppanyaki
              </span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="px-4 py-2 text-sm font-medium text-blanco-contraste/85 hover:text-blanco-contraste rounded-full hover:bg-white/10 transition-colors"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection('contacto')}
              className="ml-3 btn-primary !py-2.5 !px-6 !text-sm !shadow-md"
            >
              Reservar
            </button>
          </nav>

          <button
            type="button"
            className="md:hidden p-2 text-blanco-contraste rounded-lg hover:bg-white/10"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-white/10 pt-4 flex flex-col gap-1 animate-fade-in">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="text-left px-4 py-3 text-blanco-contraste font-medium rounded-lg hover:bg-white/10"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection('contacto')}
              className="mt-2 mx-4 btn-primary text-center"
            >
              Reservar evento
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}

export default Header;
