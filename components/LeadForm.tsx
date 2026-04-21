"use client";

import React, { useState } from "react";
import { LuSend, LuCircleCheck } from "react-icons/lu";

const LeadForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    designation: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      // Mock API call
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          name: "",
          email: "",
          company: "",
          designation: "",
          message: "",
        });
      } else {
        setError("Something went wrong. Please try again later.");
      }
    } catch {
      setError("Failed to submit form. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-[1920px] mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 mb-8 leading-tight">
              Ready to <span className="text-blue-600">Transform</span> Your Organization?
            </h2>
            <p className="text-lg text-zinc-600 mb-10 leading-relaxed max-w-xl">
              Connect with our enterprise experts to design a customized training program that aligns with your strategic goals.
            </p>

            <div className="flex flex-col gap-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                  <LuCircleCheck size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-zinc-900">Expert Guidance</h4>
                  <p className="text-zinc-500 text-sm">Personalized consultation from industry leaders.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                  <LuCircleCheck size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-zinc-900">Customized Curriculum</h4>
                  <p className="text-zinc-500 text-sm">Learning paths tailored to your specific needs.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                  <LuCircleCheck size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-zinc-900">Flexible Delivery</h4>
                  <p className="text-zinc-500 text-sm">Training options that fit your team&apos;s schedule.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full max-w-2xl">
            <div className="p-8 md:p-12 rounded-3xl bg-zinc-50 border border-zinc-100 shadow-2xl shadow-zinc-200/50">
              {isSubmitted ? (
                <div className="text-center py-12 animate-in zoom-in-95">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                    <LuCircleCheck size={40} />
                  </div>
                  <h3 className="text-3xl font-bold text-zinc-900 mb-4">Success!</h3>
                  <p className="text-zinc-600 text-lg mb-8">
                    Your request has been received. Our team will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="text-blue-600 font-bold hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-zinc-700">Full Name</label>
                      <input
                        required
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="p-4 bg-white border border-zinc-200 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-zinc-700">Work Email</label>
                      <input
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        className="p-4 bg-white border border-zinc-200 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-zinc-700">Company Name</label>
                      <input
                        required
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Acme Corp"
                        className="p-4 bg-white border border-zinc-200 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-zinc-700">Designation</label>
                      <input
                        required
                        type="text"
                        name="designation"
                        value={formData.designation}
                        onChange={handleChange}
                        placeholder="HR Manager"
                        className="p-4 bg-white border border-zinc-200 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-zinc-700">Message (Optional)</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your requirements..."
                      className="p-4 bg-white border border-zinc-200 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                    />
                  </div>
                  
                  {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full p-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-xl shadow-blue-200 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group"
                  >
                    {isSubmitting ? (
                      <span className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        Submit Request
                        <LuSend size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadForm;
