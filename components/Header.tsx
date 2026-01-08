
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="h-16 bg-slate-800 border-b border-slate-700 flex items-center justify-between px-6 z-20">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <i className="fas fa-magic text-white text-xl"></i>
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Carousel Creator AI</h1>
          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Gemini Powered Design</p>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="hidden sm:flex items-center gap-2 text-slate-400 text-xs">
          <i className="fas fa-mouse-pointer"></i>
          <span>Drag text to reposition</span>
        </div>
        <a 
          href="https://github.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center hover:bg-slate-600 transition-colors"
        >
          <i className="fab fa-github text-slate-300"></i>
        </a>
      </div>
    </header>
  );
};

export default Header;
