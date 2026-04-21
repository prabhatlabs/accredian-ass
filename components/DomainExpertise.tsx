import React from "react";
import { 
  LuLightbulb, 
  LuBrain, 
  LuUsers, 
  LuChartBar, 
  LuSettings, 
  LuGlobe, 
  LuCreditCard 
} from "react-icons/lu";

const DomainExpertise = () => {
  const domains = [
    { title: "Product & Innovation Hub", icon: <LuLightbulb size={40} /> },
    { title: "Gen-AI Mastery", icon: <LuBrain size={40} /> },
    { title: "Leadership Elevation", icon: <LuUsers size={40} /> },
    { title: "Tech & Data Insights", icon: <LuChartBar size={40} /> },
    { title: "Operations Excellence", icon: <LuSettings size={40} /> },
    { title: "Digital Enterprise", icon: <LuGlobe size={40} /> },
    { title: "Fintech Innovation Lab", icon: <LuCreditCard size={40} /> },
  ];

  return (
    <section id="solutions" className="py-24 bg-zinc-50/30">
      <div className="max-w-[1920px] mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6">
            Our <span className="text-blue-600">Domain Expertise</span>
          </h2>
          <p className="text-xl text-zinc-600 font-medium mb-12">
            <span className="text-blue-600">Specialized Programs</span> Designed to Fuel Innovation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {domains.map((domain, index) => (
            <div
              key={index}
              className={`p-10 rounded-3xl bg-white border border-zinc-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group ${index === 6 ? 'md:col-span-2 lg:col-span-1 lg:col-start-2' : ''}`}
            >
              <div className="mb-6 text-blue-600 group-hover:scale-110 transition-transform">
                {domain.icon}
              </div>
              <h3 className="text-xl font-bold text-zinc-900 group-hover:text-blue-600 transition-colors">
                {domain.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DomainExpertise;
