import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle, Award, Users, Clock } from 'lucide-react';
import { supabase, type Testimonial } from '../lib/supabase';
import { loadFeaturedServices, type JsonService } from '../lib/services';
import { loadContent, type SiteContent } from '../lib/content';
import { getProductMainImage } from '../lib/productImages';
import RealisationsGallery from '../components/RealisationsGallery';

type HomePageProps = {
  onNavigate: (page: string, serviceSlug?: string) => void;
};

export default function HomePage({ onNavigate }: HomePageProps) {
  const [featuredServices, setFeaturedServices] = useState<JsonService[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [content, setContent] = useState<SiteContent | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const services = await loadFeaturedServices();
      let reviews: Testimonial[] | null = null;
      if (supabase) {
        const { data } = await supabase
          .from('testimonials')
          .select('*')
          .eq('is_featured', true)
          .limit(3);
        reviews = data;
      }

      if (services) setFeaturedServices(services);
      if (reviews) setTestimonials(reviews);
    };

    fetchData();
    loadContent().then(setContent).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-20 md:py-32 overflow-hidden">
        {/* Image de fond du header */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-realisation.jpg" 
            alt="M.Entreprise"
            className="w-full h-full object-cover opacity-40"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/50 to-black/60"></div>
        </div>
        <div className="absolute inset-0 opacity-5 z-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#ffd831] rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#ffd831] rounded-full filter blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                {(content?.hero.title || "Votre Expert en Travaux de")}{" "}
                <span className="text-[#ffd831]">{content?.hero.titleHighlight || "Bâtiment"}</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
                {content?.hero.subtitle || "Plomberie, électricité, revêtements, maçonnerie, peinture et isolation thermique"}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => onNavigate('services')}
                  className="bg-[#ffd831] text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#f0c000] transition-all shadow-lg shadow-[#ffd831]/30 hover:shadow-[#ffd831]/50 flex items-center justify-center gap-2"
                >
                  {content?.hero.ctaPrimaryLabel || "Devis Gratuit"}
                  <ArrowRight size={20} />
                </button>
                <button
                  onClick={() => onNavigate('about')}
                  className="bg-white text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all shadow-xl border-2 border-white"
                >
                  {content?.hero.ctaSecondaryLabel || "Nos Services"}
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-gray-800 via-gray-900 to-black border border-gray-700">
                <img
                  src={content?.hero.image || "/images/hero-image.jpg"}
                  alt="M.Entreprise - Conteneurs et LED Solaires"
                  className="w-full h-auto opacity-90 hover:opacity-100 transition-opacity duration-300"
                  fetchpriority="high"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-20 pb-12 bg-gradient-to-b from-gray-900 via-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content?.home.advantages.map((advantage, index) => {
              const icons = [Award, Clock, Users];
              const IconComponent = icons[index] || Award;
              return (
                <div key={index} className="text-center p-6 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-[#ffd831] transition-all">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-[#ffd831] bg-opacity-20 rounded-full mb-4">
                    <IconComponent className="text-[#ffd831]" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{advantage.title}</h3>
                  <p className="text-gray-300">{advantage.description}</p>
                </div>
              );
            }) || [
              <div key="default-1" className="text-center p-6 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-[#ffd831] transition-all">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#ffd831] bg-opacity-20 rounded-full mb-4">
                  <Award className="text-[#ffd831]" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Qualité Professionnelle</h3>
                <p className="text-gray-300">Travaux réalisés dans les règles de l&apos;art par des artisans qualifiés</p>
              </div>,
              <div key="default-2" className="text-center p-6 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-[#ffd831] transition-all">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#ffd831] bg-opacity-20 rounded-full mb-4">
                  <Clock className="text-[#ffd831]" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Interventions Rapides</h3>
                <p className="text-gray-300">Disponibilité 7j/7 et respect des délais d&apos;intervention</p>
              </div>,
              <div key="default-3" className="text-center p-6 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-[#ffd831] transition-all">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#ffd831] bg-opacity-20 rounded-full mb-4">
                  <Users className="text-[#ffd831]" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Clients Satisfaits</h3>
                <p className="text-gray-300">Des centaines de projets réussis et clients satisfaits</p>
              </div>
            ]}
          </div>
        </div>
      </section>

      <section className="pt-10 pb-20 bg-gradient-to-b from-gray-900 via-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-white mb-4">{content?.home.services.title || "Nos Services"}</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              {content?.home.services.subtitle || "Une gamme complète de services pour tous vos projets de construction et rénovation"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service) => {
              const productImage = getProductMainImage(service.slug);
              
              return (
                <div
                  key={service.id}
                  className="bg-gray-900 rounded-xl overflow-hidden shadow-2xl border border-gray-700 hover:border-[#ffd831] hover:shadow-[#ffd831]/20 transition-all group cursor-pointer"
                  onClick={() => onNavigate('service-detail', service.slug)}
                >
                  <div className="h-48 relative overflow-hidden">
                    {productImage ? (
                      <>
                        <img
                          src={productImage}
                          alt={service.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/30 flex items-center justify-center">
                          <div className="text-white text-center p-6 relative z-10">
                            <h3 className="text-2xl font-bold mb-2 drop-shadow-lg">{service.title}</h3>
                            {service.subtitle && (
                              <p className="text-gray-100 text-sm drop-shadow-md">{service.subtitle}</p>
                            )}
                          </div>
                        </div>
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
                      </>
                    )}
                  </div>
                  <div className="p-6 bg-gradient-to-b from-gray-900 to-gray-800">
                    <p className="text-gray-300 mb-4 leading-relaxed">{service.short_description}</p>
                    <div className="flex items-center justify-between">
                      <div className="text-[#ffd831] font-bold text-xl">
                        À partir de {service.starting_price}{service.price_unit}
                      </div>
                      <button className="text-white font-semibold flex items-center gap-2 group-hover:gap-3 group-hover:text-[#ffd831] transition-all">
                        {content?.home.services.learnMore || "En savoir plus"}
                        <ArrowRight size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('services')}
              className="bg-[#ffd831] text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#e6c100] transition-all shadow-lg shadow-[#ffd831]/30"
            >
              {content?.home.services.cta || "Voir Tous les Services"}
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">{content?.home.features.title || "Pourquoi choisir M.Entreprise ?"}</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              {content?.home.features.subtitle || "Notre engagement pour votre satisfaction"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {(content?.home.features.items || [
              "Devis gratuit et transparent",
              "Artisans qualifiés et expérimentés",
              "Matériaux de qualité professionnelle",
              "Garantie sur tous nos travaux",
              "Respect des délais et du budget",
              "Service client disponible 7j/7",
            ]).map((feature) => (
              <div key={feature} className="flex items-start gap-4 bg-gray-800/50 p-4 rounded-lg border border-gray-700 hover:border-[#ffd831] transition-all">
                <CheckCircle className="text-[#ffd831] flex-shrink-0 mt-1" size={24} />
                <span className="text-lg text-gray-200">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RealisationsGallery />

      {testimonials.length > 0 && (
        <section className="py-20 bg-gradient-to-b from-gray-900 to-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">{content?.home.testimonials.title || "Avis de Nos Clients"}</h2>
              <p className="text-xl text-gray-300">{content?.home.testimonials.subtitle || "Ce que disent nos clients satisfaits"}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="bg-gray-800/50 rounded-xl p-8 shadow-xl border border-gray-700 hover:border-[#ffd831] transition-all">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-[#ffd831] fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-200 mb-4 leading-relaxed italic">"{testimonial.comment}"</p>
                  <div className="border-t border-gray-700 pt-4">
                    <p className="font-semibold text-white">{testimonial.client_name}</p>
                    {testimonial.client_company && (
                      <p className="text-sm text-gray-300">{testimonial.client_company}</p>
                    )}
                    {testimonial.location && (
                      <p className="text-sm text-gray-400 mt-1">{testimonial.location}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-gradient-to-br from-[#ffd831] via-[#f0c000] to-[#d4a000] text-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-black rounded-full filter blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6">{content?.home.cta.title || "Besoin d'un devis ?"}</h2>
          <p className="text-xl mb-8 text-gray-900">
            {content?.home.cta.subtitle || "Parlons de votre projet, nos experts vous conseillent"}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('contact')}
              className="bg-black text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-900 transition-all shadow-2xl"
            >
              {content?.home.cta.primaryButton || "Demander un Devis"}
            </button>
            <a
              href="tel:+68900000000"
              className="bg-white text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all shadow-xl border-2 border-black"
            >
              {content?.home.cta.secondaryButton || "Appeler Maintenant"}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
