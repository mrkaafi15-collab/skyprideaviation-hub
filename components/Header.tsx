
import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-[#003366] text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center space-x-2">
            <span className="text-3xl">✈️</span>
            <span className="nav-logo text-2xl font-bold tracking-tight">
              <span className="text-sky-400">Sky Pride</span> Aviation Hub
            </span>
          </div>

          <div className="hidden md:flex space-x-8 items-center">
            <a href="#about" className="hover:text-sky-400 transition-colors font-medium">About Us</a>
            <a href="#programs" className="hover:text-sky-400 transition-colors font-medium">Programs</a>
            <a href="#contact" className="hover:text-sky-400 transition-colors font-medium">Contact</a>
            <a href="#programs" className="bg-sky-500 hover:bg-sky-400 text-[#003366] px-5 py-2 rounded-full font-bold transition-all transform hover:scale-105">
              Enroll Now
            </a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-[#002a55] border-t border-blue-900 pb-4">
          <a href="#about" className="block px-4 py-3 hover:bg-blue-800">About Us</a>
          <a href="#programs" className="block px-4 py-3 hover:bg-blue-800">Programs</a>
          <a href="#contact" className="block px-4 py-3 hover:bg-blue-800">Contact</a>
          <div className="px-4 mt-2">
            <a href="#programs" className="block text-center bg-sky-500 text-[#003366] py-2 rounded-lg font-bold">
              Enroll Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
