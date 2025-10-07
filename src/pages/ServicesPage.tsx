import { useEffect, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { loadAllServices, type JsonService } from '../lib/services';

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
    all: 'Tous les Services',
    'Installation': 'Installation',
    'Finition': 'Finition',
    'Gros œuvre': 'Gros Œuvre',
    'Rénovation énergétique': 'Rénovation Énergétique',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Nos Services</h1>
          <p className="text-xl text-gray-200 max-w-3xl">
            Une expertise complète pour tous vos projets de construction et rénovation
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Rechercher un service..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f9a825] focus:border-transparent"
                />
              </div>

              <div className="flex gap-2 flex-wrap">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                      selectedCategory === category
                        ? 'bg-[#f9a825] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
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
              <p className="text-xl text-gray-600">Aucun service trouvé</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredServices.map((service) => (
                <div
                  key={service.id}
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group cursor-pointer"
                  onClick={() => onNavigate('service-detail', service.slug)}
                >
                  <div className="h-48 relative overflow-hidden">
                    {service.image_url ? (
                      <img
                        src={service.image_url}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="h-full bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f] flex items-center justify-center">
                        <div className="text-white text-center p-6">
                          <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                          {service.subtitle && (
                            <p className="text-gray-200 text-sm">{service.subtitle}</p>
                          )}
                        </div>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                      <div className="text-white text-center p-6">
                        <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                        {service.subtitle && (
                          <p className="text-gray-200 text-sm">{service.subtitle}</p>
                        )}
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-[#f9a825] opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  </div>
                  <div className="p-6">
                    <div className="inline-block px-3 py-1 bg-[#f9a825] bg-opacity-10 text-[#f9a825] text-xs font-semibold rounded-full mb-3">
                      {service.category}
                    </div>
                    <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
                      {service.short_description}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div>
                        <div className="text-sm text-gray-500 mb-1">À partir de</div>
                        <div className="text-[#f9a825] font-bold text-xl">
                          {service.starting_price}{service.price_unit}
                        </div>
                      </div>
                      <button className="bg-[#1e3a5f] text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 group-hover:gap-3 transition-all hover:bg-[#2d5a8f]">
                        Détails
                        <ArrowRight size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Besoin d'un Service Personnalisé ?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Contactez-nous pour discuter de votre projet et obtenir un devis sur mesure
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-[#f9a825] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#f57c00] transition-all shadow-lg inline-flex items-center gap-2"
          >
            Demander un Devis Gratuit
            <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
}
