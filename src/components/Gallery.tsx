import { useState } from 'react';

function Gallery() {
  const photos = [
    {
      url: "/imagen1.jpg",
      title: "Evento Teppanyaki al Aire Libre",
      description: "Chef preparando deliciosos platillos en nuestro evento outdoor"
    },
    {
      url: "/imagen2.jpg",
      title: "Show Culinario en Vivo",
      description: "Chef profesional cocinando arroz teppanyaki con técnica perfecta"
    },
    {
      url: "/imagen3.jpg",
      title: "Preparación de Evento",
      description: "Equipo preparando ingredientes frescos para el evento familiar"
    }
  ];

  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  return (
    <section id="galeria" className="py-20 bg-blanco-contraste">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-negro-base mb-4">
            Galería de Eventos
          </h2>
          <p className="text-xl text-negro-base max-w-2xl mx-auto">
            Descubre cómo hemos transformado reuniones familiares en experiencias inolvidables
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer transform transition-all hover:scale-105 border border-gris-neutro bg-blanco-contraste"
              onClick={() => setSelectedPhoto(index)}
            >
              <div className="aspect-square">
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23e5e7eb" width="400" height="400"/%3E%3Ctext fill="%239ca3af" font-family="sans-serif" font-size="20" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EImagen %3C/text%3E%3C/svg%3E';
                  }}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="text-lg font-bold mb-1">{photo.title}</h3>
                  <p className="text-sm text-gray-200">{photo.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedPhoto !== null && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <div className="max-w-5xl w-full">
              <img
                src={photos[selectedPhoto].url}
                alt={photos[selectedPhoto].title}
                className="w-full h-auto rounded-lg"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23e5e7eb" width="400" height="400"/%3E%3Ctext fill="%239ca3af" font-family="sans-serif" font-size="20" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EImagen %3C/text%3E%3C/svg%3E';
                }}
              />
              <div className="text-white text-center mt-4">
                <h3 className="text-2xl font-bold mb-2">{photos[selectedPhoto].title}</h3>
                <p className="text-gray-300">{photos[selectedPhoto].description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Gallery;
