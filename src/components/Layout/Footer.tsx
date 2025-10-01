import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

type FooterProps = {
  onNavigate: (page: string) => void;
};

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const services = [
    'Plomberie',
    'Électricité',
    'Revêtements Sols et Murs',
    'Maçonnerie',
    'Peinture Intérieure',
    'Isolation Thermique',
  ];

  return (
    <footer className="bg-[#1e3a5f] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-[#f9a825]">MAXY</span> Travaux
            </h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Votre partenaire de confiance pour tous vos travaux de construction et rénovation.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-300 hover:text-[#f9a825] transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-[#f9a825] transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-[#f9a825] transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#f9a825]">Nos Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => onNavigate('services')}
                    className="text-gray-300 hover:text-[#f9a825] transition-colors text-sm"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#f9a825]">Liens Rapides</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="text-gray-300 hover:text-[#f9a825] transition-colors text-sm"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-gray-300 hover:text-[#f9a825] transition-colors text-sm"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="text-gray-300 hover:text-[#f9a825] transition-colors text-sm"
                >
                  À Propos
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="text-gray-300 hover:text-[#f9a825] transition-colors text-sm"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#f9a825]">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone size={18} className="mt-1 flex-shrink-0 text-[#f9a825]" />
                <a href="tel:+33771453713" className="text-gray-300 hover:text-[#f9a825] transition-colors text-sm">
                  +33 7 71 45 37 13
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-1 flex-shrink-0 text-[#f9a825]" />
                <a href="mailto:maxytravaux@gmail.com" className="text-gray-300 hover:text-[#f9a825] transition-colors text-sm">
                  maxytravaux@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-[#f9a825]" />
                <span className="text-gray-300 text-sm">
                  Île-de-France
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>© {currentYear} MAXY Travaux. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
