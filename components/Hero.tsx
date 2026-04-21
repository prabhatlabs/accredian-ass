import React from "react";
import Link from "next/link";
import Image from "next/image";
import { LuCircleCheck } from "react-icons/lu";

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-white">
      <div className="max-w-[1920px] mx-auto px-4 md:px-8">
        <div className="bg-zinc-50 rounded-[40px] p-8 lg:p-16 relative overflow-hidden flex flex-col lg:flex-row items-center gap-12 border border-zinc-100 shadow-sm">
          <div className="flex-1 z-10">
            <h1 className="text-5xl lg:text-7xl font-bold text-zinc-900 leading-tight mb-8">
              Next-Gen <br />
              <span className="text-blue-600">Expertise</span> For Your <br />
              <span className="text-blue-600">Enterprise</span>
            </h1>
            <p className="text-xl text-zinc-600 mb-10 max-w-lg leading-relaxed font-medium">
              Cultivate high-performance teams through expert learning.
            </p>
            
            <div className="flex flex-col gap-4 mb-12">
              <div className="flex items-center gap-3 text-lg font-medium text-zinc-700">
                <LuCircleCheck className="text-green-500" size={24} />
                Tailored Solutions
              </div>
              <div className="flex items-center gap-3 text-lg font-medium text-zinc-700">
                <LuCircleCheck className="text-green-500" size={24} />
                Industry Insights
              </div>
              <div className="flex items-center gap-3 text-lg font-medium text-zinc-700">
                <LuCircleCheck className="text-green-500" size={24} />
                Expert Guidance
              </div>
            </div>

            <Link
              href="#contact"
              className="inline-block px-10 py-4 bg-blue-600 text-white text-lg font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
            >
              Enquire Now
            </Link>
          </div>

          <div className="flex-1 relative z-10 w-full max-w-xl">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
               <Image
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=1000"
                alt="Accredian Experts"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50/50 -z-0 rounded-l-full blur-3xl" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
