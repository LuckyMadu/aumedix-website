"use client";

import { useEffect, useRef, useState } from "react";

const principles = [
  {
    title: "Patient-First",
    description: "Every feature built to reduce friction in healthcare access",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: "Doctor-Centric",
    description: "Empowering providers with digital tools to grow practices",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Tech-Enabled, Human-Driven",
    description: "Leveraging technology while keeping empathy at the center",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    title: "Scalable",
    description: "A model that grows city by city, adapting to local ecosystems",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function VisionMission() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAFA] to-white"></div>
      <div className="absolute inset-0 pattern-grid opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="inline-block px-4 py-2 bg-[#DBF1F2] text-[#30646E] rounded-full text-sm font-semibold mb-4">
            Our Purpose
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2A474F] mb-4">
            Vision & <span className="gradient-text">Mission</span>
          </h2>
        </div>

        {/* Vision & Mission cards */}
        <div
          className={`grid lg:grid-cols-2 gap-8 mb-16 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Vision */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-[#3C949E] to-[#30646E] rounded-3xl transform group-hover:scale-[1.02] transition-transform duration-300"></div>
            <div className="relative bg-white rounded-3xl p-8 lg:p-10 m-1 shadow-xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-[#DBF1F2] rounded-2xl flex items-center justify-center">
                  <svg
                    className="w-7 h-7 text-[#3C949E]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                </div>
                <h3 className="font-heading text-2xl font-bold text-[#2A474F]">
                  Our Vision
                </h3>
              </div>
              <blockquote className="text-lg text-[#494A50] leading-relaxed italic border-l-4 border-[#3C949E] pl-6">
                &quot;We&apos;re not just building a booking app – we&apos;re building
                the digital front door to healthcare. To build the next
                generation primary care portfolio to address NCDs
                (Non-Communicable Diseases).&quot;
              </blockquote>
            </div>
          </div>

          {/* Mission */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-[#30646E] to-[#182D34] rounded-3xl transform group-hover:scale-[1.02] transition-transform duration-300"></div>
            <div className="relative bg-white rounded-3xl p-8 lg:p-10 m-1 shadow-xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-[#BCE3E5] rounded-2xl flex items-center justify-center">
                  <svg
                    className="w-7 h-7 text-[#30646E]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="font-heading text-2xl font-bold text-[#2A474F]">
                  Our Mission
                </h3>
              </div>
              <blockquote className="text-lg text-[#494A50] leading-relaxed italic border-l-4 border-[#30646E] pl-6">
                &quot;To simplify access to healthcare by connecting patients,
                doctors, and care providers in one seamless platform – making
                healthcare more affordable, accessible, and patient-centered for
                every family.&quot;
              </blockquote>
            </div>
          </div>
        </div>

        {/* Core Principles */}
        <div
          className={`transition-all duration-700 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h3 className="font-heading text-2xl font-bold text-[#2A474F] text-center mb-10">
            Our Core Principles
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((principle, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 card-hover border border-[#F3F3F3] text-center group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#DBF1F2] to-[#BCE3E5] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <div className="text-[#3C949E]">{principle.icon}</div>
                </div>
                <h4 className="font-heading font-bold text-[#2A474F] mb-2">
                  {principle.title}
                </h4>
                <p className="text-[#71727A] text-sm">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
