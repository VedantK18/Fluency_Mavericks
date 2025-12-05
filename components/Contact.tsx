import React from 'react';
import { Phone } from 'lucide-react';
import { PHONE_NUMBER, DISPLAY_PHONE } from '../types';
import WhatsAppIcon from './WhatsAppIcon';

const Contact: React.FC = () => {
  const whatsappMessage = "I need more details about classes";
  const whatsappLink = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section id="contact" className="py-20 bg-slate-900 dark:bg-slate-950 text-white relative overflow-hidden transition-colors duration-300">
       {/* Texture Overlay Simulation */}
       <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)' , backgroundSize: '40px 40px'}}></div>
      
      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Speak with Confidence?</h2>
        <p className="text-slate-300 mb-10 text-lg">Join the Soken English Classes family today. Don't let language be a barrier to your success.</p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <a href={`tel:${PHONE_NUMBER}`} className="flex items-center gap-3 px-8 py-4 bg-blue-600 rounded-full text-lg font-semibold hover:bg-blue-500 transition-colors">
            <Phone className="h-5 w-5" />
            Call: {DISPLAY_PHONE.replace('+91 ', '')}
          </a>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-8 py-4 bg-green-500 rounded-full text-lg font-semibold hover:bg-green-400 transition-colors text-white">
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;