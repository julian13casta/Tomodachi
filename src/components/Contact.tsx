import { Phone, Mail, Clock } from 'lucide-react';

function Contact() {
  const phoneNumber = "3144483086";
  const whatsappNumber = "3144483086";
  const email = "showtomodachi@gmail.com";

  return (
    <section id="contacto" className="py-20 bg-blanco-contraste">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-negro-base mb-4">
            Reserva Tu Evento
          </h2>
          <p className="text-xl text-negro-base max-w-2xl mx-auto">
            Estamos listos para hacer de tu próxima reunión familiar un evento extraordinario.
            Contáctanos hoy mismo.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-8">
            <div className="bg-blanco-contraste p-8 rounded-2xl border border-gris-neutro shadow-lg">
              <h3 className="text-2xl font-bold text-negro-base mb-6">Información de Contacto</h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-acento rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="text-blanco-contraste" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gris-neutro mb-1">Teléfono</p>
                    <a href={`tel:${phoneNumber}`} className="text-xl font-bold text-negro-base hover:text-red-acento transition-colors">
                      {phoneNumber}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0 p-2">
                    <svg 
                      width="28" 
                      height="28" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path 
                        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" 
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gris-neutro mb-1">WhatsApp</p>
                    <a
                      href={`https://wa.me/${whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xl font-bold text-negro-base hover:text-green-600 transition-colors"
                    >
                      3144483086
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-dorado-suave rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="text-negro-base" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gris-neutro mb-1">Email</p>
                    <a href={`mailto:${email}`} className="text-xl font-bold text-negro-base hover:text-dorado-suave transition-colors break-all">
                      {email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-acento rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="text-blanco-contraste" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gris-neutro mb-1">Horario de Atención</p>
                    <p className="text-lg font-semibold text-negro-base">Lunes a Domingo</p>
                    <p className="text-gris-neutro">9:00 AM - 9:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blanco-contraste border border-gris-neutro p-6 rounded-xl shadow-lg">
              <h4 className="font-bold text-negro-base mb-3">¿Listo para reservar?</h4>
              <p className="text-gris-neutro mb-4">
                Te recomendamos contactarnos con al menos 2 semanas de anticipación para garantizar disponibilidad en tu fecha preferida.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={`tel:${phoneNumber}`}
                  className="flex items-center justify-center space-x-2 bg-red-acento text-blanco-contraste px-6 py-3 rounded-lg hover:opacity-90 transition-colors font-semibold"
                >
                  <Phone size={20} />
                  <span>Llamar Ahora</span>
                </a>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 bg-green-600 text-blanco-contraste px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
                >
                  <svg 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path 
                      d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" 
                      fill="currentColor"
                    />
                  </svg>
                  <span>WhatsApp</span>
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
