import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle, Star } from 'lucide-react';
import {
  loadServiceBySlug,
  loadServiceFeatures,
  loadServiceProcessSteps,
  loadServiceTestimonials,
  loadRelatedServices,
  type JsonService,
  type JsonServiceFeature,
  type JsonServiceProcessStep,
  type JsonTestimonial,
} from '../lib/services';
import { getProductImages } from '../lib/productImages';
import LeadForm from '../components/LeadForm';

type ServiceDetailPageProps = {
  serviceSlug: string;
  onNavigate: (page: string, serviceSlug?: string) => void;
};

export default function ServiceDetailPage({ serviceSlug, onNavigate }: ServiceDetailPageProps) {
  const [service, setService] = useState<JsonService | null>(null);
  const [features, setFeatures] = useState<JsonServiceFeature[]>([]);
  const [processSteps, setProcessSteps] = useState<JsonServiceProcessStep[]>([]);
  const [testimonials, setTestimonials] = useState<JsonTestimonial[]>([]);
  const [relatedServices, setRelatedServices] = useState<JsonService[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<number>(0);

  useEffect(() => {
    const fetchServiceData = async () => {
      setLoading(true);

      const serviceData = await loadServiceBySlug(serviceSlug);
      if (!serviceData) {
        setLoading(false);
        return;
      }

      setService(serviceData);

      const [featuresRes, stepsRes, testimonialsRes, relatedRes] = await Promise.all([
        loadServiceFeatures(serviceData.id),
        loadServiceProcessSteps(serviceData.id),
        loadServiceTestimonials(serviceData.id),
        loadRelatedServices(serviceData.category, serviceData.id, 3),
      ]);

      setFeatures(featuresRes);
      setProcessSteps(stepsRes);
      setTestimonials(testimonialsRes);
      setRelatedServices(relatedRes);

      setLoading(false);
    };

    fetchServiceData();
  }, [serviceSlug]);

  useEffect(() => {
    setSelectedGalleryImage(0);
  }, [serviceSlug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Chargement...</div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Service non trouvé</h2>
          <button
            onClick={() => onNavigate('services')}
            className="text-[#f9a825] hover:underline"
          >
            Retour aux services
          </button>
        </div>
      </div>
    );
  }

  const productImages = getProductImages(service.slug);
  const gallery = productImages?.gallery ?? [];
  const realisations = productImages?.realisations ?? [];
  const descriptionHighlights = service.description
    .split(/[.;\n]/)
    .reduce<string[]>((acc, sentence) => {
      sentence
        .split(',')
        .map((item) => item.replace(/^[\-–•\s]+/, '').trim())
        .filter((item) => item.length > 0 && item.length < 140)
        .forEach((item) => acc.push(item));
      return acc;
    }, [])
    .slice(0, 6);

  return (
    <div className="min-h-screen bg-black">
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-12 overflow-hidden">
        {/* Image de fond du header */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/realisations/composite/project-photos-05.jpg" 
            alt={service.title}
            className="w-full h-full object-cover opacity-30"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/70"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <button
            onClick={() => onNavigate('services')}
            className="flex items-center gap-2 text-white hover:text-[#ffd831] transition-colors mb-6"
          >
            <ArrowLeft size={20} />
            Retour aux produits
          </button>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-block px-3 py-1 bg-[#ffd831] text-black text-sm font-semibold rounded-full mb-4">
                {service.category}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{service.title}</h1>
              {service.subtitle && (
                <p className="text-xl text-gray-200 mb-6">{service.subtitle}</p>
              )}
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-[#ffd831] font-bold text-4xl">
                  {service.starting_price}{service.price_unit}
                </span>
                <span className="text-gray-300">À partir de</span>
              </div>
              <button
                onClick={() => {
                  const formElement = document.getElementById('lead-form');
                  formElement?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-[#ffd831] text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#f0c000] transition-all shadow-lg shadow-[#ffd831]/30"
              >
                Demander un devis
              </button>
            </div>
            <div className="relative">
              {gallery.length > 0 ? (
                    <div className="rounded-2xl overflow-hidden shadow-2xl bg-gray-900 border border-gray-700">
                      {/* Image principale */}
                      <div className="aspect-video relative overflow-hidden bg-black group">
                        <img
                          src={gallery[selectedGalleryImage]}
                          alt={service.title}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                        {/* Contrôles de navigation */}
                        {gallery.length > 1 && (
                          <>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedGalleryImage((selectedGalleryImage - 1 + gallery.length) % gallery.length);
                              }}
                              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                              </svg>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedGalleryImage((selectedGalleryImage + 1) % gallery.length);
                              }}
                              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </button>
                            {/* Indicateurs */}
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                              {gallery.map((_, idx) => (
                                <button
                                  key={idx}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedGalleryImage(idx);
                                  }}
                                  className={`w-2 h-2 rounded-full transition-all ${
                                    selectedGalleryImage === idx
                                      ? 'bg-[#ffd831] w-8'
                                      : 'bg-white/50 hover:bg-white/80'
                                  }`}
                                />
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                      {/* Vignettes en bas */}
                      {gallery.length > 1 && (
                        <div className="p-4 bg-gray-900 border-t border-gray-800">
                          <div className="grid grid-cols-4 gap-3">
                            {gallery.slice(0, 4).map((img, idx) => (
                              <button
                                key={idx}
                                onClick={() => setSelectedGalleryImage(idx)}
                                className={`aspect-square rounded-lg overflow-hidden border-2 transition-all transform hover:scale-105 ${
                                  selectedGalleryImage === idx
                                    ? 'border-[#ffd831] ring-2 ring-[#ffd831] ring-offset-2 ring-offset-gray-900'
                                    : 'border-gray-700 hover:border-[#ffd831]'
                                }`}
                              >
                                <img
                                  src={img}
                                  alt={`${service.title} - ${idx + 1}`}
                                  className="w-full h-full object-cover"
                                  loading="lazy"
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
              ) : (
                <div className="rounded-2xl overflow-hidden shadow-2xl bg-white bg-opacity-10 backdrop-blur-sm p-8">
                    <div className={`aspect-video rounded-lg relative overflow-hidden ${
                      service.category === 'Installation' ? 'bg-gradient-to-br from-blue-500 to-blue-700' :
                      service.category === 'Rénovation énergétique' ? 'bg-gradient-to-br from-green-500 to-emerald-700' :
                      service.category === 'Gros œuvre' ? 'bg-gradient-to-br from-gray-600 to-gray-800' :
                      service.category === 'Finition' ? 'bg-gradient-to-br from-amber-500 to-orange-600' :
                      'bg-gradient-to-br from-[#ffd831] to-[#e6c100]'
                    } flex items-center justify-center`}>
                      <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
                        <div className="absolute bottom-0 right-0 w-80 h-80 bg-white rounded-full blur-3xl"></div>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                      </div>
                      <div className="text-white text-center z-10">
                        <div className="text-6xl font-bold mb-2">{service.title.charAt(0)}</div>
                        <div className="text-xl">{service.title}</div>
                      </div>
                    </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Description principale */}
            <div className="lg:col-span-2">
              <h2 className="text-4xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-2 h-12 bg-[#ffd831] rounded-full"></span>
                Description du Produit
              </h2>
              <div className="prose prose-lg max-w-none text-gray-300 leading-relaxed mb-8">
                <p className="text-xl mb-6">{service.description}</p>
              </div>
              
              {/* Badge de confiance */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="flex items-center gap-3 bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                  <svg className="w-8 h-8 text-[#ffd831]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <p className="text-white font-semibold">Qualité Garantie</p>
                    <p className="text-gray-400 text-sm">Produits certifiés</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                  <svg className="w-8 h-8 text-[#ffd831]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                    <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
                  </svg>
                  <div>
                    <p className="text-white font-semibold">Livraison Rapide</p>
                    <p className="text-gray-400 text-sm">Sous 48-72h</p>
                  </div>
                </div>
              </div>

              {realisations.length > 0 && (
                <div className="mt-12">
                  <h3 className="text-2xl font-bold text-white mb-3">Réalisations du produit</h3>
                  <p className="text-gray-300 mb-6">Visualisez des installations réelles pour inspirer votre projet.</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {realisations.slice(0, 6).map((img, idx) => (
                      <div
                        key={`${idx}-${img}`}
                        className="relative aspect-[4/3] overflow-hidden rounded-xl border border-gray-700 hover:border-[#ffd831] transition-all group"
                      >
                        <img
                          src={img}
                          alt={`Réalisation ${service.title} - ${idx + 1}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            {/* Sidebar avec CTA et infos */}
            <div className="lg:col-span-1 space-y-6">
              {/* Prix et CTA */}
              <div className="bg-gradient-to-br from-[#ffd831] to-[#f0c000] p-6 rounded-2xl shadow-2xl text-black">
                <p className="text-sm font-semibold mb-2">À partir de</p>
                <p className="text-4xl font-bold mb-4">{service.starting_price}{service.price_unit}</p>
                <button
                  onClick={() => {
                    const formElement = document.getElementById('lead-form');
                    formElement?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full bg-black text-white py-4 rounded-lg font-bold text-lg hover:bg-gray-900 transition-all shadow-lg mb-3"
                >
                  Demander un Devis Gratuit
                </button>
                <p className="text-sm text-center text-gray-900">✓ Sans engagement • Réponse sous 24h</p>
              </div>
              
              {/* Avantages rapides */}
              <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
                <h3 className="text-lg font-bold text-white mb-4">Pourquoi nous choisir ?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-gray-300">
                    <svg className="w-5 h-5 text-[#ffd831] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Stock disponible immédiatement</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-300">
                    <svg className="w-5 h-5 text-[#ffd831] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Conseil d'experts gratuit</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-300">
                    <svg className="w-5 h-5 text-[#ffd831] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Garantie fabricant incluse</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-300">
                    <svg className="w-5 h-5 text-[#ffd831] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Paiement sécurisé</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {(features.length > 0 || descriptionHighlights.length > 0) && (
        <section className="py-16 bg-gradient-to-b from-gray-900 to-gray-800 border-y border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
              <div>
                <h2 className="text-3xl font-bold text-white">Points forts & garanties</h2>
                <p className="text-gray-300 mt-2 max-w-2xl">
                  Des atouts concrets pour sécuriser votre investissement : qualité industrielle, équipements complets et accompagnement expert.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <div
                className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${
                  descriptionHighlights.length > 0 ? 'xl:col-span-2' : 'xl:col-span-3'
                }`}
              >
                {features.length > 0 ? (
                  features.map((feature) => (
                    <div
                      key={feature.id}
                      className="bg-gray-800/60 rounded-xl p-6 shadow-xl border border-gray-700 hover:border-[#ffd831] transition-all"
                    >
                      <div className="w-12 h-12 bg-[#ffd831] bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                        <CheckCircle className="text-[#ffd831]" size={24} />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                      {feature.description && (
                        <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="bg-gray-800/60 rounded-xl p-6 border border-gray-700 text-gray-300">
                    <p>Contactez-nous pour obtenir des conseils personnalisés sur ce produit.</p>
                  </div>
                )}
              </div>

              {descriptionHighlights.length > 0 && (
                <div className="bg-gray-800/60 rounded-2xl p-6 border border-gray-700">
                  <h3 className="text-xl font-semibold text-white mb-4">Caractéristiques techniques clés</h3>
                  <ul className="space-y-3">
                    {descriptionHighlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-300">
                        <CheckCircle className="text-[#ffd831] mt-1" size={18} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {processSteps.length > 0 && (
        <section className="py-16 bg-gradient-to-b from-gray-800 to-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-white mb-4">Notre Processus</h2>
            <p className="text-xl text-gray-300 mb-12">
              Un service rapide et efficace en {processSteps.length} étapes
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step) => (
                <div key={step.id} className="relative">
                  <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 text-white h-full border border-gray-700 hover:border-[#ffd831] transition-all">
                    <div className="w-12 h-12 bg-[#ffd831] rounded-full flex items-center justify-center mb-4 font-bold text-xl text-black shadow-lg">
                      {step.step_number}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{step.description}</p>
                  </div>
                  {step.step_number < processSteps.length && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-[#ffd831] transform -translate-y-1/2 z-10"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {testimonials.length > 0 && (
        <section className="py-16 bg-gradient-to-b from-black to-gray-900 border-y border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-white mb-4">Avis Clients</h2>
            <p className="text-xl text-gray-300 mb-12">
              Ce que nos clients disent de ce service
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="bg-gray-800/50 rounded-xl p-6 shadow-xl border border-gray-700 hover:border-[#ffd831] transition-all">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-[#ffd831] fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-200 mb-4 leading-relaxed italic">
                    "{testimonial.comment}"
                  </p>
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

      {relatedServices.length > 0 && (
        <section className="py-16 bg-gradient-to-b from-gray-900 to-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-white mb-4">Services Similaires</h2>
            <p className="text-xl text-gray-300 mb-12">
              Découvrez nos autres services dans la catégorie {service.category}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedServices.map((relatedService) => (
                <div
                  key={relatedService.id}
                  className="bg-gray-800/50 rounded-xl p-6 cursor-pointer border border-gray-700 hover:border-[#ffd831] hover:shadow-2xl transition-all"
                  onClick={() => onNavigate('service-detail', relatedService.slug)}
                >
                  <h3 className="text-xl font-bold text-white mb-2">{relatedService.title}</h3>
                    <p className="text-gray-300 mb-4 line-clamp-2">{relatedService.short_description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#ffd831] font-bold">
                      {relatedService.starting_price}{relatedService.price_unit}
                    </span>
                    <button className="text-white font-semibold hover:text-[#ffd831] transition-colors">
                      En savoir plus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="lead-form" className="py-16 bg-gradient-to-b from-black to-gray-900 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LeadForm serviceId={service.id} serviceName={service.title} />
        </div>
      </section>
    </div>
  );
}
