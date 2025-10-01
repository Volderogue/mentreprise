import { useState } from 'react';
import { Send } from 'lucide-react';
import { supabase, type Lead } from '../lib/supabase';

type LeadFormProps = {
  serviceId?: string;
  serviceName?: string;
};

export default function LeadForm({ serviceId, serviceName }: LeadFormProps) {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    contact_preference: 'phone' as 'email' | 'phone',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const leadData: Lead = {
      ...formData,
      service_id: serviceId,
    };

    const { error: submitError } = await supabase
      .from('leads')
      .insert([leadData]);

    setLoading(false);

    if (submitError) {
      setError('Une erreur est survenue. Veuillez réessayer.');
      return;
    }

    setSuccess(true);
    setFormData({
      first_name: '',
      last_name: '',
      email: '',
      phone: '',
      company: '',
      message: '',
      contact_preference: 'phone',
    });

    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 md:p-12 shadow-lg">
      <div className="max-w-3xl mx-auto">
        <h3 className="text-3xl font-bold text-gray-900 mb-3">
          Une question ? Un projet ?
        </h3>
        <p className="text-gray-600 mb-8">
          {serviceName
            ? `Intéressé par notre service de ${serviceName.toLowerCase()} ? Contactez-nous pour un devis gratuit et personnalisé.`
            : 'Nos équipes de professionnels sont à votre disposition pour vous accompagner dans vos projets.'}
        </p>

        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
            Merci pour votre demande ! Nous vous contacterons dans les plus brefs délais.
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="first_name" className="block text-sm font-semibold text-gray-700 mb-2">
                Prénom *
              </label>
              <input
                type="text"
                id="first_name"
                required
                value={formData.first_name}
                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f9a825] focus:border-transparent transition-shadow"
              />
            </div>

            <div>
              <label htmlFor="last_name" className="block text-sm font-semibold text-gray-700 mb-2">
                Nom *
              </label>
              <input
                type="text"
                id="last_name"
                required
                value={formData.last_name}
                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f9a825] focus:border-transparent transition-shadow"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                E-mail professionnel *
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f9a825] focus:border-transparent transition-shadow"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                Numéro de téléphone *
              </label>
              <input
                type="tel"
                id="phone"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f9a825] focus:border-transparent transition-shadow"
              />
            </div>
          </div>

          <div>
            <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">
              Société
            </label>
            <input
              type="text"
              id="company"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f9a825] focus:border-transparent transition-shadow"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Je souhaite
            </label>
            <div className="flex gap-6">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="contact_preference"
                  value="phone"
                  checked={formData.contact_preference === 'phone'}
                  onChange={(e) => setFormData({ ...formData, contact_preference: e.target.value as 'phone' })}
                  className="w-4 h-4 text-[#f9a825] focus:ring-[#f9a825]"
                />
                <span className="ml-2 text-gray-700">Être rappelé</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="contact_preference"
                  value="email"
                  checked={formData.contact_preference === 'email'}
                  onChange={(e) => setFormData({ ...formData, contact_preference: e.target.value as 'email' })}
                  className="w-4 h-4 text-[#f9a825] focus:ring-[#f9a825]"
                />
                <span className="ml-2 text-gray-700">Recevoir un devis</span>
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
              Message (facultatif)
            </label>
            <textarea
              id="message"
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f9a825] focus:border-transparent transition-shadow resize-none"
              placeholder="Décrivez votre projet..."
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#f9a825] text-white py-4 rounded-lg font-bold text-lg hover:bg-[#f57c00] transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              'Envoi en cours...'
            ) : (
              <>
                <Send size={20} />
                Envoyer le formulaire
              </>
            )}
          </button>

          <p className="text-xs text-gray-500 text-center leading-relaxed">
            Ces informations font l'objet d'un traitement informatisé par MAXY Travaux, destiné à répondre et assurer
            le suivi de votre demande, et seront conservées durant le temps nécessaire pour y répondre. Conformément à
            la réglementation informatique et libertés, vous bénéficiez d'un droit d'accès et de rectification.
          </p>
        </form>
      </div>
    </div>
  );
}
