import React from "react";
import { SiRelianceindustrieslimited } from "react-icons/si";

const Partners = () => {
  const partners = [
    { name: "Reliance Industries Limited", icon: <SiRelianceindustrieslimited size={40} className="text-amber-800" /> },
    { name: "HCL", logo: "HCL", color: "text-blue-800" },
    { name: "IBM", logo: "IBM", color: "text-blue-600" },
    { name: "CRIF", logo: "CRIF", color: "text-blue-500" },
    { name: "ADP", logo: "ADP", color: "text-red-600" },
    { name: "BAYER", logo: "BAYER", color: "text-green-600" },
  ];

  return (
    <section id="clients" className="py-24 bg-zinc-50/50">
      <div className="max-w-[1920px] mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6">
            Our Proven <span className="text-blue-600">Partnerships</span>
          </h2>
          <p className="text-xl text-zinc-600 font-medium">
            Successful Collaborations With the <span className="text-blue-600">Industry&apos;s Best</span>
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-80 hover:opacity-100 transition-opacity duration-500">
          {partners.map((partner, index) => (
            <div key={index} className="flex flex-col items-center group">
              {partner.icon ? (
                <div className="grayscale group-hover:grayscale-0 transition-all duration-300">
                  {partner.icon}
                </div>
              ) : (
                <div className={`text-4xl font-black ${partner.color} tracking-tighter grayscale group-hover:grayscale-0 transition-all duration-300`}>
                  {partner.logo}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
