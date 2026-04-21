"use client";

import React, { useState } from "react";
import { LuChevronDown } from "react-icons/lu";

const FAQs = () => {
  const [activeTab, setActiveTab] = useState("course");
  const [openIndex, setOpenIndex] = useState(0);

  const tabs = [
    { id: "course", label: "About the Course" },
    { id: "delivery", label: "About the Delivery" },
    { id: "miscellaneous", label: "Miscellaneous" },
  ];

  const questions = {
    course: [
      { q: "What types of corporate training programs does Accredian offer?", a: "Accredian offers a wide range of programs including Product Management, Data Science, AI, and Leadership training tailored for enterprises." },
      { q: "What domain specializations are available?", a: "We specialize in Digital Transformation, Product Innovation, Generative AI, and Strategic Leadership." },
    ],
    delivery: [
      { q: "How are the programs delivered?", a: "Programs are delivered through our advanced LMS with options for live online sessions, recorded modules, and hands-on workshops." },
    ],
    miscellaneous: [
      { q: "Do you provide certifications?", a: "Yes, all our programs come with industry-recognized certifications from our partner institutes." },
    ],
  };

  return (
    <section id="faqs" className="py-24 bg-white">
      <div className="max-w-[1920px] mx-auto px-4 md:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-20">
          Frequently Asked <span className="text-blue-600">Questions</span>
        </h2>

        <div className="flex flex-col lg:flex-row gap-16 max-w-6xl mx-auto">
          {/* Sidebar Tabs */}
          <div className="lg:w-1/3 flex flex-col gap-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setOpenIndex(0); }}
                className={`p-6 rounded-2xl text-lg font-black text-center transition-all duration-300 border shadow-lg ${
                  activeTab === tab.id
                    ? "bg-white text-blue-600 border-blue-200 shadow-blue-100"
                    : "bg-white text-zinc-400 border-zinc-100 shadow-zinc-100 hover:text-zinc-600"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="lg:w-2/3 flex flex-col gap-6">
            {questions[activeTab as keyof typeof questions].map((item, index) => (
              <div
                key={index}
                className="border-b border-zinc-100 pb-6"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  className="w-full flex items-center justify-between text-left group"
                >
                  <span className={`text-lg font-black leading-relaxed transition-colors ${openIndex === index ? "text-blue-600" : "text-zinc-800 group-hover:text-blue-600"}`}>
                    {item.q}
                  </span>
                  <LuChevronDown
                    className={`shrink-0 transition-transform duration-300 ${openIndex === index ? "rotate-180 text-blue-600" : "text-zinc-400"}`}
                    size={24}
                  />
                </button>
                {openIndex === index && (
                  <div className="mt-4 text-zinc-500 leading-relaxed font-medium animate-in slide-in-from-top-2 duration-300">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
            
            <div className="mt-12 text-center lg:text-left">
                <button className="px-10 py-4 bg-blue-600 text-white text-lg font-bold rounded-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
                    Enquire Now
                </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQs;
