import React from "react";
import { LuChartLine, LuMonitor, LuCirclePlay } from "react-icons/lu";

const DeliveryModel = () => {
  const steps = [
    {
      title: "Skill Gap Analysis",
      description: "Assess team skill gaps and developmental needs.",
      icon: <LuChartLine size={32} />,
      id: "1",
    },
    {
      title: "Customized Training Plan",
      description: "Create a tailored roadmap addressing organizational goals.",
      icon: <LuMonitor size={32} />,
      id: "2",
    },
    {
      title: "Flexible Program Delivery",
      description: "Deliver adaptable programs aligned with industry and organizational needs.",
      icon: <LuCirclePlay size={32} />,
      id: "3",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-[1920px] mx-auto px-4 md:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6">
            How We <span className="text-blue-600">Deliver Results</span> That Matter?
          </h2>
          <p className="text-xl text-zinc-600 font-medium">
            A Structured Three-Step Approach to <span className="text-blue-600">Skill Development</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative p-12 rounded-3xl bg-blue-50/50 border border-blue-100 flex flex-col items-center text-center shadow-sm"
            >
              {/* Blue Sidebar Indicator */}
              <div className="absolute top-0 bottom-0 left-0 w-2 bg-blue-600 rounded-l-3xl" />
              
              <div className="absolute top-6 left-6 w-8 h-8 rounded-full border border-blue-200 flex items-center justify-center text-zinc-900 font-black text-sm">
                {step.id}
              </div>
              
              <div className="mb-8 w-20 h-20 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-xl shadow-blue-200">
                {step.icon}
              </div>
              
              <h3 className="text-2xl font-black text-zinc-900 mb-4">
                {step.title}
              </h3>
              <p className="text-sm text-zinc-500 leading-relaxed font-medium">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
            <button className="px-12 py-5 bg-blue-600 text-white text-xl font-black rounded-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
                Enquire Now
            </button>
        </div>
      </div>
    </section>
  );
};

export default DeliveryModel;
