import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

const photos = [
  {
    url: '/imagen1.jpg',
    title: 'Evento al aire libre',
    description: 'Chef preparando platillos en un evento outdoor',
  },
  {
    url: '/imagen2.jpg',
    title: 'Show culinario en vivo',
    description: 'Técnica teppanyaki frente a tus invitados',
  },
  {
    url: '/imagen3.jpg',
    title: 'Preparación del evento',
    description: 'Ingredientes frescos listos para el show',
  },
];

function Gallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  return (
    <section id="galeria" className="py-24 bg-crema">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="section-label">Portafolio</span>
          <h2 className="section-title mb-4">Galería de eventos</h2>
          <p className="section-subtitle">
            Momentos reales de familias que confiaron en Tomodachi para su celebración
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {photos.map((photo, index) => (
            <button
              key={photo.title}
              type="button"
              className="group relative overflow-hidden rounded-2xl shadow-card aspect-[4/5] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-red-acento focus-visible:ring-offset-2"
              onClick={() => setSelectedPhoto(index)}
            >
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="500"%3E%3Crect fill="%23EDE8E0" width="400" height="500"/%3E%3Ctext fill="%236B7280" font-family="sans-serif" font-size="16" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EImagen%3C/text%3E%3C/svg%3E';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-negro-base/90 via-negro-base/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-blanco-contraste mb-1">
                      {photo.title}
                    </h3>
                    <p className="text-sm text-blanco-contraste/70 line-clamp-2">{photo.description}</p>
                  </div>
                  <span className="shrink-0 w-10 h-10 rounded-full bg-blanco-contraste/20 flex items-center justify-center backdrop-blur-sm group-hover:bg-red-acento transition-colors">
                    <ZoomIn className="text-blanco-contraste" size={20} />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedPhoto !== null && (
        <div
          className="fixed inset-0 bg-negro-base/95 z-[60] flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedPhoto(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-blanco-contraste hover:bg-white/20 transition-colors"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Cerrar"
          >
            <X size={28} />
          </button>
          <div
            className="max-w-4xl w-full animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photos[selectedPhoto].url}
              alt={photos[selectedPhoto].title}
              className="w-full h-auto rounded-2xl shadow-2xl max-h-[75vh] object-contain mx-auto"
            />
            <div className="text-center mt-6">
              <h3 className="font-display text-2xl font-semibold text-blanco-contraste mb-2">
                {photos[selectedPhoto].title}
              </h3>
              <p className="text-gris-claro">{photos[selectedPhoto].description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;
