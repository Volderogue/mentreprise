import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface RealisationImage {
  src: string;
  alt: string;
  category: 'led' | 'composite';
}

type RealisationsPageProps = {
  onNavigate: (page: string) => void;
};

export default function RealisationsPage({ onNavigate }: RealisationsPageProps) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState<'all' | 'led' | 'composite'>('all');

  // Liste complète des réalisations
  const allRealisations: RealisationImage[] = [
    // Réalisations LED
    { src: '/images/realisations/led/m5-realisation-01.jpg', alt: 'Applique Murale LED Solaire - Installation résidentielle', category: 'led' },
    { src: '/images/realisations/led/m5-realisation-02.jpg', alt: 'Applique Murale LED Solaire - Vue de nuit', category: 'led' },
    { src: '/images/realisations/led/m5-realisation-03.jpg', alt: 'Applique Murale LED Solaire - Ambiance extérieure', category: 'led' },
    { src: '/images/realisations/led/l7-realisation-01.jpg', alt: 'Éclairage de Rue LED Solaire', category: 'led' },
    { src: '/images/realisations/led/l7-realisation-02.jpg', alt: 'Éclairage de Rue LED Solaire - Vue nocturne', category: 'led' },
    { src: '/images/realisations/led/j3-realisation-01.jpg', alt: 'Colonne de Jardin LED', category: 'led' },
    { src: '/images/realisations/led/j3-realisation-02.jpg', alt: 'Colonne de Jardin LED - Installation extérieure', category: 'led' },
    { src: '/images/realisations/led/m9-realisation-01.jpg', alt: 'Cube Solaire de Jardin', category: 'led' },
    { src: '/images/realisations/led/m9-realisation-02.jpg', alt: 'Cube Solaire de Jardin - Éclairage d\'ambiance', category: 'led' },
    { src: '/images/realisations/led/l4-realisation-01.jpg', alt: 'Éclairage de Parc LED Solaire', category: 'led' },
    { src: '/images/realisations/led/l4-realisation-02.jpg', alt: 'Éclairage de Parc - Installation complète', category: 'led' },
    { src: '/images/realisations/led/m12-realisation-01.jpg', alt: 'Borne Solaire Puissante - Projet commercial', category: 'led' },
    { src: '/images/realisations/led/m12-realisation-02.jpg', alt: 'Borne Solaire Puissante - Vue d\'ensemble', category: 'led' },
    { src: '/images/realisations/led/m6-realisation-01.jpg', alt: 'Applique Double Éclairages - Installation murale', category: 'led' },
    { src: '/images/realisations/led/m6-realisation-02.jpg', alt: 'Applique Double Éclairages - Vue nocturne', category: 'led' },
    { src: '/images/realisations/led/j4-realisation-01.jpg', alt: 'Projecteur Solaire - Éclairage puissant', category: 'led' },
    { src: '/images/realisations/led/m4-realisation-01.jpg', alt: 'Mini Spot Solaire - Installation discrète', category: 'led' },
    { src: '/images/realisations/led/m4-realisation-02.jpg', alt: 'Mini Spot Solaire - Éclairage d\'accentuation', category: 'led' },
    { src: '/images/realisations/led/l2-realisation-01.jpg', alt: 'Park Street Light - Installation complète', category: 'led' },
    { src: '/images/realisations/led/m1-realisation-01.jpg', alt: 'Applique Murale Rotative - Design moderne', category: 'led' },
    { src: '/images/realisations/led/m1-realisation-02.jpg', alt: 'Applique Murale Rotative - Vue de côté', category: 'led' },
    { src: '/images/realisations/led/m2-realisation-01.jpg', alt: 'Applique Double Projections - Installation résidentielle', category: 'led' },
    { src: '/images/realisations/led/m2-realisation-02.jpg', alt: 'Applique Double Projections - Éclairage ambiant', category: 'led' },

    // Réalisations Composite
    { src: '/images/realisations/composite/project-photos-01.jpg', alt: 'Terrasse en Composite - Projet résidentiel', category: 'composite' },
    { src: '/images/realisations/composite/project-photos-05.jpg', alt: 'Aménagement Composite - Vue d\'ensemble', category: 'composite' },
    { src: '/images/realisations/composite/project-photos-07.jpg', alt: 'Terrasse Composite - Design moderne', category: 'composite' },
    { src: '/images/realisations/composite/wpc-01.jpg', alt: 'Bardage Composite WPC', category: 'composite' },
    { src: '/images/realisations/composite/wpc-15.jpg', alt: 'Terrasse WPC - Installation complète', category: 'composite' },
    { src: '/images/realisations/composite/wpc-16.jpg', alt: 'Aménagement Extérieur en Composite', category: 'composite' },
    { src: '/images/realisations/composite/wpc-02.png', alt: 'Bardage Composite - Finition soignée', category: 'composite' },
    { src: '/images/realisations/composite/wpc-03.png', alt: 'Terrasse en Composite - Vue latérale', category: 'composite' },
    { src: '/images/realisations/composite/r-alisations-tahiti-01.jpg', alt: 'Projet Tahiti - Terrasse composite', category: 'composite' },
    { src: '/images/realisations/composite/r-alisations-tahiti-02.jpg', alt: 'Projet Tahiti - Vue d\'ensemble', category: 'composite' },
    { src: '/images/realisations/composite/EX VILLA AVEC COMPOSITE.jpg', alt: 'Villa avec Bardage Composite', category: 'composite' },
    { src: '/images/realisations/composite/WPC Wall Cladding Project  (2).JPG', alt: 'Bardage Mural WPC - Projet commercial', category: 'composite' },
  ];

  const filteredRealisations = filter === 'all' 
    ? allRealisations 
    : allRealisations.filter(r => r.category === filter);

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

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-20 overflow-hidden">
        {/* Image de fond du header */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/realisations/led/l7-realisation-01.jpg" 
            alt="Nos R\u00e9alisations"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/80"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Nos <span className="text-[#ffd831]">Réalisations</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Découvrez nos projets d&apos;éclairage LED solaire et d&apos;aménagement en composite
            </p>
          </div>
        </div>
      </section>

      {/* Filtres et Galerie */}
      <section className="py-16 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filtres */}
          <div className="flex justify-center gap-4 flex-wrap mb-12">
            <button
              onClick={() => setFilter('all')}
              className={`px-8 py-3 rounded-lg font-semibold text-lg transition-all ${
                filter === 'all'
                  ? 'bg-[#ffd831] text-black shadow-lg shadow-[#ffd831]/30'
                  : 'bg-gray-800 text-gray-200 hover:bg-gray-700 border border-gray-700'
              }`}
            >
              Tous ({allRealisations.length})
            </button>
            <button
              onClick={() => setFilter('led')}
              className={`px-8 py-3 rounded-lg font-semibold text-lg transition-all ${
                filter === 'led'
                  ? 'bg-[#ffd831] text-black shadow-lg shadow-[#ffd831]/30'
                  : 'bg-gray-800 text-gray-200 hover:bg-gray-700 border border-gray-700'
              }`}
            >
              LED Solaires ({allRealisations.filter(r => r.category === 'led').length})
            </button>
            <button
              onClick={() => setFilter('composite')}
              className={`px-8 py-3 rounded-lg font-semibold text-lg transition-all ${
                filter === 'composite'
                  ? 'bg-[#ffd831] text-black shadow-lg shadow-[#ffd831]/30'
                  : 'bg-gray-800 text-gray-200 hover:bg-gray-700 border border-gray-700'
              }`}
            >
              Composite ({allRealisations.filter(r => r.category === 'composite').length})
            </button>
          </div>

          {/* Grille d'images */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredRealisations.map((realisation, index) => (
              <div
                key={index}
                className="relative aspect-square overflow-hidden rounded-xl cursor-pointer group border border-gray-700 hover:border-[#ffd831] transition-all shadow-2xl"
                onClick={() => openLightbox(index)}
              >
                <img
                  src={realisation.src}
                  alt={realisation.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-all flex items-end">
                  <div className="p-4 text-white">
                    <p className="font-semibold text-sm leading-tight">{realisation.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section CTA */}
      <section className="py-20 bg-gradient-to-br from-[#ffd831] via-[#f0c000] to-[#d4a000] text-black relative overflow-hidden border-t border-gray-800">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-black rounded-full filter blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6">Votre Projet Vous Attend</h2>
          <p className="text-xl mb-8 text-gray-900">
            Contactez-nous pour discuter de votre projet et obtenir un devis personnalisé
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('contact')}
              className="bg-black text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-900 transition-all shadow-2xl"
            >
              Demander un Devis
            </button>
            <button
              onClick={() => onNavigate('services')}
              className="bg-white text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all shadow-xl border-2 border-black"
            >
              Voir Nos Produits
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-50"
            onClick={closeLightbox}
          >
            <X size={40} />
          </button>

          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors bg-black/30 rounded-full p-3 hover:bg-black/50"
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
          >
            <ChevronLeft size={48} />
          </button>

          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors bg-black/30 rounded-full p-3 hover:bg-black/50"
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
          >
            <ChevronRight size={48} />
          </button>

          <div
            className="max-w-7xl max-h-[90vh] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredRealisations[selectedImage].src}
              alt={filteredRealisations[selectedImage].alt}
              className="max-w-full max-h-[90vh] object-contain mx-auto"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <p className="text-white text-center text-xl font-semibold mb-2">
                {filteredRealisations[selectedImage].alt}
              </p>
              <p className="text-gray-300 text-center text-sm">
                {selectedImage + 1} / {filteredRealisations.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

