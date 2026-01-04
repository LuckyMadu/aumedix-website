"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 hero-gradient"></div>
      <div className="absolute inset-0 pattern-dots opacity-30"></div>

      {/* Decorative shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#BCE3E5] rounded-full blur-3xl opacity-40 animate-float"></div>
      <div
        className="absolute bottom-20 right-10 w-96 h-96 bg-[#DBF1F2] rounded-full blur-3xl opacity-40 animate-float"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="absolute top-1/2 left-1/3 w-64 h-64 bg-[#3AC0A0]/20 rounded-full blur-3xl opacity-30 animate-float"
        style={{ animationDelay: "4s" }}
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div
            className={`text-center lg:text-left transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm mb-6">
              <span className="w-2 h-2 bg-[#3AC0A0] rounded-full animate-pulse"></span>
              <span className="text-sm font-medium text-[#2A474F]">
                Your Family Health Partner
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2A474F] mb-6 leading-tight">
              Healthcare Made{" "}
              <span className="gradient-text">Simple, Accessible</span> &{" "}
              <span className="text-[#3C949E]">Affordable</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-[#71727A] mb-8 max-w-xl mx-auto lg:mx-0">
              Connect with trusted doctors, book appointments instantly, and
              manage your family&apos;s health – all in one seamless platform.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <a href="#download" className="btn-primary inline-flex items-center justify-center gap-2 group">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
                Download the App
              </a>
              <a href="#for-doctors" className="btn-secondary inline-flex items-center justify-center gap-2">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                For Doctors – Join Our Network
              </a>
            </div>

            {/* App Store Badges */}
            <div className="flex items-center gap-4 justify-center lg:justify-start">
              <a
                href="#"
                className="flex items-center gap-3 px-5 py-3 bg-[#182D34] rounded-xl hover:bg-[#2A474F] transition-colors group"
              >
                <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
                <div className="text-left">
                  <div className="text-xs text-[#ABABAB]">Download on the</div>
                  <div className="text-sm font-semibold text-white">
                    App Store
                  </div>
                </div>
              </a>
              <a
                href="#"
                className="flex items-center gap-3 px-5 py-3 bg-[#182D34] rounded-xl hover:bg-[#2A474F] transition-colors group"
              >
                <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.609 22.186c-.181-.085-.31-.265-.31-.486V2.3c0-.221.129-.401.31-.486zm10.889 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626c.502.291.502 1.022 0 1.313l-2.807 1.626-2.535-2.535 2.535-2.03zM4.663 2.854L15.6 9.187l-2.302 2.302-8.635-8.635z" />
                </svg>
                <div className="text-left">
                  <div className="text-xs text-[#ABABAB]">Get it on</div>
                  <div className="text-sm font-semibold text-white">
                    Google Play
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* App Preview */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="relative flex justify-center">
              {/* Phone mockup 1 */}
              <div className="relative z-20 transform -rotate-6 hover:rotate-0 transition-transform duration-500">
                <div className="w-64 sm:w-72 h-[500px] sm:h-[550px] bg-[#182D34] rounded-[3rem] p-2 shadow-2xl animate-pulse-glow">
                  <div className="w-full h-full bg-gradient-to-b from-[#3C949E] to-[#30646E] rounded-[2.5rem] overflow-hidden relative">
                    {/* Screen content */}
                    <div className="absolute inset-0 bg-white m-1 rounded-[2.25rem] overflow-hidden">
                      <div className="h-full p-4">
                        <div className="flex items-center gap-2 mb-4">
                          <div className="w-10 h-10 rounded-full bg-[#DBF1F2]"></div>
                          <div>
                            <div className="w-24 h-3 bg-[#D4D6DD] rounded"></div>
                            <div className="w-16 h-2 bg-[#F3F3F3] rounded mt-1"></div>
                          </div>
                        </div>
                        <div className="w-full h-32 bg-gradient-to-r from-[#DBF1F2] to-[#BCE3E5] rounded-xl mb-4"></div>
                        <div className="grid grid-cols-2 gap-3 mb-4">
                          {[1, 2, 3, 4].map((i) => (
                            <div
                              key={i}
                              className="h-16 bg-[#FAFAFA] rounded-xl border border-[#F3F3F3]"
                            ></div>
                          ))}
                        </div>
                        <div className="space-y-3">
                          {[1, 2, 3].map((i) => (
                            <div
                              key={i}
                              className="flex items-center gap-3 p-3 bg-[#FAFAFA] rounded-xl"
                            >
                              <div className="w-12 h-12 bg-[#DBF1F2] rounded-full"></div>
                              <div className="flex-1">
                                <div className="w-20 h-3 bg-[#D4D6DD] rounded"></div>
                                <div className="w-14 h-2 bg-[#F3F3F3] rounded mt-1"></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    {/* Notch */}
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-[#182D34] rounded-full"></div>
                  </div>
                </div>
              </div>

              {/* Phone mockup 2 */}
              <div className="absolute right-0 sm:right-8 top-12 z-10 transform rotate-6 hover:rotate-0 transition-transform duration-500">
                <div className="w-56 sm:w-64 h-[440px] sm:h-[480px] bg-[#182D34] rounded-[2.5rem] p-2 shadow-xl opacity-80">
                  <div className="w-full h-full bg-gradient-to-b from-[#30646E] to-[#3C949E] rounded-[2rem] overflow-hidden relative">
                    <div className="absolute inset-0 bg-white m-1 rounded-[1.75rem] overflow-hidden">
                      <div className="h-full p-3">
                        <div className="w-full h-24 bg-gradient-to-r from-[#BCE3E5] to-[#DBF1F2] rounded-lg mb-3"></div>
                        <div className="space-y-2">
                          {[1, 2, 3, 4].map((i) => (
                            <div
                              key={i}
                              className="h-14 bg-[#FAFAFA] rounded-lg"
                            ></div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <div
              className="absolute top-10 -left-4 bg-white rounded-2xl shadow-xl p-4 animate-float hidden sm:block"
              style={{ animationDelay: "1s" }}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#3AC0A0]/20 rounded-full flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-[#3AC0A0]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#2A474F]">
                    Appointment Confirmed
                  </div>
                  <div className="text-xs text-[#71727A]">Dr. Perera, 10:30 AM</div>
                </div>
              </div>
            </div>

            <div
              className="absolute bottom-20 -left-8 bg-white rounded-2xl shadow-xl p-4 animate-float hidden sm:block"
              style={{ animationDelay: "3s" }}
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 bg-[#DBF1F2] rounded-full border-2 border-white"
                    ></div>
                  ))}
                </div>
                <div className="text-sm font-medium text-[#2A474F]">
                  500+ Doctors Online
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[#ABABAB] rounded-full flex items-start justify-center pt-2">
            <div className="w-1.5 h-3 bg-[#ABABAB] rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
