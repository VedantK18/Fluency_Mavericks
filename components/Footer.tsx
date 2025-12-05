import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-sm mb-4">&copy; {new Date().getFullYear()} Soken English Classes. All rights reserved.</p>
        <div className="flex flex-col gap-1">
          <p className="text-xs text-slate-600">Fluency Mavericks 2.0</p>
          <p className="text-xs text-slate-600">Designed & Developed by Ved18</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;