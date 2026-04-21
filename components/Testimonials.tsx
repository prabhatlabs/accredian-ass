import React from "react";
import { SiAdp } from "react-icons/si";
import { LuChevronRight, LuHeadphones } from "react-icons/lu";

const Testimonials = () => {
  const testimonials = [
    {
      name: "ADP",
      quote: "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.",
      icon: <SiAdp size={40} className="text-red-600" />,
    },
    {
      name: "BAYER",
      quote: "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.",
      logo: "BAYER",
      color: "text-green-600"
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1920px] mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6">
            Testimonials from <span className="text-blue-600">Our Partners</span>
          </h2>
          <p className="text-xl text-zinc-600 font-medium">
             What <span className="text-blue-600">Our Clients</span> Are Saying
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto mb-24">
          {testimonials.map((test, index) => (
            <div key={index} className="p-12 rounded-[32px] border border-zinc-100 bg-white shadow-xl shadow-zinc-100 flex flex-col gap-8">
              <div className="flex items-center gap-4">
                 {test.icon ? test.icon : <span className={`text-4xl font-black ${test.color}`}>{test.logo}</span>}
              </div>
              <p className="text-zinc-500 leading-relaxed font-medium italic">
                &quot;{test.quote}&quot;
              </p>
            </div>
          ))}
        </div>
        
        {/* Pagination Dots */}
        <div className="flex justify-center gap-3 mb-24">
            <div className="w-3 h-3 bg-blue-600 rounded-full" />
            <div className="w-3 h-3 bg-zinc-200 rounded-full" />
        </div>

        {/* CTA Section */}
        <div className="bg-blue-600 rounded-[40px] p-8 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-12 relative overflow-hidden max-w-7xl mx-auto">
             {/* Decorative Circles */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full translate-x-1/4 -translate-y-1/4" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-1/2 translate-y-1/2" />
            
            <div className="flex flex-col lg:flex-row items-center gap-12 z-10">
                <div className="w-24 h-24 rounded-3xl bg-white flex items-center justify-center text-blue-600 shadow-2xl">
                    <LuHeadphones size={48} />
                </div>
                <div className="text-white text-center lg:text-left">
                    <h3 className="text-4xl lg:text-5xl font-black mb-4">Want to Learn More About <br className="hidden lg:block" /> Our Training Solutions?</h3>
                    <p className="text-xl opacity-80 font-medium">Get Expert Guidance for Your Team&apos;s Success!</p>
                </div>
            </div>

            <button className="px-10 py-5 bg-white text-blue-600 text-xl font-black rounded-2xl hover:bg-blue-50 transition-all flex items-center gap-3 z-10 shadow-2xl">
                Contact Us
                <LuChevronRight size={24} />
            </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
