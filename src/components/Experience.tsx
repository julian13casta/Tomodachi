import { Flame, UtensilsCrossed, PartyPopper } from 'lucide-react';

const features = [
  {
    icon: Flame,
    title: 'Show en vivo',
    description:
      'Fuego, técnica y espectáculo sobre la plancha. Cada plato se prepara frente a tus invitados con ritmo y precisión.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Menú premium',
    description:
      'Ingredientes frescos y recetas teppanyaki pensadas para deleitar a adultos y niños en la misma mesa.',
  },
  {
    icon: PartyPopper,
    title: 'Para toda ocasión',
    description:
      'Cumpleaños, reuniones familiares, celebraciones en casa o en jardín. Nos adaptamos a tu espacio y número de invitados.',
  },
];

function Experience() {
  return (
    <section id="experiencia" className="py-24 bg-blanco-contraste relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-crema-oscuro to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="section-label">La experiencia</span>
          <h2 className="section-title mb-4">Más que una cena, un evento</h2>
          <p className="section-subtitle">
            Combinamos gastronomía japonesa, entretenimiento y servicio impecable para que tú solo
            disfrutes con tu familia.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <article
              key={feature.title}
              className="card-elevated p-8 text-center group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-crema flex items-center justify-center group-hover:bg-red-acento/10 transition-colors">
                <feature.icon className="text-red-acento" size={32} strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-2xl font-semibold text-negro-base mb-3">
                {feature.title}
              </h3>
              <p className="text-gris-neutro leading-relaxed">{feature.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-gris-neutro mb-2">Reserva con anticipación</p>
          <p className="font-display text-3xl text-negro-base">
            Mínimo <span className="text-red-acento font-semibold">2 semanas</span> antes de tu fecha
          </p>
        </div>
      </div>
    </section>
  );
}

export default Experience;
