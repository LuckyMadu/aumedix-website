"use client";

import { useEffect, useRef, useState } from "react";

interface ProblemItem {
  problem: string;
  solution: string;
  icon: string;
}

const patientProblems: ProblemItem[] = [
  {
    problem: "Long waiting times & inefficient booking",
    solution: "Real-time slot availability, digital queue management",
    icon: "⏰",
  },
  {
    problem: "Difficulty finding trusted specialists",
    solution: "Verified doctor network with qualifications & reviews",
    icon: "🔍",
  },
  {
    problem: "Rising healthcare costs & lack of transparency",
    solution: "Upfront consultation fees, affordable family packages",
    icon: "💰",
  },
  {
    problem: "Coordinating labs, pharmacy & follow-ups",
    solution: "Connected healthcare ecosystem in one app",
    icon: "🔗",
  },
  {
    problem: "Managing health for entire family",
    solution: "Family profiles under one account",
    icon: "👨‍👩‍👧‍👦",
  },
];

const doctorProblems: ProblemItem[] = [
  {
    problem: "Unpredictable patient flow & no-shows",
    solution: "Smart reminders reduce no-shows by up to 40%",
    icon: "📊",
  },
  {
    problem: "Manual scheduling burden",
    solution: "Automated scheduling with visual calendars",
    icon: "📅",
  },
  {
    problem: "Limited marketing reach",
    solution: "Digital presence to reach new patients",
    icon: "📢",
  },
  {
    problem: "Administrative overload",
    solution: "Digital onboarding, e-prescriptions & records",
    icon: "📋",
  },
  {
    problem: "Desire for teleconsults & hybrid practice",
    solution: "Built-in telemedicine capabilities",
    icon: "💻",
  },
];

function ProblemCard({
  item,
  index,
  type,
}: {
  item: ProblemItem;
  index: number;
  type: "patient" | "doctor";
}) {
  return (
    <div
      className={`group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 card-hover stagger-${index + 1}`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Icon */}
      <div className="text-3xl mb-4">{item.icon}</div>

      {/* Problem */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 bg-[#E86339] rounded-full"></div>
          <span className="text-xs font-semibold text-[#E86339] uppercase tracking-wide">
            The Challenge
          </span>
        </div>
        <p className="text-[#2A474F] font-medium">{item.problem}</p>
      </div>

      {/* Arrow */}
      <div className="flex justify-center my-3">
        <svg
          className={`w-6 h-6 ${type === "patient" ? "text-[#3C949E]" : "text-[#30646E]"}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>

      {/* Solution */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <div
            className={`w-2 h-2 rounded-full ${type === "patient" ? "bg-[#3C949E]" : "bg-[#3AC0A0]"}`}
          ></div>
          <span
            className={`text-xs font-semibold uppercase tracking-wide ${type === "patient" ? "text-[#3C949E]" : "text-[#3AC0A0]"}`}
          >
            Our Solution
          </span>
        </div>
        <p
          className={`font-medium ${type === "patient" ? "text-[#30646E]" : "text-[#182D34]"}`}
        >
          {item.solution}
        </p>
      </div>

      {/* Hover gradient */}
      <div
        className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${
          type === "patient"
            ? "bg-gradient-to-br from-[#DBF1F2]/50 to-transparent"
            : "bg-gradient-to-br from-[#BCE3E5]/50 to-transparent"
        }`}
      ></div>
    </div>
  );
}

export default function ProblemSolution() {
  const [activeTab, setActiveTab] = useState<"patient" | "doctor">("patient");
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

  const problems = activeTab === "patient" ? patientProblems : doctorProblems;

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-[#FAFAFA] relative overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 pattern-grid opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="inline-block px-4 py-2 bg-[#DBF1F2] text-[#30646E] rounded-full text-sm font-semibold mb-4">
            Why Aumedix?
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2A474F] mb-4">
            Problems We <span className="gradient-text">Solve</span>
          </h2>
          <p className="text-lg text-[#71727A] max-w-2xl mx-auto">
            We understand the challenges in healthcare access. Here&apos;s how
            Aumedix transforms the experience.
          </p>
        </div>

        {/* Tab switcher */}
        <div
          className={`flex justify-center mb-12 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex bg-white rounded-full p-1.5 shadow-lg">
            <button
              onClick={() => setActiveTab("patient")}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === "patient"
                  ? "bg-[#3C949E] text-white shadow-md"
                  : "text-[#71727A] hover:text-[#3C949E]"
              }`}
            >
              <span className="flex items-center gap-2">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                For Patients
              </span>
            </button>
            <button
              onClick={() => setActiveTab("doctor")}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === "doctor"
                  ? "bg-[#30646E] text-white shadow-md"
                  : "text-[#71727A] hover:text-[#30646E]"
              }`}
            >
              <span className="flex items-center gap-2">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                For Doctors
              </span>
            </button>
          </div>
        </div>

        {/* Problem cards */}
        <div
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {problems.map((item, index) => (
            <ProblemCard
              key={`${activeTab}-${index}`}
              item={item}
              index={index}
              type={activeTab}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
