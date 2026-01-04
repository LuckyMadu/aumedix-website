"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function CTA() {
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
    <section ref={sectionRef} id="download" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Patient CTA */}
        <div
          className={`relative rounded-3xl overflow-hidden mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#3C949E] via-[#30646E] to-[#182D34] animate-gradient"></div>
          <div className="absolute inset-0 pattern-dots opacity-10"></div>

          {/* Floating elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>

          <div className="relative z-10 p-8 md:p-12 lg:p-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Text content */}
              <div className="text-center lg:text-left">
                <span className="inline-block px-4 py-2 bg-white/20 text-white rounded-full text-sm font-semibold mb-6 backdrop-blur-sm">
                  For Patients
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                  Book Your Doctor in One Tap
                </h2>
                <p className="text-lg text-white/90 mb-8 max-w-lg">
                  No more waiting rooms. No more phone calls. Healthcare at your
                  fingertips.
                </p>

                {/* App store buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <a
                    href="#"
                    className="flex items-center justify-center gap-3 px-6 py-4 bg-white rounded-xl hover:bg-[#F1FAFA] transition-all duration-300 hover:-translate-y-1 shadow-lg group"
                  >
                    <svg
                      className="w-8 h-8 text-[#182D34]"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                    </svg>
                    <div className="text-left">
                      <div className="text-xs text-[#71727A]">Download on the</div>
                      <div className="text-base font-bold text-[#182D34]">
                        App Store
                      </div>
                    </div>
                  </a>
                  <a
                    href="#"
                    className="flex items-center justify-center gap-3 px-6 py-4 bg-white rounded-xl hover:bg-[#F1FAFA] transition-all duration-300 hover:-translate-y-1 shadow-lg group"
                  >
                    <svg
                      className="w-8 h-8 text-[#182D34]"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M3.609 1.814L13.792 12 3.609 22.186c-.181-.085-.31-.265-.31-.486V2.3c0-.221.129-.401.31-.486zm10.889 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626c.502.291.502 1.022 0 1.313l-2.807 1.626-2.535-2.535 2.535-2.03zM4.663 2.854L15.6 9.187l-2.302 2.302-8.635-8.635z" />
                    </svg>
                    <div className="text-left">
                      <div className="text-xs text-[#71727A]">Get it on</div>
                      <div className="text-base font-bold text-[#182D34]">
                        Google Play
                      </div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Phone mockup */}
              <div className="hidden lg:flex justify-center">
                <div className="relative">
                  <div className="w-64 h-[500px] bg-[#182D34] rounded-[3rem] p-2 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                    <div className="w-full h-full bg-gradient-to-b from-[#3C949E] to-[#30646E] rounded-[2.5rem] overflow-hidden relative">
                      <div className="absolute inset-0 bg-white m-1 rounded-[2.25rem]">
                        <div className="h-full flex flex-col items-center justify-center p-6">
                          <div className="w-24 h-24 relative mb-4">
                            <Image
                              src="/icon.png"
                              alt="Aumedix Logo"
                              width={96}
                              height={96}
                              className="object-contain"
                            />
                          </div>
                          <h3 className="font-heading text-xl font-bold text-[#2A474F] mb-2">
                            Aumedix
                          </h3>
                          <p className="text-sm text-[#71727A] text-center">
                            Your Family Health Partner
                          </p>
                        </div>
                      </div>
                      <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-[#182D34] rounded-full"></div>
                    </div>
                  </div>

                  {/* Decorative elements */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#BCE3E5]/50 rounded-full blur-xl"></div>
                  <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#DBF1F2]/50 rounded-full blur-xl"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Doctor CTA */}
        <div
          id="for-doctors"
          className={`relative rounded-3xl overflow-hidden transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#30646E] via-[#182D34] to-[#3C949E] animate-gradient"></div>
          <div className="absolute inset-0 pattern-grid opacity-10"></div>

          {/* Floating elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>

          <div className="relative z-10 p-8 md:p-12 lg:p-16">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block px-4 py-2 bg-white/20 text-white rounded-full text-sm font-semibold mb-6 backdrop-blur-sm">
                For Doctors
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                Grow Your Practice Digitally
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Join 500+ doctors who&apos;ve transformed their practice with
                Aumedix. Onboarding takes less than 3 days.
              </p>

              {/* Benefits grid */}
              <div className="grid sm:grid-cols-3 gap-6 mb-10">
                {[
                  { icon: "📈", text: "Reach New Patients" },
                  { icon: "⏰", text: "Reduce No-Shows" },
                  { icon: "💳", text: "Easy Payments" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10"
                  >
                    <span className="text-2xl mb-2 block">{item.icon}</span>
                    <span className="text-white font-medium">{item.text}</span>
                  </div>
                ))}
              </div>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#30646E] rounded-full font-semibold hover:bg-[#F1FAFA] transition-all duration-300 hover:-translate-y-1 shadow-lg"
                >
                  Join as a Doctor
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
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-white border-2 border-white/50 rounded-full font-semibold hover:bg-white/10 transition-all duration-300"
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
