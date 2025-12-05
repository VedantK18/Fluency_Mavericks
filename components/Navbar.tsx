import React, { useState, useEffect } from 'react';
import { Plus, X, Sun, Moon, ArrowRight } from 'lucide-react';
import { PHONE_NUMBER } from '../types';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  // Default to light theme on first visit.
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      if (localStorage.getItem('theme') === 'dark') {
        return 'dark';
      }
    }
    return 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const navLinks = [
    { name: 'Program', href: '#program' },
    { name: 'Instructor', href: '#instructor' },
    { name: 'Batches', href: '#pricing' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const whatsappMessage = "I need more details about classes";
  const whatsappLink = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <>
      {/* Floating Pill Navbar Container - Centered */}
      <div className="absolute top-6 left-0 right-0 z-50 flex justify-center px-4">
        {/* Changed w-full/max-w to w-fit to wrap content centrally */}
        {/* Removed border classes to create a cleaner glass look */}
        <nav className="w-fit bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-full shadow-lg transition-all duration-300 px-4 py-2 flex items-center justify-center gap-6 md:gap-8">
          
          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8 pl-2">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-semibold text-base transition-colors"
              >
                {link.name}
              </a>
            ))}
            
            {/* Theme Toggle Desktop */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Mobile: Plus Icon as Menu Trigger */}
            <div className="md:hidden">
              <button 
                onClick={() => setIsOpen(true)} 
                className="p-2 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                 <Plus className="h-6 w-6 stroke-[2.5]" />
              </button>
            </div>

            {/* Get Started Button (Pill shaped, Blue) */}
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 bg-[#2563eb] text-white px-5 py-2.5 rounded-full hover:bg-blue-700 transition-colors font-semibold text-sm shadow-md"
            >
              Get Started
              <ArrowRight className="h-4 w-4 ml-1" />
            </a>
          </div>

        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-[100] bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl animate-in fade-in duration-200">
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="flex justify-end items-center h-24">
               <div className="flex items-center gap-4">
                  <button 
                    onClick={toggleTheme}
                    className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                  </button>
                  <button 
                    onClick={() => setIsOpen(false)} 
                    className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <X className="h-6 w-6" />
                  </button>
               </div>
             </div>
          </div>

          <div className="flex flex-col items-center justify-center h-[calc(100vh-10rem)] space-y-8 p-8">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href} 
                onClick={(e) => handleScroll(e, link.href)}
                className="text-3xl font-semibold text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="mt-8 flex items-center gap-2 px-10 py-4 text-xl font-bold text-white bg-blue-600 rounded-full shadow-lg hover:bg-blue-700 transition-transform active:scale-95"
            >
              Get Started <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;