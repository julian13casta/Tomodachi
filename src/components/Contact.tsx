import { Phone, Mail, Clock, MessageCircle } from 'lucide-react';

const phoneNumber = '3144483086';
const whatsappNumber = '573144483086';
const email = 'showtomodachi@gmail.com';

function WhatsAppIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

const contactItems = [
  {
    icon: Phone,
    label: 'Teléfono',
    value: phoneNumber,
    href: `tel:${phoneNumber}`,
    accent: 'bg-red-acento',
    iconColor: 'text-blanco-contraste',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: phoneNumber,
    href: `https://wa.me/${whatsappNumber}`,
    accent: 'bg-[#25D366]',
    iconColor: 'text-blanco-contraste',
    external: true,
    customIcon: true,
  },
  {
    icon: Mail,
    label: 'Correo',
    value: email,
    href: `mailto:${email}`,
    accent: 'bg-dorado-suave',
    iconColor: 'text-negro-base',
  },
  {
    icon: Clock,
    label: 'Horario',
    value: 'Lunes a domingo',
    sub: '9:00 AM — 9:00 PM',
    accent: 'bg-negro-suave',
    iconColor: 'text-dorado-suave',
  },
];

function Contact() {
  return (
    <section id="contacto" className="py-24 bg-blanco-contraste">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="section-label">Reservas</span>
          <h2 className="section-title mb-4">Reserva tu evento</h2>
          <p className="section-subtitle">
            Cuéntanos la fecha, el número de invitados y el lugar. Te respondemos lo antes posible.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          <div className="lg:col-span-3 space-y-4">
            {contactItems.map((item) => {
              const content = (
                <div className="card-elevated p-6 flex items-start gap-5 group">
                  <div
                    className={`w-14 h-14 rounded-xl ${item.accent} flex items-center justify-center shrink-0`}
                  >
                    {item.customIcon ? (
                      <WhatsAppIcon className="w-7 h-7 text-blanco-contraste" />
                    ) : (
                      <item.icon className={item.iconColor} size={26} />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gris-neutro mb-1">
                      {item.label}
                    </p>
                    <p className="text-lg font-semibold text-negro-base group-hover:text-red-acento transition-colors break-all">
                      {item.value}
                    </p>
                    {item.sub && <p className="text-sm text-gris-neutro mt-0.5">{item.sub}</p>}
                  </div>
                </div>
              );

              if (item.href) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="block"
                  >
                    {content}
                  </a>
                );
              }
              return <div key={item.label}>{content}</div>;
            })}
          </div>

          <div className="lg:col-span-2">
            <div className="h-full card-elevated p-8 flex flex-col justify-center bg-negro-base text-blanco-contraste">
              <h3 className="font-display text-2xl font-semibold mb-4">¿Listo para reservar?</h3>
              <p className="text-blanco-contraste/75 leading-relaxed mb-8">
                Recomendamos contactarnos con al menos{' '}
                <strong className="text-dorado-suave font-semibold">2 semanas</strong> de anticipación
                para asegurar disponibilidad en tu fecha.
              </p>
              <div className="flex flex-col gap-3">
                <a href={`tel:${phoneNumber}`} className="btn-primary w-full text-center">
                  <Phone size={20} />
                  Llamar ahora
                </a>
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('¡Hola! Me gustaría reservar un evento de Teppanyaki.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full bg-[#25D366] text-blanco-contraste px-8 py-3.5 rounded-full font-semibold hover:bg-[#20BA5A] transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  Escribir por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
