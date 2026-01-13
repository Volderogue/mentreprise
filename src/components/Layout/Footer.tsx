import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

type FooterProps = {
  onNavigate: (page: string) => void;
};

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const services = [
    'Conteneurs Préfabriqués',
    'Luminaires solaires',
    'Smarts LEDs',
    'Divers produits de construction',
  ];

  return (
    <footer className="bg-black border-t border-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-[#ffd831]">M.</span> Entreprise
            </h3>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Fabricant de conteneurs préfabriqués et fournisseur d'éclairages solaires et matériels.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-[#ffd831] transition-colors hover:scale-110">
                <Facebook size={22} />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#ffd831] transition-colors hover:scale-110">
                <Instagram size={22} />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#ffd831] transition-colors hover:scale-110">
                <Linkedin size={22} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#ffd831]">Nos Produits</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => onNavigate('services')}
                    className="text-gray-400 hover:text-[#ffd831] transition-colors text-sm hover:translate-x-1 inline-block"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#ffd831]">Liens Rapides</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="text-gray-400 hover:text-[#ffd831] transition-colors text-sm hover:translate-x-1 inline-block"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-gray-400 hover:text-[#ffd831] transition-colors text-sm hover:translate-x-1 inline-block"
                >
                  Produits
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="text-gray-400 hover:text-[#ffd831] transition-colors text-sm hover:translate-x-1 inline-block"
                >
                  À Propos
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="text-gray-400 hover:text-[#ffd831] transition-colors text-sm hover:translate-x-1 inline-block"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#ffd831]">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone size={18} className="mt-1 flex-shrink-0 text-[#ffd831]" />
                <a href="tel:+68900000000" className="text-gray-400 hover:text-[#ffd831] transition-colors text-sm">
                  +689 00 00 00 00
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-1 flex-shrink-0 text-[#ffd831]" />
                <a href="mailto:contact@mentreprise.com" className="text-gray-400 hover:text-[#ffd831] transition-colors text-sm">
                  contact@mentreprise.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-[#ffd831]" />
                <span className="text-gray-400 text-sm">
                  France / Pacifique
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          <p>© {currentYear} M.Entreprise. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
