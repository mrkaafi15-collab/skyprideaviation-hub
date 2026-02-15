
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#001a33] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <span className="text-3xl">✈️</span>
              <span className="text-2xl font-bold tracking-tight">
                <span className="text-sky-400">Sky Pride</span> Aviation Hub
              </span>
            </div>
            <p className="text-slate-400 max-w-sm mb-6">
              Empowering future aviators with world-class training, mentorship, and career pathways in the global aerospace industry.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'twitter', 'linkedin', 'instagram'].map(platform => (
                <a key={platform} href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-sky-500 transition-colors">
                  <span className="sr-only">{platform}</span>
                  <div className="w-5 h-5 bg-slate-400 mask-center"></div>
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#about" className="hover:text-sky-400">About Us</a></li>
              <li><a href="#programs" className="hover:text-sky-400">Aviation Programs</a></li>
              <li><a href="#contact" className="hover:text-sky-400">Contact Us</a></li>
              <li><a href="#" className="hover:text-sky-400">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Programs</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-sky-400">Engineering</a></li>
              <li><a href="#" className="hover:text-sky-400">Flight Ops</a></li>
              <li><a href="#" className="hover:text-sky-400">Safety Management</a></li>
              <li><a href="#" className="hover:text-sky-400">Crew Training</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Sky Pride Aviation Hub | All Rights Reserved. Designed for Excellence.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
