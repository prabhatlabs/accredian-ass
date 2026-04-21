import React from "react";
import { LuLightbulb, LuSettings, LuWrench } from "react-icons/lu";

const CATFramework = () => {
  const steps = [
    {
      title: "Concept",
      description: "Foundational knowledge for deep subject understanding.",
      icon: <LuLightbulb size={40} className="text-blue-600" />,
    },
    {
      title: "Application",
      description: "Practical implementation through real-world scenarios.",
      icon: <LuSettings size={40} className="text-blue-600" />,
    },
    {
      title: "Tools",
      description: "Resources and techniques for effective skill mastery.",
      icon: <LuWrench size={40} className="text-blue-600" />,
    },
  ];

  return (
    <section id="cat" className="py-24 bg-white relative">
      <div className="max-w-[1920px] mx-auto px-4 md:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6">
            The <span className="text-blue-600">CAT Framework</span>
          </h2>
          <p className="text-xl text-zinc-600 font-medium">
            Our Proven Approach to <span className="text-blue-600">Learning Excellence</span>
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto flex flex-col lg:flex-row justify-center items-center gap-12 lg:gap-0">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center lg:w-1/3 relative">
              {/* Circular Path SVG (simplified) */}
              <div className="mb-8 w-48 h-48 rounded-full border-4 border-blue-600 border-b-transparent border-l-transparent -rotate-45 flex items-center justify-center relative">
                 <div className="rotate-45 flex flex-col items-center">
                    <div className="mb-2">{step.icon}</div>
                    <h3 className="text-2xl font-black text-zinc-900 mb-2">{step.title}</h3>
                 </div>
              </div>
              <p className="text-sm text-zinc-500 max-w-[200px] leading-relaxed px-4">
                {step.description}
              </p>
              
              {/* Connecting Dot */}
              <div className="absolute top-0 right-0 w-4 h-4 bg-blue-600 rounded-full hidden lg:block translate-x-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CATFramework;
