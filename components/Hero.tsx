
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[600px] flex items-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center" 
        style={{ 
          backgroundImage: 'url(https://images.unsplash.com/photo-1436491865332-7a61a109c0f2?auto=format&fit=crop&q=80&w=2000)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#003366]/90 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Empowering the Future of <span className="text-sky-400">Aviation</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 mb-10 leading-relaxed">
            Leading professional seminars, technical training & career development for the next generation of aerospace leaders.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#programs" 
              className="bg-sky-500 hover:bg-sky-400 text-[#003366] px-8 py-4 rounded-lg font-bold text-lg text-center transition-all shadow-xl shadow-sky-500/20"
            >
              Explore Programs
            </a>
            <a 
              href="#contact" 
              className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white px-8 py-4 rounded-lg font-bold text-lg text-center transition-all"
            >
              Get Guidance
            </a>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 right-10 hidden lg:block animate-bounce">
        <div className="text-white text-sm font-semibold flex flex-col items-center">
          <span>Scroll down</span>
          <svg className="w-6 h-6 mt-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
