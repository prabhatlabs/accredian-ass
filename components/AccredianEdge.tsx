import React from "react";
import { 
  LuLightbulb, 
  LuUsers, 
  LuSettings, 
  LuGlobe, 
  LuTrendingUp, 
  LuTarget, 
  LuBox 
} from "react-icons/lu";

const AccredianEdge = () => {
  const steps = [
    { title: "Tailored Solutions", icon: <LuLightbulb size={32} />, description: "Programs customized to your organization's goals and challenges." },
    { title: "Expert Guidance", icon: <LuUsers size={32} />, description: "Learn from industry leaders with real-world success." },
    { title: "Innovative Framework", icon: <LuSettings size={32} />, description: "Proprietary methods for impactful, application-driven results." },
    { title: "Advanced Technology", icon: <LuGlobe size={32} />, description: "State-of-the-art LMS for seamless learning experiences." },
    { title: "Diverse Offerings", icon: <LuTrendingUp size={32} />, description: "Courses across industries, skill levels, and emerging fields." },
    { title: "Proven Impact", icon: <LuTarget size={32} />, description: "Trusted by leading organizations for measurable ROI." },
    { title: "Flexible Delivery", icon: <LuBox size={32} />, description: "Online and offline options tailored to your needs." },
  ];

  return (
    <section id="edge" className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1920px] mx-auto px-4 md:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6">
            The <span className="text-blue-600">Accredian Edge</span>
          </h2>
          <p className="text-xl text-zinc-600 font-medium">
            Key Aspects of <span className="text-blue-600">Our Strategic Training</span>
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto px-8">
          {/* Connecting Line (Dashed) */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 border-t-2 border-dashed border-zinc-200 -z-10 hidden lg:block" />

          <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-4">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center lg:w-1/7 group">
                <div className="mb-6 w-20 h-20 rounded-full bg-white border-4 border-white shadow-xl shadow-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 relative z-10">
                  {step.icon}
                </div>
                <div className="flex flex-col gap-2">
                   <h3 className="text-sm font-black text-zinc-900 leading-tight min-h-[40px] flex items-center justify-center">
                    {step.title}
                  </h3>
                  <p className="text-[10px] text-zinc-500 leading-relaxed max-w-[120px] mx-auto opacity-0 group-hover:opacity-100 transition-opacity">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AccredianEdge;
