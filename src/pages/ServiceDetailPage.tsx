import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle, Star } from 'lucide-react';
import { supabase, type Service, type ServiceFeature, type ServiceProcessStep, type Testimonial } from '../lib/supabase';
import LeadForm from '../components/LeadForm';

type ServiceDetailPageProps = {
  serviceSlug: string;
  onNavigate: (page: string, serviceSlug?: string) => void;
};

export default function ServiceDetailPage({ serviceSlug, onNavigate }: ServiceDetailPageProps) {
  const [service, setService] = useState<Service | null>(null);
  const [features, setFeatures] = useState<ServiceFeature[]>([]);
  const [processSteps, setProcessSteps] = useState<ServiceProcessStep[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [relatedServices, setRelatedServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServiceData = async () => {
      setLoading(true);

      const { data: serviceData } = await supabase
        .from('services')
        .select('*')
        .eq('slug', serviceSlug)
        .maybeSingle();

      if (!serviceData) {
        setLoading(false);
        return;
      }

      setService(serviceData);

      const [featuresRes, stepsRes, testimonialsRes, relatedRes] = await Promise.all([
        supabase
          .from('service_features')
          .select('*')
          .eq('service_id', serviceData.id)
          .order('order_index'),
        supabase
          .from('service_process_steps')
          .select('*')
          .eq('service_id', serviceData.id)
          .order('step_number'),
        supabase
          .from('testimonials')
          .select('*')
          .eq('service_id', serviceData.id)
          .limit(3),
        supabase
          .from('services')
          .select('*')
          .eq('category', serviceData.category)
          .neq('id', serviceData.id)
          .limit(3),
      ]);

      if (featuresRes.data) setFeatures(featuresRes.data);
      if (stepsRes.data) setProcessSteps(stepsRes.data);
      if (testimonialsRes.data) setTestimonials(testimonialsRes.data);
      if (relatedRes.data) setRelatedServices(relatedRes.data);

      setLoading(false);
    };

    fetchServiceData();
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

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => onNavigate('services')}
            className="flex items-center gap-2 text-white hover:text-[#f9a825] transition-colors mb-6"
          >
            <ArrowLeft size={20} />
            Retour aux services
          </button>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-block px-3 py-1 bg-[#f9a825] text-white text-sm font-semibold rounded-full mb-4">
                {service.category}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{service.title}</h1>
              {service.subtitle && (
                <p className="text-xl text-gray-200 mb-6">{service.subtitle}</p>
              )}
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-[#f9a825] font-bold text-4xl">
                  {service.starting_price}{service.price_unit}
                </span>
                <span className="text-gray-300">À partir de</span>
              </div>
              <button
                onClick={() => {
                  const formElement = document.getElementById('lead-form');
                  formElement?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-[#f9a825] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#f57c00] transition-all shadow-lg"
              >
                Demander un Devis Gratuit
              </button>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl bg-white bg-opacity-10 backdrop-blur-sm p-8">
                <div className="aspect-video bg-gradient-to-br from-[#f9a825] to-[#f57c00] rounded-lg flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="text-6xl font-bold mb-2">{service.title.charAt(0)}</div>
                    <div className="text-xl">{service.title}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Description du Service</h2>
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
            <p className="text-xl mb-6">{service.description}</p>
          </div>
        </div>
      </section>

      {features.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Points Forts</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature) => (
                <div key={feature.id} className="bg-white rounded-xl p-6 shadow-md">
                  <div className="w-12 h-12 bg-[#f9a825] bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
                    <CheckCircle className="text-[#f9a825]" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  {feature.description && (
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {processSteps.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Notre Processus</h2>
            <p className="text-xl text-gray-600 mb-12">
              Un service rapide et efficace en {processSteps.length} étapes
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step) => (
                <div key={step.id} className="relative">
                  <div className="bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f] rounded-xl p-6 text-white h-full">
                    <div className="w-12 h-12 bg-[#f9a825] rounded-full flex items-center justify-center mb-4 font-bold text-xl">
                      {step.step_number}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-gray-200 leading-relaxed">{step.description}</p>
                  </div>
                  {step.step_number < processSteps.length && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-[#f9a825] transform -translate-y-1/2 z-10"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {testimonials.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Avis Clients</h2>
            <p className="text-xl text-gray-600 mb-12">
              Ce que nos clients disent de ce service
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-[#f9a825] fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed italic">
                    "{testimonial.comment}"
                  </p>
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

      {relatedServices.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Services Similaires</h2>
            <p className="text-xl text-gray-600 mb-12">
              Découvrez nos autres services dans la catégorie {service.category}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedServices.map((relatedService) => (
                <div
                  key={relatedService.id}
                  className="bg-gray-50 rounded-xl p-6 cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => onNavigate('service-detail', relatedService.slug)}
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{relatedService.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{relatedService.short_description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#f9a825] font-bold">
                      {relatedService.starting_price}{relatedService.price_unit}
                    </span>
                    <button className="text-[#1e3a5f] font-semibold hover:underline">
                      En savoir plus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="lead-form" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LeadForm serviceId={service.id} serviceName={service.title} />
        </div>
      </section>
    </div>
  );
}
