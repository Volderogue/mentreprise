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
    { label: 'Services', page: 'services' },
    { label: 'À Propos', page: 'about' },
    { label: 'Contact', page: 'contact' },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="bg-[#1e3a5f] text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-end items-center gap-6 text-sm">
            <a href="tel:+33771453713" className="flex items-center gap-2 hover:text-[#f9a825] transition-colors">
              <Phone size={16} />
              <span>+33 7 71 45 37 13</span>
            </a>
            <a href="mailto:maxytravaux@gmail.com" className="flex items-center gap-2 hover:text-[#f9a825] transition-colors">
              <Mail size={16} />
              <span>maxytravaux@gmail.com</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 group"
          >
            <div className="text-3xl font-bold">
              <span className="text-[#f9a825]">MAXY</span>
              <span className="text-[#1e3a5f]"> Travaux</span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className={`text-base font-medium transition-colors relative py-2 ${
                  currentPage === item.page
                    ? 'text-[#f9a825]'
                    : 'text-gray-700 hover:text-[#f9a825]'
                }`}
              >
                {item.label}
                {currentPage === item.page && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#f9a825]" />
                )}
              </button>
            ))}
          </nav>

          <button
            onClick={() => onNavigate('contact')}
            className="hidden md:block bg-[#f9a825] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#f57c00] transition-all shadow-md hover:shadow-lg"
          >
            Devis Gratuit
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-700"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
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
                    ? 'bg-[#f9a825] text-white'
                    : 'text-gray-700 hover:bg-gray-100'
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
              className="block w-full bg-[#1e3a5f] text-white px-4 py-3 rounded-lg font-semibold hover:bg-[#2d5a8f] transition-colors"
            >
              Devis Gratuit
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
