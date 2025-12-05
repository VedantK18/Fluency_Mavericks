import React from 'react';
import { Award, Mic2 } from 'lucide-react';

const Instructor: React.FC = () => {
  return (
    <section id="instructor" className="py-20 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 dark:bg-slate-900 rounded-3xl p-8 md:p-12 shadow-2xl overflow-hidden relative group border border-slate-800">
          
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-blue-600 rounded-full opacity-20 blur-3xl group-hover:opacity-30 transition-opacity duration-700"></div>
          <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-purple-600 rounded-full opacity-20 blur-3xl group-hover:opacity-30 transition-opacity duration-700"></div>

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
            
            {/* Instructor Avatar - Initials KS */}
            <div className="w-32 h-32 md:w-48 md:h-48 rounded-full shrink-0 shadow-2xl border-4 border-slate-800 overflow-hidden relative group-hover:scale-105 transition-transform duration-500 bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20"></div>
              <span className="relative z-10 text-4xl md:text-6xl font-bold text-slate-200 tracking-wider font-sans">KS</span>
            </div>
            
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold text-white mb-2">Krishna Sharma</h2>
              <p className="text-blue-400 font-semibold mb-6 uppercase tracking-wider text-sm">Head Instructor</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3 bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 hover:bg-slate-800 transition-colors">
                  <div className="p-2 bg-slate-800 rounded-lg shrink-0">
                    <Award className="text-yellow-400 h-6 w-6" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-white font-medium">Ex–British Council</h4>
                    <p className="text-slate-400 text-sm">Assistant Professor</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 hover:bg-slate-800 transition-colors">
                  <div className="p-2 bg-slate-800 rounded-lg shrink-0">
                    <Mic2 className="text-blue-400 h-6 w-6" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-white font-medium">Delhi Speech Awardee</h4>
                    <p className="text-slate-400 text-sm">English Speech Competition</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Instructor;