import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle, Award, Users, Clock } from 'lucide-react';
import { supabase, type Testimonial } from '../lib/supabase';
import { loadFeaturedServices, type JsonService } from '../lib/services';
import { loadContent, type SiteContent } from '../lib/content';
import heroImage from '../assets/hero-image.jpg';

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
      <section className="relative bg-gradient-to-br from-[#1e3a5f] via-[#2d5a8f] to-[#1e3a5f] text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#f9a825] rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#f9a825] rounded-full filter blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                {(content?.hero.title || 'Votre Expert en Travaux de')}{' '}
                <span className="text-[#f9a825]">{content?.hero.titleHighlight || 'Bâtiment'}</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
                {content?.hero.subtitle || 'Plomberie, électricité, revêtements, maçonnerie, peinture et isolation thermique'}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => onNavigate('contact')}
                  className="bg-[#f9a825] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#f57c00] transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  {content?.hero.ctaPrimaryLabel || 'Devis Gratuit'}
                  <ArrowRight size={20} />
                </button>
                <button
                  onClick={() => onNavigate('services')}
                  className="bg-white text-[#1e3a5f] px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all shadow-lg"
                >
                  {content?.hero.ctaSecondaryLabel || 'Nos Services'}
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={content?.hero.image || heroImage}
                  alt="Maxy Travaux"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content?.home.advantages.map((advantage, index) => {
              const icons = [Award, Clock, Users];
              const IconComponent = icons[index] || Award;
              return (
                <div key={index} className="text-center p-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-[#f9a825] bg-opacity-10 rounded-full mb-4">
                    <IconComponent className="text-[#f9a825]" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{advantage.title}</h3>
                  <p className="text-gray-600">{advantage.description}</p>
                </div>
              );
            }) || [
              <div key="default-1" className="text-center p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#f9a825] bg-opacity-10 rounded-full mb-4">
                  <Award className="text-[#f9a825]" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Qualité Professionnelle</h3>
                <p className="text-gray-600">Travaux réalisés dans les règles de l'art par des artisans qualifiés</p>
              </div>,
              <div key="default-2" className="text-center p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#f9a825] bg-opacity-10 rounded-full mb-4">
                  <Clock className="text-[#f9a825]" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Interventions Rapides</h3>
                <p className="text-gray-600">Disponibilité 7j/7 et respect des délais d'intervention</p>
              </div>,
              <div key="default-3" className="text-center p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#f9a825] bg-opacity-10 rounded-full mb-4">
                  <Users className="text-[#f9a825]" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Clients Satisfaits</h3>
                <p className="text-gray-600">Des centaines de projets réussis et clients satisfaits</p>
              </div>
            ]}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{content?.home.services.title || 'Nos Services'}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {content?.home.services.subtitle || 'Une gamme complète de services pour tous vos projets de construction et rénovation'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service) => (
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
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4 leading-relaxed">{service.short_description}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-[#f9a825] font-bold text-xl">
                      À partir de {service.starting_price}{service.price_unit}
                    </div>
                    <button className="text-[#1e3a5f] font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                      {content?.home.services.learnMore || 'En savoir plus'}
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('services')}
              className="bg-[#1e3a5f] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#2d5a8f] transition-all shadow-lg"
            >
              {content?.home.services.cta || 'Voir Tous les Services'}
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{content?.home.features.title || 'Pourquoi Choisir MAXY Travaux ?'}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {content?.home.features.subtitle || 'Notre engagement pour votre satisfaction'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {(content?.home.features.items || [
              'Devis gratuit et transparent',
              'Artisans qualifiés et expérimentés',
              'Matériaux de qualité professionnelle',
              'Garantie sur tous nos travaux',
              'Respect des délais et du budget',
              'Service client disponible 7j/7',
            ]).map((feature) => (
              <div key={feature} className="flex items-start gap-3">
                <CheckCircle className="text-[#f9a825] flex-shrink-0 mt-1" size={24} />
                <span className="text-lg text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">{content?.home.testimonials.title || 'Avis de Nos Clients'}</h2>
              <p className="text-xl text-gray-600">{content?.home.testimonials.subtitle || 'Ce que disent nos clients satisfaits'}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="bg-white rounded-xl p-8 shadow-lg">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-[#f9a825] fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed italic">"{testimonial.comment}"</p>
                  <div className="border-t pt-4">
                    <p className="font-semibold text-gray-900">{testimonial.client_name}</p>
                    {testimonial.client_company && (
                      <p className="text-sm text-gray-600">{testimonial.client_company}</p>
                    )}
                    {testimonial.location && (
                      <p className="text-sm text-gray-500 mt-1">{testimonial.location}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-gradient-to-r from-[#f9a825] to-[#f57c00] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">{content?.home.cta.title || 'Prêt à Démarrer Votre Projet ?'}</h2>
          <p className="text-xl mb-8 text-white text-opacity-90">
            {content?.home.cta.subtitle || 'Contactez-nous dès aujourd\'hui pour un devis gratuit et personnalisé'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('contact')}
              className="bg-white text-[#f9a825] px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all shadow-lg"
            >
              {content?.home.cta.primaryButton || 'Demander un Devis'}
            </button>
            <a
              href="tel:+33771453713"
              className="bg-[#1e3a5f] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#2d5a8f] transition-all shadow-lg"
            >
              {content?.home.cta.secondaryButton || 'Appeler Maintenant'}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
