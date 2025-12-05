import React from 'react';
import { CheckCircle2, Clock, Plus, AlertCircle, Sparkles } from 'lucide-react';
import { BATCHES } from '../constants';
import { PHONE_NUMBER } from '../types';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Choose Your Path</h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">Select the batch that fits your learning goals.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          {BATCHES.map((batch) => {
            const currentPrice = batch.originalPrice;
            
            // Logic for visual theme
            const isBlueTheme = batch.colorTheme === 'blue';
            // Button Styles:
            // Blue theme (Bravo) gets the primary blue button.
            // Slate theme (Alpha) gets the light gray button.
            const btnBg = isBlueTheme 
              ? 'bg-blue-600 hover:bg-blue-700 text-white' 
              : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white';
            
            // Badge Styles:
            const badgeBg = 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300';
            
            // Border Styles:
            const borderColor = isBlueTheme 
              ? 'border-blue-500 dark:border-blue-500' 
              : 'border-slate-200 dark:border-slate-700';

            // Price Colors:
            const priceColor = 'text-slate-900 dark:text-white';
            
            // Duration Box:
            const durationBoxClass = isBlueTheme
                ? 'bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/30'
                : 'bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700';

            const messageText = `I need more details about classes. I am interested in ${batch.name}.`;
            const whatsappLink = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(messageText)}`;

            // Formatting the button text to look nicer (Alpha vs ALPHA)
            const buttonTextName = batch.name.replace(' Batch', '');

            return (
              <div 
                key={batch.name}
                className={`bg-white dark:bg-slate-900 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 relative flex flex-col ${batch.isRecommended ? `border-2 ${borderColor} transform md:-translate-y-4` : `border ${borderColor}`}`}
              >
                {batch.isRecommended && (
                  <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg z-10">RECOMMENDED</div>
                )}

                <div className="p-8 flex-grow">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{batch.name}</h3>
                    <span className={`px-3 py-1 ${badgeBg} text-xs font-bold rounded-full uppercase`}>
                      {batch.isRecommended ? 'Advanced' : 'Essential'}
                    </span>
                  </div>
                  
                  <div className="flex items-baseline mb-8">
                    <span className={`text-5xl font-extrabold ${priceColor}`}>₹{currentPrice}</span>
                    <span className="text-slate-500 dark:text-slate-400 ml-2">/ course</span>
                  </div>

                  <div className={`flex items-center gap-2 mb-6 text-slate-700 dark:text-slate-300 p-3 rounded-lg ${durationBoxClass}`}>
                    <Clock className={`h-5 w-5 ${isBlueTheme ? 'text-blue-500' : 'text-blue-500'}`} />
                    <span className="font-semibold">Duration: {batch.duration}</span>
                  </div>

                  {batch.isRecommended && (
                    <div className="mb-4 text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide flex items-center gap-1">
                      <Sparkles className="h-4 w-4" />
                      Includes all Alpha perks, plus:
                    </div>
                  )}

                  <ul className="space-y-4 text-left">
                    {batch.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        {batch.isRecommended ? (
                          <div className="mt-1 bg-blue-100 dark:bg-blue-900/50 p-1 rounded-full">
                            <Plus className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                          </div>
                        ) : (
                          <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                        )}
                        <span className="text-slate-700 dark:text-slate-300 font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="p-8 pt-0 mt-auto">
                  <a 
                    href={whatsappLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={`block w-full text-center py-4 px-6 rounded-xl font-bold transition-colors ${btnBg}`}
                  >
                    Enroll in {buttonTextName}
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-red-500 dark:text-red-400 font-semibold animate-pulse flex items-center justify-center gap-2">
            <AlertCircle className="h-4 w-4" />
            Limited Seats Available
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;