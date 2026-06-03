import { Calendar, Users, ChefHat } from 'lucide-react';

function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contacto');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="inicio" className="pt-20 bg-blanco-contraste">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-negro-base leading-tight">
              Experiencias 
              <span className="text-red-acento"> Inolvidables</span>
            </h1>
            <p className="text-xl text-negro-base leading-relaxed">
              Transforma tus reuniones familiares en momentos mágicos con nuestro servicio de teppanyaki.
              Un show gastronómico que deleitará a todos tus invitados.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <button
                onClick={scrollToContact}
                className="bg-red-acento text-blanco-contraste px-8 py-4 rounded-lg text-lg font-semibold hover:opacity-90 transition-all transform hover:scale-105 shadow-lg"
              >
                Reserva Tu Evento
              </button>
              <button
                onClick={() => document.getElementById('galeria')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-red-acento text-red-acento px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-acento hover:text-blanco-contraste transition-all"
              >
                Ver Galería
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-acento/10 rounded-full flex items-center justify-center mx-auto mb-3 border border-red-acento/30">
                  <ChefHat className="text-red-acento" size={32} />
                </div>
                <p className="text-sm font-semibold text-negro-base">Chef Profesional</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-dorado-suave/20 rounded-full flex items-center justify-center mx-auto mb-3 border border-dorado-suave/40">
                  <Users className="text-dorado-suave" size={32} />
                </div>
                <p className="text-sm font-semibold text-negro-base">Eventos Familiares</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-acento/10 rounded-full flex items-center justify-center mx-auto mb-3 border border-red-acento/30">
                  <Calendar className="text-red-acento" size={32} />
                </div>
                <p className="text-sm font-semibold text-negro-base">Fácil Reserva</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
