import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface RealisationImage {
  src: string;
  alt: string;
  category: 'led' | 'composite';
}

export default function RealisationsGallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState<'all' | 'led' | 'composite'>('all');

  // Liste des réalisations à afficher
  const realisations: RealisationImage[] = [
    // Réalisations LED
    { src: '/images/realisations/led/m5-realisation-01.jpg', alt: 'Applique Murale LED Solaire', category: 'led' },
    { src: '/images/realisations/led/l7-realisation-01.jpg', alt: 'Éclairage de Rue LED Solaire', category: 'led' },
    { src: '/images/realisations/led/j3-realisation-01.jpg', alt: 'Colonne de Jardin LED', category: 'led' },
    { src: '/images/realisations/led/m9-realisation-01.jpg', alt: 'Cube Solaire de Jardin', category: 'led' },
    { src: '/images/realisations/led/l4-realisation-01.jpg', alt: 'Éclairage de Parc', category: 'led' },
    { src: '/images/realisations/led/m12-realisation-01.jpg', alt: 'Borne Solaire Puissante', category: 'led' },
    
    // Réalisations Composite
    { src: '/images/realisations/composite/project-photos-01.jpg', alt: 'Terrasse en Composite', category: 'composite' },
    { src: '/images/realisations/composite/wpc-01.jpg', alt: 'Bardage Composite', category: 'composite' },
    { src: '/images/realisations/composite/project-photos-05.jpg', alt: 'Aménagement Composite', category: 'composite' },
    { src: '/images/realisations/composite/wpc-15.jpg', alt: 'Terrasse WPC', category: 'composite' },
    { src: '/images/realisations/composite/wpc-16.jpg', alt: 'Aménagement Extérieur', category: 'composite' },
    { src: '/images/realisations/composite/r-alisations-tahiti-01.jpg', alt: 'Projet Tahiti', category: 'composite' },
  ];

  const filteredRealisations = filter === 'all' 
    ? realisations 
    : realisations.filter(r => r.category === filter);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredRealisations.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + filteredRealisations.length) % filteredRealisations.length);
    }
  };

  // Gérer les touches clavier
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return;
      
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

  return (
    <section className="py-20 bg-gradient-to-b from-gray-800 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Nos Réalisations</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Découvrez quelques-uns de nos projets d'éclairage LED solaire et d'aménagement en composite
          </p>

          {/* Filtres */}
          <div className="flex justify-center gap-4 flex-wrap">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === 'all'
                  ? 'bg-[#ffd831] text-black shadow-lg shadow-[#ffd831]/30'
                  : 'bg-gray-800 text-gray-200 hover:bg-gray-700 border border-gray-700'
              }`}
            >
              Tous
            </button>
            <button
              onClick={() => setFilter('led')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === 'led'
                  ? 'bg-[#ffd831] text-black shadow-lg shadow-[#ffd831]/30'
                  : 'bg-gray-800 text-gray-200 hover:bg-gray-700 border border-gray-700'
              }`}
            >
              LED Solaires
            </button>
            <button
              onClick={() => setFilter('composite')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === 'composite'
                  ? 'bg-[#ffd831] text-black shadow-lg shadow-[#ffd831]/30'
                  : 'bg-gray-800 text-gray-200 hover:bg-gray-700 border border-gray-700'
              }`}
            >
              Composite
            </button>
          </div>
        </div>

        {/* Grille d'images */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredRealisations.map((realisation, index) => (
            <div
              key={index}
              className="relative aspect-square overflow-hidden rounded-lg cursor-pointer group border border-gray-700 hover:border-[#ffd831] transition-all"
              onClick={() => openLightbox(index)}
            >
              <img
                src={realisation.src}
                alt={realisation.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-all flex items-end">
                <span className="text-white font-semibold text-sm text-left px-4 pb-4 leading-tight">
                  {realisation.alt}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage !== null && (
          <div
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
              onClick={closeLightbox}
            >
              <X size={32} />
            </button>

            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
            >
              <ChevronLeft size={48} />
            </button>

            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
            >
              <ChevronRight size={48} />
            </button>

            <div
              className="max-w-6xl max-h-[90vh] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredRealisations[selectedImage].src}
                alt={filteredRealisations[selectedImage].alt}
                className="max-w-full max-h-[90vh] object-contain"
              />
              <p className="text-white text-center mt-4 text-lg">
                {filteredRealisations[selectedImage].alt}
              </p>
              <p className="text-gray-400 text-center text-sm">
                {selectedImage + 1} / {filteredRealisations.length}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

