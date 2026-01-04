"use client";

import { useEffect, useRef, useState } from "react";

interface Feature {
  title: string;
  headline: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  color: "primary" | "accent" | "success";
}

const patientFeatures: Feature[] = [
  {
    title: "Smart Dashboard",
    headline: "Your Health Hub at a Glance",
    description:
      "Personalized greeting with upcoming appointments, quick actions, and health tips.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
        />
      </svg>
    ),
    features: [
      "Personalized greeting & overview",
      "Quick actions for common tasks",
      "Health tips carousel",
      "Care team at a glance",
    ],
    color: "primary",
  },
  {
    title: "Find Doctors",
    headline: "Trusted Doctors, Just a Tap Away",
    description:
      "Browse verified specialists with advanced filters and comprehensive profiles.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
    ),
    features: [
      "Verified specialists",
      "Advanced filters & sorting",
      "Qualifications & reviews",
      "Transparent consultation fees",
    ],
    color: "accent",
  },
  {
    title: "Easy Booking",
    headline: "Book in 3 Simple Steps",
    description:
      "Select date & time, fill quick form, and confirm your appointment instantly.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
    features: [
      "Real-time slot availability",
      "Smart form validation",
      "Instant confirmation",
      "Push notifications",
    ],
    color: "success",
  },
  {
    title: "Family Health",
    headline: "One App, Your Whole Family's Health",
    description:
      "Manage health profiles for kids, parents & dependents under one account.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
    features: [
      "Multiple family profiles",
      "Centralized medical records",
      "Shared appointment history",
      "Easy record sharing",
    ],
    color: "primary",
  },
  {
    title: "Health Tools",
    headline: "Track & Monitor Your Health",
    description:
      "BMI calculator, health history tracking, and visual charts at your fingertips.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
    features: [
      "BMI calculator with categories",
      "Health history tracking",
      "Visual charts & trends",
      "Share records with doctors",
    ],
    color: "accent",
  },
  {
    title: "Appointments Hub",
    headline: "Never Miss an Appointment",
    description:
      "View upcoming, completed, and cancelled appointments with push reminders.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
        />
      </svg>
    ),
    features: [
      "Upcoming appointments view",
      "Completed visit history",
      "Cancellation tracking",
      "Smart reminders",
    ],
    color: "success",
  },
];

const doctorFeatures: Feature[] = [
  {
    title: "Doctor Dashboard",
    headline: "Your Practice at a Glance",
    description:
      "Today's schedule overview, quick actions, and patient status indicators.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
        />
      </svg>
    ),
    features: [
      "Personalized welcome",
      "Today's schedule overview",
      "Quick patient actions",
      "Status indicators",
    ],
    color: "accent",
  },
  {
    title: "Patient Management",
    headline: "Manage Patients Effortlessly",
    description:
      "Searchable database, patient stats, and quick actions all in one place.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>
    ),
    features: [
      "Searchable patient database",
      "Patient statistics",
      "Quick call/message actions",
      "Filter by status/condition",
    ],
    color: "primary",
  },
  {
    title: "Quick Onboarding",
    headline: "Register Patients in Seconds",
    description:
      "Streamlined registration with smart validation and expandable profiles.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
        />
      </svg>
    ),
    features: [
      "Streamlined forms",
      "Essential fields first",
      "Expandable details",
      "Data validation",
    ],
    color: "success",
  },
  {
    title: "E-Prescriptions",
    headline: "Digitize Your Prescriptions",
    description:
      "Upload handwritten prescriptions, add notes, and complete diagnoses digitally.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
    features: [
      "Prescription upload",
      "Camera integration",
      "Follow-up notes",
      "One-tap completion",
    ],
    color: "accent",
  },
  {
    title: "Smart Scheduling",
    headline: "Take Control of Your Schedule",
    description:
      "Month, week, and agenda views with drag & drop and holiday integration.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
    features: [
      "Multiple view modes",
      "Drag & drop slots",
      "Copy to future weeks",
      "Holiday integration",
    ],
    color: "primary",
  },
  {
    title: "Availability Setup",
    headline: "Set Your Availability, Your Way",
    description:
      "Weekly schedules, pause periods, and multi-location support.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    features: [
      "Weekly schedules",
      "Vacation/break periods",
      "Visual slot editing",
      "Multi-clinic support",
    ],
    color: "success",
  },
];

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const colorClasses = {
    primary: {
      bg: "from-[#DBF1F2] to-[#BCE3E5]/50",
      icon: "bg-[#3C949E] text-white",
      accent: "text-[#3C949E]",
      check: "bg-[#3C949E]",
    },
    accent: {
      bg: "from-[#BCE3E5] to-[#DBF1F2]/50",
      icon: "bg-[#30646E] text-white",
      accent: "text-[#30646E]",
      check: "bg-[#30646E]",
    },
    success: {
      bg: "from-[#3AC0A0]/20 to-[#3AC0A0]/5",
      icon: "bg-[#3AC0A0] text-white",
      accent: "text-[#3AC0A0]",
      check: "bg-[#3AC0A0]",
    },
  };

  const colors = colorClasses[feature.color];

  return (
    <div
      className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 card-hover border border-[#F3F3F3]"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Gradient background on hover */}
      <div
        className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${colors.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
      ></div>

      <div className="relative z-10">
        {/* Icon */}
        <div
          className={`w-16 h-16 ${colors.icon} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
        >
          {feature.icon}
        </div>

        {/* Title */}
        <span
          className={`text-sm font-semibold ${colors.accent} uppercase tracking-wider`}
        >
          {feature.title}
        </span>

        {/* Headline */}
        <h3 className="font-heading text-xl font-bold text-[#2A474F] mt-2 mb-3">
          {feature.headline}
        </h3>

        {/* Description */}
        <p className="text-[#71727A] mb-6">{feature.description}</p>

        {/* Feature list */}
        <ul className="space-y-3">
          {feature.features.map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-sm text-[#494A50]">
              <div
                className={`w-5 h-5 rounded-full ${colors.check} flex items-center justify-center flex-shrink-0`}
              >
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Features() {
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

  const features = activeTab === "patient" ? patientFeatures : doctorFeatures;

  return (
    <section
      ref={sectionRef}
      id="features"
      className="py-24 relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#DBF1F2] rounded-full blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#BCE3E5] rounded-full blur-3xl opacity-30 translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="inline-block px-4 py-2 bg-[#BCE3E5] text-[#30646E] rounded-full text-sm font-semibold mb-4">
            Powerful Features
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2A474F] mb-4">
            Everything You <span className="gradient-text">Need</span>
          </h2>
          <p className="text-lg text-[#71727A] max-w-2xl mx-auto">
            Discover the powerful features that make healthcare management
            simple and efficient.
          </p>
        </div>

        {/* Tab switcher */}
        <div
          className={`flex justify-center mb-12 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex bg-[#F3F3F3] rounded-full p-1.5">
            <button
              onClick={() => setActiveTab("patient")}
              className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === "patient"
                  ? "bg-white text-[#3C949E] shadow-md"
                  : "text-[#71727A] hover:text-[#2A474F]"
              }`}
            >
              Patient App
            </button>
            <button
              onClick={() => setActiveTab("doctor")}
              className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === "doctor"
                  ? "bg-white text-[#30646E] shadow-md"
                  : "text-[#71727A] hover:text-[#2A474F]"
              }`}
            >
              Doctor App
            </button>
          </div>
        </div>

        {/* Feature cards */}
        <div
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {features.map((feature, index) => (
            <FeatureCard
              key={`${activeTab}-${index}`}
              feature={feature}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
