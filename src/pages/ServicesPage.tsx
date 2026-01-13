import { useEffect, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { loadAllServices, type JsonService } from '../lib/services';
import { getProductMainImage } from '../lib/productImages';

type ServicesPageProps = {
  onNavigate: (page: string, serviceSlug?: string) => void;
};

export default function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [services, setServices] = useState<JsonService[]>([]);
  const [filteredServices, setFilteredServices] = useState<JsonService[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchServices = async () => {
      const data = await loadAllServices();
      setServices(data);
      setFilteredServices(data);
    };

    fetchServices();
  }, []);

  useEffect(() => {
    let filtered = services;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((s) => s.category === selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (s) =>
          s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredServices(filtered);
  }, [selectedCategory, searchQuery, services]);

  const categories = ['all', ...Array.from(new Set(services.map((s) => s.category)))];

  const categoryLabels: Record<string, string> = {
    all: 'Tous les Produits',
  };

  return (
    <div className="min-h-screen bg-black">
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-16 overflow-hidden">
        {/* Image de fond du header */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/realisations/composite/project-photos-01.jpg" 
            alt="Nos Produits"
            className="w-full h-full object-cover opacity-35"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/65 via-black/55 to-black/65"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Nos Produits</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Conteneurs préfabriqués, luminaires solaires/LED et matériels de construction
          </p>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-800 rounded-lg shadow-2xl border border-gray-700 p-6 mb-8">
            <div className="flex flex-col gap-4">
              <div className="w-full relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                <input
                  type="text"
                  placeholder="Rechercher un produit..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-[#ffd831] focus:border-[#ffd831] text-white placeholder-gray-500"
                />
              </div>

              <div className="flex gap-2 flex-wrap">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                      selectedCategory === category
                        ? 'bg-[#ffd831] text-black shadow-lg shadow-[#ffd831]/30'
                        : 'bg-gray-900 text-gray-300 hover:bg-gray-700 border border-gray-700'
                    }`}
                  >
                    {categoryLabels[category] || category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredServices.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-400">Aucun service trouvé</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredServices.map((service) => {
                const productImage = getProductMainImage(service.slug);
                
                return (
                  <div
                    key={service.id}
                    className="bg-gray-800/50 rounded-xl overflow-hidden shadow-2xl border border-gray-700 hover:border-[#ffd831] transition-all group cursor-pointer"
                    onClick={() => onNavigate('service-detail', service.slug)}
                  >
                    <div className="h-48 relative overflow-hidden">
                      {productImage ? (
                        <>
                          <img
                            src={productImage}
                            alt={service.title}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/30 flex items-center justify-center">
                            <div className="text-white text-center p-6 relative z-10">
                              <h3 className="text-2xl font-bold mb-2 drop-shadow-lg">{service.title}</h3>
                              {service.subtitle && (
                                <p className="text-gray-100 text-sm drop-shadow-md">{service.subtitle}</p>
                              )}
                            </div>
                          </div>
                          <div className="absolute inset-0 bg-[#ffd831] opacity-0 group-hover:opacity-10 transition-opacity"></div>
                        </>
                      ) : (
                        <>
                          <div className={`h-full ${
                            service.category === 'Installation' ? 'bg-gradient-to-br from-blue-500 to-blue-700' :
                            service.category === 'Rénovation énergétique' ? 'bg-gradient-to-br from-green-500 to-emerald-700' :
                            service.category === 'Gros œuvre' ? 'bg-gradient-to-br from-gray-600 to-gray-800' :
                            service.category === 'Finition' ? 'bg-gradient-to-br from-amber-500 to-orange-600' :
                            'bg-gradient-to-br from-gray-700 to-gray-900'
                          } flex items-center justify-center relative`}>
                            <div className="absolute inset-0 opacity-10">
                              <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full blur-3xl"></div>
                              <div className="absolute bottom-0 right-0 w-40 h-40 bg-white rounded-full blur-3xl"></div>
                            </div>
                          </div>
                          <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                            <div className="text-white text-center p-6">
                              <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                              {service.subtitle && (
                                <p className="text-gray-200 text-sm">{service.subtitle}</p>
                              )}
                            </div>
                          </div>
                          <div className="absolute inset-0 bg-[#ffd831] opacity-0 group-hover:opacity-10 transition-opacity"></div>
                        </>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="inline-block px-3 py-1 bg-[#ffd831] bg-opacity-20 text-[#ffd831] text-xs font-semibold rounded-full mb-3">
                        {service.category}
                      </div>
                      <p className="text-gray-300 mb-4 leading-relaxed line-clamp-3">
                        {service.short_description}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                        <div>
                          <div className="text-sm text-gray-400 mb-1">À partir de</div>
                          <div className="text-[#ffd831] font-bold text-xl">
                            {service.starting_price}{service.price_unit}
                          </div>
                        </div>
                        <button className="bg-[#ffd831] text-black px-4 py-2 rounded-lg font-semibold flex items-center gap-2 group-hover:gap-3 transition-all hover:bg-[#f0c000] shadow-lg">
                          Détails
                          <ArrowRight size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-gray-900 to-black border-t border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Besoin d'un Service Personnalisé ?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Contactez-nous pour discuter de votre projet et obtenir un devis sur mesure
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-[#ffd831] text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#e6c100] transition-all shadow-lg shadow-[#ffd831]/30 inline-flex items-center gap-2"
          >
            Demander un Devis Gratuit
            <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
}
