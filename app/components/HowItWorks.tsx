"use client";

import { useEffect, useRef, useState } from "react";

interface Step {
  number: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const patientSteps: Step[] = [
  {
    number: 1,
    title: "Download & Sign Up",
    description: "Create your account in seconds with email or phone",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    ),
  },
  {
    number: 2,
    title: "Find Your Doctor",
    description: "Browse by specialty, location, or availability",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    number: 3,
    title: "Book Appointment",
    description: "Select your preferred date, time & confirm",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    number: 4,
    title: "Get Reminders",
    description: "Receive SMS/push notifications before your appointment",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
  },
  {
    number: 5,
    title: "Consult",
    description: "Visit the clinic or connect via telehealth",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    number: 6,
    title: "Follow Up",
    description: "Get prescriptions, book follow-ups, track your health",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
];

const doctorSteps: Step[] = [
  {
    number: 1,
    title: "Join Our Network",
    description: "Register your practice in under 3 days",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
      </svg>
    ),
  },
  {
    number: 2,
    title: "Set Availability",
    description: "Configure your weekly schedule & breaks",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    number: 3,
    title: "Receive Bookings",
    description: "Patients book directly through the app",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    number: 4,
    title: "Manage Patients",
    description: "Track patient records, history & appointments",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    number: 5,
    title: "Diagnose & Prescribe",
    description: "Upload prescriptions, add clinical notes",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    number: 6,
    title: "Grow Your Practice",
    description: "Reach more patients, reduce no-shows, increase revenue",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
];

function StepCard({
  step,
  index,
  isPatient,
}: {
  step: Step;
  index: number;
  isPatient: boolean;
}) {
  return (
    <div
      className="relative group"
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      {/* Connector line */}
      {index < 5 && (
        <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-[#D4D6DD] to-transparent z-0"></div>
      )}

      <div className="relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 card-hover border border-[#F3F3F3] z-10">
        {/* Step number */}
        <div
          className={`absolute -top-4 -left-4 w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white shadow-lg ${
            isPatient
              ? "bg-gradient-to-br from-[#3C949E] to-[#30646E]"
              : "bg-gradient-to-br from-[#30646E] to-[#182D34]"
          }`}
        >
          {step.number}
        </div>

        {/* Icon */}
        <div
          className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-colors ${
            isPatient
              ? "bg-[#DBF1F2] text-[#3C949E] group-hover:bg-[#BCE3E5]"
              : "bg-[#BCE3E5] text-[#30646E] group-hover:bg-[#DBF1F2]"
          }`}
        >
          {step.icon}
        </div>

        {/* Title */}
        <h3 className="font-heading text-lg font-bold text-[#2A474F] mb-2">
          {step.title}
        </h3>

        {/* Description */}
        <p className="text-[#71727A] text-sm">{step.description}</p>
      </div>
    </div>
  );
}

export default function HowItWorks() {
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

  const steps = activeTab === "patient" ? patientSteps : doctorSteps;

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="py-24 bg-[#FAFAFA] relative overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 pattern-dots opacity-30"></div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-[#DBF1F2] rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 left-0 w-64 h-64 bg-[#BCE3E5] rounded-full blur-3xl opacity-40"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="inline-block px-4 py-2 bg-[#3AC0A0]/20 text-[#3AC0A0] rounded-full text-sm font-semibold mb-4">
            Simple Process
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2A474F] mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-lg text-[#71727A] max-w-2xl mx-auto">
            Get started in just a few simple steps. Healthcare has never been
            this easy.
          </p>
        </div>

        {/* Tab switcher */}
        <div
          className={`flex justify-center mb-16 transition-all duration-700 delay-200 ${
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
              For Patients
            </button>
            <button
              onClick={() => setActiveTab("doctor")}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === "doctor"
                  ? "bg-[#30646E] text-white shadow-md"
                  : "text-[#71727A] hover:text-[#30646E]"
              }`}
            >
              For Doctors
            </button>
          </div>
        </div>

        {/* Steps grid */}
        <div
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {steps.map((step, index) => (
            <StepCard
              key={`${activeTab}-${index}`}
              step={step}
              index={index}
              isPatient={activeTab === "patient"}
            />
          ))}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-16 transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <a
            href={activeTab === "patient" ? "#download" : "#for-doctors"}
            className={`inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-xl ${
              activeTab === "patient"
                ? "bg-gradient-to-r from-[#3C949E] to-[#30646E]"
                : "bg-gradient-to-r from-[#30646E] to-[#182D34]"
            }`}
          >
            {activeTab === "patient" ? "Get Started Now" : "Join Our Network"}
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
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
