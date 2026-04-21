import React from "react";

const Stats = () => {
  const stats = [
    {
      label: "Professionals Trained For Exceptional Career Success",
      value: "10K+",
    },
    {
      label: "Sessions Delivered With Unmatched Learning Excellence",
      value: "200+",
    },
    {
      label: "Active Learners Engaged In Dynamic Courses",
      value: "5K+",
    },
  ];

  return (
    <section id="case-studies" className="py-24 bg-white">
      <div className="max-w-[1920px] mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6">
            Our <span className="text-blue-600">Track Record</span>
          </h2>
          <p className="text-xl text-zinc-600 font-medium">
            The Numbers Behind <span className="text-blue-600">Our Success</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="mb-8 w-32 h-32 rounded-full bg-blue-50 border-4 border-white shadow-xl shadow-blue-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <span className="text-3xl font-black text-blue-600">{stat.value}</span>
              </div>
              <p className="text-lg font-bold text-zinc-700 leading-relaxed max-w-[240px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
