import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PHONE_NUMBER } from '../types';
import WhatsAppIcon from './WhatsAppIcon';

const Hero: React.FC = () => {
  const whatsappMessage = "I need more details about classes";
  const whatsappLink = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section id="program" className="relative pt-28 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-white dark:bg-slate-950 flex flex-col justify-center min-h-[80vh]">
      
      {/* Background Texture - Dot Pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] bg-[radial-gradient(#0f172a_1px,transparent_1px)] dark:bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px]"></div>
      </div>

      {/* Animated Background Blobs */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200 dark:bg-blue-500/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-200 dark:bg-purple-500/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 animate-blob" style={{ animationDelay: '2s' }}></div>
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-indigo-200 dark:bg-indigo-500/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 animate-blob" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <div 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-base font-semibold mb-8 shadow-sm opacity-0 animate-fade-in"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
          </span>
          Online Live Sessions
        </div>
        
        <h1 
          className="text-6xl md:text-8xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-8 opacity-0 animate-slide-up"
          style={{ animationDelay: '0.1s' }}
        >
          FLUENCY MAVERICKS <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">2.0</span>
        </h1>
        
        <p 
          className="text-2xl md:text-3xl text-slate-600 dark:text-slate-300 max-w-5xl mx-auto mb-12 leading-relaxed opacity-0 animate-slide-up"
          style={{ animationDelay: '0.2s' }}
        >
          Join the movement and speak English with confidence.<br className="hidden lg:block" />
        </p>
        
        <div 
          className="flex flex-col sm:flex-row justify-center gap-6 opacity-0 animate-slide-up"
          style={{ animationDelay: '0.3s' }}
        >
          <a 
            href="#pricing" 
            className="inline-flex justify-center items-center px-10 py-5 text-xl font-bold rounded-full text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 transition-all hover:scale-105 active:scale-95 ring-offset-2 focus:ring-2 focus:ring-blue-500 shadow-lg hover:shadow-blue-500/25"
          >
            View Batches
            <ArrowRight className="ml-3 h-6 w-6" />
          </a>
          <a 
            href={whatsappLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex justify-center items-center px-10 py-5 text-xl font-bold rounded-full text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all hover:scale-105 active:scale-95 shadow-md"
          >
            <WhatsAppIcon className="mr-3 h-6 w-6 text-green-500" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;