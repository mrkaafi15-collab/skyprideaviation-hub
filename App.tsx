
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Programs from './components/Programs';
import About from './components/About';
import MissionVision from './components/MissionVision';
import Contact from './components/Contact';
import AIChatbot from './components/AIChatbot';
import Footer from './components/Footer';
import { getAviationNews } from './services/gemini';

const App: React.FC = () => {
  const [news, setNews] = useState<{title: string, uri: string}[]>([]);

  useEffect(() => {
    const fetchNews = async () => {
      const latestNews = await getAviationNews();
      setNews(latestNews);
    };
    fetchNews();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        
        {news.length > 0 && (
          <div className="bg-blue-900 py-3 overflow-hidden whitespace-nowrap border-y border-sky-900/50">
            <div className="animate-marquee inline-block text-white text-sm font-medium">
              <span className="mx-4 font-bold text-sky-400">LATEST AVIATION NEWS:</span>
              {news.map((item, idx) => (
                <a 
                  key={idx} 
                  href={item.uri} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="mx-8 hover:text-sky-300 transition-colors"
                >
                  {item.title} ✈️
                </a>
              ))}
            </div>
          </div>
        )}

        <About />
        <MissionVision />
        <Programs />
        <Contact />
      </main>

      <AIChatbot />
      <Footer />

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
