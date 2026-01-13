import { Menu, X, Phone, Mail } from 'lucide-react';
import { useState } from 'react';

type HeaderProps = {
  currentPage: string;
  onNavigate: (page: string, serviceSlug?: string) => void;
};

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Accueil', page: 'home' },
    { label: 'Produits', page: 'services' },
    { label: 'Réalisations', page: 'realisations' },
    { label: 'À Propos', page: 'about' },
    { label: 'Contact', page: 'contact' },
  ];

  return (
    <header className="bg-gray-900 shadow-2xl shadow-black/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 py-5">
          <div className="flex items-center justify-between">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 group"
            >
              <div className="text-3xl font-bold">
                <span className="text-[#ffd831]">M.</span>
                <span className="text-white"> Entreprise</span>
              </div>
            </button>

            <div className="hidden md:flex items-center gap-6 text-sm text-gray-300">
              <a href="tel:+68900000000" className="flex items-center gap-2 hover:text-[#ffd831] transition-colors">
                <Phone size={16} />
                <span>+689 00 00 00 00</span>
              </a>
              <a href="mailto:contact@mentreprise.com" className="flex items-center gap-2 hover:text-[#ffd831] transition-colors">
                <Mail size={16} />
                <span>contact@mentreprise.com</span>
              </a>
            </div>

            <div className="flex items-center gap-3 md:hidden">
              <a
                href="tel:+68900000000"
                className="text-gray-300 hover:text-[#ffd831] transition-colors"
                aria-label="Appeler M. Entreprise"
              >
                <Phone size={22} />
              </a>
              <button
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="text-gray-300 hover:text-[#ffd831] transition-colors"
                aria-label="Ouvrir le menu"
              >
                {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <nav className="hidden md:flex items-center gap-8 flex-wrap">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => onNavigate(item.page)}
                  className={`text-base font-medium transition-colors relative py-2 ${
                    currentPage === item.page
                      ? 'text-[#ffd831]'
                      : 'text-gray-300 hover:text-[#ffd831]'
                  }`}
                >
                  {item.label}
                  {currentPage === item.page && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#ffd831] shadow-lg shadow-[#ffd831]/50" />
                  )}
                </button>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={() => onNavigate('contact')}
                className="bg-[#ffd831] text-black px-6 py-3 rounded-lg font-semibold hover:bg-[#e6c100] transition-all shadow-lg shadow-[#ffd831]/30 hover:shadow-xl hover:shadow-[#ffd831]/40"
              >
                Demander un devis
              </button>
            </div>

            <button
              onClick={() => onNavigate('contact')}
              className="md:hidden bg-[#ffd831] text-black px-5 py-2.5 rounded-lg font-semibold hover:bg-[#e6c100] transition-all shadow-lg shadow-[#ffd831]/30"
            >
              Devis
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700">
          <div className="px-4 py-3 border-b border-gray-700 text-sm text-gray-300 space-y-2">
            <a href="tel:+68900000000" className="flex items-center gap-2">
              <Phone size={18} className="text-[#ffd831]" />
              <span>+689 00 00 00 00</span>
            </a>
            <a href="mailto:contact@mentreprise.com" className="flex items-center gap-2">
              <Mail size={18} className="text-[#ffd831]" />
              <span>contact@mentreprise.com</span>
            </a>
          </div>
          <nav className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => {
                  onNavigate(item.page);
                  setMobileMenuOpen(false);
                }}
              className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${
                  currentPage === item.page
                    ? 'bg-[#ffd831] text-black shadow-lg'
                    : 'text-gray-300 hover:bg-gray-700 border border-gray-700'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                onNavigate('contact');
                setMobileMenuOpen(false);
              }}
              className="block w-full bg-[#ffd831] text-black px-4 py-3 rounded-lg font-semibold hover:bg-[#e6c100] transition-colors shadow-lg"
            >
              Devis Gratuit
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
