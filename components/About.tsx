
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1540339832862-47452993c71b?auto=format&fit=crop&q=80&w=1000" 
                alt="Aviation Training" 
                className="rounded-2xl shadow-2xl relative z-10"
              />
              <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-sky-400 rounded-2xl z-0"></div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-sm font-bold tracking-widest text-sky-500 uppercase mb-4">Who We Are</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-[#003366] mb-8 leading-tight">
              A Legacy Built by <span className="text-sky-500">Aviation Experts</span>
            </h3>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Established in November 2025, Sky Pride Aviation Hub is a premier private aviation firm founded, managed, and operated by Somali aviation professionals with extensive global industry experience.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We are dedicated to bridging the gap between education and industry, providing a launchpad for the next generation of pilots, engineers, and safety specialists across Africa and beyond.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-4xl font-bold text-sky-500 mb-1">Nov '25</p>
                <p className="text-slate-500 font-medium">Founding Date</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-sky-500 mb-1">100%</p>
                <p className="text-slate-500 font-medium">Expert Managed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
