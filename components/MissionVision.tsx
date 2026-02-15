
import React from 'react';

const MissionVision: React.FC = () => {
  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
            <path d="M0 100 L100 0 L100 100 Z" fill="white" />
        </svg>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white/5 backdrop-blur-lg p-10 rounded-3xl border border-white/10 hover:border-sky-500/50 transition-all group">
            <div className="w-16 h-16 bg-sky-500 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:rotate-12 transition-transform">
              👁️
            </div>
            <h3 className="text-3xl font-bold mb-6">Our Vision</h3>
            <p className="text-xl text-slate-300 leading-relaxed italic">
              "To become a center of excellence and innovation in aviation training across Africa, setting the global standard for safety and professional mastery."
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-lg p-10 rounded-3xl border border-white/10 hover:border-sky-500/50 transition-all group">
            <div className="w-16 h-16 bg-sky-500 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:rotate-12 transition-transform">
              🚀
            </div>
            <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
            <ul className="space-y-4 text-lg text-slate-300">
              <li className="flex items-start gap-3">
                <span className="text-sky-400 mt-1">✈️</span>
                Deliver world-class professional aviation training.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-400 mt-1">✈️</span>
                Provide strategic career guidance and lifelong mentorship.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sky-400 mt-1">✈️</span>
                Offer expert aviation safety and quality consultancy.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
