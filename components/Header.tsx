
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 md:px-8 flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-emerald-600 mr-3" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 2a6 6 0 00-6 6c0 1.887.842 3.565 2.188 4.695.34.22.616.53.762.905a9.756 9.756 0 00.95 2.458 1 1 0 001.992-.443V16.5a1 1 0 011-1h.218a1 1 0 01.992.883 13.902 13.902 0 01.328 2.999 1 1 0 001.94-.485c-.04-.545-.105-1.085-.19-1.618a1 1 0 01.782-1.125 7.045 7.045 0 002.58-1.423A6 6 0 0010 2z" />
          <path d="M3 8a1 1 0 011-1h1a1 1 0 010 2H4a1 1 0 01-1-1zM6 8a1 1 0 011-1h1a1 1 0 110 2H7a1 1 0 01-1-1z" />
        </svg>
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
          Gemini Recipe Generator
        </h1>
      </div>
    </header>
  );
};

export default Header;
