
import React from 'react';

const services = [
  {
    title: "Seminars & Workshops",
    desc: "Organizing high-impact aviation seminars and technical workshops led by industry veterans.",
    icon: "🎓",
    color: "bg-blue-50"
  },
  {
    title: "Career Development",
    desc: "Comprehensive programs designed to transition students into professional roles in the global aerospace market.",
    icon: "📈",
    color: "bg-sky-50"
  },
  {
    title: "Safety Awareness",
    desc: "Delivering critical safety and quality management training for airports and airlines.",
    icon: "🛡️",
    color: "bg-indigo-50"
  },
  {
    title: "Professional Support",
    desc: "A dedicated hub for aviation enthusiasts and professionals to network and share innovation.",
    icon: "🤝",
    color: "bg-blue-50"
  },
  {
    title: "Internship & Placement",
    desc: "Supporting the next generation with internship opportunities and industry connections.",
    icon: "🏢",
    color: "bg-slate-100"
  },
  {
    title: "Research & Innovation",
    desc: "Fostering discussions and research on the latest trends in African and global aviation.",
    icon: "🔬",
    color: "bg-sky-100"
  }
];

const Programs: React.FC = () => {
  return (
    <section id="programs" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-sky-500 uppercase mb-4">Our Core Activities</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-[#003366]">What We Do</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className={`p-8 rounded-2xl ${service.color} border border-transparent hover:border-sky-200 hover:shadow-xl transition-all duration-300 group`}
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-[#003366] mb-4">{service.title}</h4>
              <p className="text-slate-600 leading-relaxed mb-6">
                {service.desc}
              </p>
              <button className="text-sky-600 font-bold flex items-center group-hover:gap-2 transition-all">
                Learn More 
                <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
