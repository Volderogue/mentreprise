import { useEffect, useState } from 'react';
import { Award, Shield, Users, Wrench } from 'lucide-react';
import { loadContent, type SiteContent } from '../lib/content';
import heroImage from '../assets/hero-image.jpg';

type AboutPageProps = {
  onNavigate: (page: string) => void;
};

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const [content, setContent] = useState<SiteContent | null>(null);
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    loadContent().then(setContent).catch(() => {});
  }, []);
  return (
    <div className="min-h-screen bg-black">
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-16 overflow-hidden">
        {/* Image de fond du header */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/realisations/composite/wpc-01.jpg" 
            alt="\u00c0 Propos"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/75 to-black/85"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{content?.about.title || "À Propos de M.Entreprise"}</h1>
          <p className="text-xl text-gray-300 max-w-3xl">{content?.about.tagline || "Fabrication de conteneurs préfabriqués et solutions d'éclairage"}</p>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">{content?.about.history.title || "Notre Histoire"}</h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                {(content?.about.history.paragraphs || [
                  "MAXY Travaux est une entreprise du bâtiment spécialisée dans la réalisation de travaux de qualité pour les particuliers et les professionnels. Forte d'une expertise reconnue, notre équipe d'artisans qualifiés intervient sur tous types de chantiers.",
                  "Notre mission est de vous accompagner dans tous vos projets, de la simple réparation à la rénovation complète, en passant par les travaux neufs. Nous mettons un point d'honneur à garantir la satisfaction de nos clients à travers un travail soigné, des délais respectés et des tarifs transparents.",
                  "Que ce soit pour de la plomberie, de l'électricité, des revêtements de sols et murs, de la maçonnerie, de la peinture ou de l'isolation thermique, nous disposons des compétences et de l'expérience nécessaires pour mener à bien votre projet."
                ]).map((paragraph, index) => (
                  <p key={index} className="text-lg">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <div>
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-700">
                <img
                  src={content?.about.image || heroImage}
                  alt="M.Entreprise"
                  className="w-full h-auto opacity-90"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-gray-900 to-gray-800 border-y border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">{content?.about.values.title || "Nos Valeurs"}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {(content?.about.values.items || [
              {
                title: "Excellence",
                description: "Nous visons l'excellence dans chaque projet, en utilisant des matériaux de qualité et des techniques professionnelles."
              },
              {
                title: "Confiance",
                description: "La transparence et l'honnêteté sont au cœur de notre relation avec nos clients. Devis clairs et sans surprise."
              },
              {
                title: "Proximité",
                description: "À l'écoute de vos besoins, nous vous accompagnons personnellement tout au long de votre projet."
              },
              {
                title: "Expertise",
                description: "Une équipe d'artisans qualifiés et expérimentés, formés aux dernières techniques du bâtiment."
              }
            ]).map((value, index) => {
              const icons = [Award, Shield, Users, Wrench];
              const IconComponent = icons[index] || Award;
              return (
                <div key={index} className="bg-gray-800/50 rounded-xl p-8 text-center shadow-xl border border-gray-700 hover:border-[#ffd831] transition-all">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-[#ffd831] bg-opacity-20 rounded-full mb-4">
                    <IconComponent className="text-[#ffd831]" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-gray-300 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-gray-800 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">
            {content?.about.whyChooseUs.title || "Pourquoi Nous Choisir ?"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {(content?.about.whyChooseUs.items || [
              {
                number: 1,
                title: "Devis Gratuit et Transparent",
                description: "Nous vous proposons un devis détaillé gratuit, sans engagement, avec des tarifs clairs et compétitifs."
              },
              {
                number: 2,
                title: "Artisans Qualifiés",
                description: "Tous nos artisans sont qualifiés, expérimentés et régulièrement formés aux nouvelles techniques."
              },
              {
                number: 3,
                title: "Garantie des Travaux",
                description: "Tous nos travaux sont garantis. Nous nous engageons sur la qualité de nos prestations."
              },
              {
                number: 4,
                title: "Disponibilité 7j/7",
                description: "Notre équipe est disponible 7 jours sur 7 pour répondre à vos demandes et gérer les urgences."
              },
              {
                number: 5,
                title: "Respect des Délais",
                description: "Nous planifions soigneusement chaque chantier pour respecter les délais convenus."
              },
              {
                number: 6,
                title: "Nettoyage du Chantier",
                description: "À la fin de chaque intervention, nous nettoyons le chantier et évacuons les gravats."
              }
            ]).map((item) => (
              <div key={item.number} className="flex gap-4 bg-gray-800/50 p-6 rounded-lg border border-gray-700 hover:border-[#ffd831] transition-all">
                <div className="flex-shrink-0 w-12 h-12 bg-[#ffd831] rounded-lg flex items-center justify-center text-black font-bold text-xl shadow-lg">
                  {item.number}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-[#ffd831] via-[#f0c000] to-[#d4a000] text-black relative overflow-hidden border-t border-gray-800">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-black rounded-full filter blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {content?.aboutPage.cta.title || "Un besoin spécifique ?"}
          </h2>
          <p className="text-xl mb-8 text-gray-900">
            {content?.aboutPage.cta.subtitle || "Nous fabriquons sur mesure et fournissons à la demande"}
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-black text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-900 transition-all shadow-2xl"
          >
            {content?.aboutPage.cta.button || "Demander un devis"}
          </button>
        </div>
      </section>
    </div>
  );
}
