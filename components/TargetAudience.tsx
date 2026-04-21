import React from "react";
import Image from "next/image";
import { LuMonitorCheck, LuMonitorX, LuGraduationCap, LuBriefcase } from "react-icons/lu";

const TargetAudience = () => {
  const segments = [
    { title: "Program Specific", desc: "Certificate, Executive, Post Graduate Certificate", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=400" },
    { title: "Industry Specific", desc: "IT, Healthcare, Retail, Finance, Education, Manufacturing", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400" },
    { title: "Topic Specific", desc: "Machine Learning, Design, Analytics, Cybersecurity, Cloud", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400" },
    { title: "Level Specific", desc: "Senior Leadership, Mid-Career Professionals, Freshers", image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=400" },
  ];

  const categories = [
    { title: "Tech Professionals", desc: "Enhance expertise, embrace tech, drive innovation.", icon: <LuMonitorCheck size={48} /> },
    { title: "Non-Tech Professionals", desc: "Adapt digitally, collaborate in tech environments.", icon: <LuMonitorX size={48} /> },
    { title: "Emerging Professionals", desc: "Develop powerful skills for rapid career growth.", icon: <LuGraduationCap size={48} /> },
    { title: "Senior Professionals", desc: "Strengthen leadership, enhance strategic decisions.", icon: <LuBriefcase size={48} /> },
  ];

  return (
    <section id="segmentation" className="py-24 bg-white">
      <div className="max-w-[1920px] mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6">
            Tailored <span className="text-blue-600">Course Segmentation</span>
          </h2>
          <p className="text-xl text-zinc-600 font-medium">
            Explore <span className="text-blue-600">Custom-fit Courses</span> Designed to Address Every Professional Focus
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24 max-w-7xl mx-auto">
          {segments.map((seg, index) => (
            <div key={index} className="bg-white rounded-[32px] overflow-hidden shadow-xl shadow-zinc-200 border border-zinc-50 flex flex-col group hover:-translate-y-2 transition-transform duration-500">
              <div className="relative aspect-[4/3]">
                <Image src={seg.image} alt={seg.title} fill className="object-cover" />
              </div>
              <div className="p-8 flex flex-col items-center text-center">
                 <h3 className="text-2xl font-black text-blue-600 mb-4">{seg.title}</h3>
                 <p className="text-xs text-zinc-500 leading-relaxed font-medium">{seg.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Who Should Join Section */}
        <div className="bg-blue-600 rounded-[40px] p-8 lg:p-16 flex flex-col lg:flex-row gap-12 lg:gap-24 relative overflow-hidden">
             {/* Decorative Circles */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            
            <div className="lg:w-1/3 text-white z-10 flex flex-col justify-center">
                <p className="text-xl font-bold mb-4 opacity-80">Who Should Join?</p>
                <h2 className="text-5xl lg:text-7xl font-black leading-[1.1]">Strategic Skill <br /> Enhancement</h2>
                
                <div className="mt-12">
                   <div className="relative aspect-square w-64 rounded-2xl overflow-hidden shadow-2xl">
                     <Image src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=400" alt="Team" fill className="object-cover" />
                   </div>
                </div>
            </div>

            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-12 z-10">
                {categories.map((cat, index) => (
                    <div key={index} className="text-white flex flex-col gap-4">
                        <div className="w-16 h-16 rounded-xl bg-white/10 flex items-center justify-center">
                            {cat.icon}
                        </div>
                        <h4 className="text-2xl font-black">{cat.title}</h4>
                        <p className="text-sm opacity-80 leading-relaxed max-w-[280px]">{cat.desc}</p>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;
