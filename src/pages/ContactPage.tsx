import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import LeadForm from '../components/LeadForm';
import { loadContent, type SiteContent } from '../lib/content';

export default function ContactPage() {
  const [content, setContent] = useState<SiteContent | null>(null);

  useEffect(() => {
    loadContent().then(setContent).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{content?.contact.title || 'Contactez-Nous'}</h1>
          <p className="text-xl text-gray-200 max-w-3xl">
            {content?.contact.subtitle || 'Nous sommes à votre écoute pour tous vos projets de travaux'}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-[#f9a825] bg-opacity-10 rounded-full mb-4">
                <Phone className="text-[#f9a825]" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{content?.contact.info.phone.title || 'Téléphone'}</h3>
              <p className="text-gray-600 mb-4">
                {content?.contact.info.phone.description || 'Appelez-nous directement pour une intervention rapide'}
              </p>
              <a
                href={`tel:${content?.contact.info.phone.number || '+33771453713'}`}
                className="text-[#f9a825] font-semibold text-lg hover:underline"
              >
                {content?.contact.info.phone.number || '+33 7 71 45 37 13'}
              </a>
              <p className="text-sm text-gray-500 mt-2">{content?.contact.info.phone.availability || 'Disponible 7j/7'}</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-[#f9a825] bg-opacity-10 rounded-full mb-4">
                <Mail className="text-[#f9a825]" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{content?.contact.info.email.title || 'Email'}</h3>
              <p className="text-gray-600 mb-4">
                {content?.contact.info.email.description || 'Envoyez-nous un email pour toute demande d\'information'}
              </p>
              <a
                href={`mailto:${content?.contact.info.email.address || 'maxytravaux@gmail.com'}`}
                className="text-[#f9a825] font-semibold hover:underline break-all"
              >
                {content?.contact.info.email.address || 'maxytravaux@gmail.com'}
              </a>
              <p className="text-sm text-gray-500 mt-2">{content?.contact.info.email.response || 'Réponse sous 24h'}</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-[#f9a825] bg-opacity-10 rounded-full mb-4">
                <MapPin className="text-[#f9a825]" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{content?.contact.info.location.title || 'Zone d\'Intervention'}</h3>
              <p className="text-gray-600 mb-4">
                {content?.contact.info.location.description || 'Nous intervenons dans toute l\'Île-de-France'}
              </p>
              <p className="text-[#1e3a5f] font-semibold text-lg">
                {content?.contact.info.location.area || 'Paris et région parisienne'}
              </p>
              <p className="text-sm text-gray-500 mt-2">{content?.contact.info.location.note || 'Déplacement gratuit'}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-md mb-16">
            <div className="flex items-start gap-4">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-[#f9a825] bg-opacity-10 rounded-full flex-shrink-0">
                <Clock className="text-[#f9a825]" size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{content?.contact.hours.title || 'Horaires d\'Ouverture'}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                  <div>
                    <p className="font-semibold mb-2">{content?.contact.hours.weekdays || 'Lundi - Vendredi'}</p>
                    <p>{content?.contact.hours.weekdaysHours || '8h00 - 19h00'}</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-2">{content?.contact.hours.weekends || 'Samedi - Dimanche'}</p>
                    <p>{content?.contact.hours.weekendsHours || '9h00 - 18h00'}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-4">
                  {content?.contact.hours.emergency || 'Service d\'urgence disponible 24h/24 pour les interventions urgentes (fuites, pannes électriques, etc.)'}
                </p>
              </div>
            </div>
          </div>

          <div>
            <LeadForm />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{content?.contact.process.title || 'Comment Ça Marche ?'}</h2>
            <p className="text-xl text-gray-600">
              {content?.contact.process.subtitle || 'Un processus simple et efficace pour vos travaux'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(content?.contact.process.steps || [
              {
                number: 1,
                title: "Contact",
                description: "Remplissez le formulaire ou appelez-nous. Nous répondons rapidement à toutes les demandes."
              },
              {
                number: 2,
                title: "Devis",
                description: "Nous évaluons votre projet et vous proposons un devis détaillé gratuit sous 48h."
              },
              {
                number: 3,
                title: "Réalisation",
                description: "Nos artisans interviennent aux dates convenues et réalisent vos travaux avec soin."
              }
            ]).map((step) => (
              <div key={step.number} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#f9a825] rounded-full text-white font-bold text-2xl mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
