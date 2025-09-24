import React from "react";
import Banner from "../assets/cross.jpg";
import two from "../assets/her.png";

const Hero = () => {
  return (
    <section className="bg-[#f8f5ff] text-gray-900 py-10 sm:py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* ---------- LEFT CONTENT ---------- */}
          <div className="text-center lg:text-left">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6 text-gray-900">
              Develop your skills in a new and unique way
            </h1>

            <p className="text-sm sm:text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-md mx-auto lg:mx-0">
              Explore a transformative approach to skill development on our
              online learning platform. Uncover a new realm of learning
              experiences and elevate your expertise in unique ways.
            </p>

            <div className="flex justify-center lg:justify-start flex-wrap gap-4">
              <button className="bg-[#c084fc] hover:bg-[#a855f7] transition-colors text-white px-6 sm:px-7 py-3 rounded-full font-semibold shadow-md">
                Enroll Now
              </button>
              <button className="bg-white hover:bg-gray-100 transition-colors text-gray-800 px-6 sm:px-7 py-3 rounded-full font-semibold shadow-md">
                Watch Video
              </button>
            </div>
          </div>

          {/* ---------- RIGHT CONTENT ---------- */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[280px] sm:max-w-sm md:max-w-md lg:max-w-lg">
              {/* Decorative circle */}
              <div className="absolute inset-0 flex items-center justify-center ">
                <div className="
                  rounded-full bg-gradient-to-br from-[#e9d5ff] to-[#d8b4fe]
                  border-4 sm:border-6 md:border-8 border-white
                  w-[200px] h-[200px] sm:w-[260px] sm:h-[260px] md:w-[320px] md:h-[320px]
                " />
              </div>

              {/* Main image */}
              <img
                src={Banner}
                alt="Hero"
                className="relative z-10 mx-auto w-[160px] sm:w-[220px] md:w-[280px] lg:w-[320px] rounded-xl  rounded-t-[9999px] object-cover shadow-lg"
              />

              {/* Floating: 50+ Online Courses */}
              <div className="absolute -top-4 sm:top-2 left-1 sm:left-4 bg-white p-2 sm:p-3 rounded-xl shadow-lg w-32 sm:w-44 z-20">
                <div className="flex items-center gap-3">
                  <img src={two} alt="Icon" className="w-6 h-6 sm:w-8 sm:h-8" />
                  <div>
                    <p className="text-[#a855f7] font-bold text-sm sm:text-lg">
                      50+
                    </p>
                    <p className="font-semibold text-gray-800 text-xs sm:text-base">
                      Online Courses
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating: CEO */}
              <div className="absolute -bottom-4 sm:bottom-2 left-1 sm:left-4 bg-white p-2 sm:p-3 rounded-xl shadow-lg w-32 sm:w-44 z-20">
                <div className="flex items-center gap-3">
                  <img src={two} alt="Icon" className="w-6 h-6 sm:w-8 sm:h-8" />
                  <div>
                    <p className="text-[#a855f7] font-bold text-sm sm:text-lg">
                      George Cross
                    </p>
                    <p className="text-[10px] sm:text-xs text-gray-500 mb-1">
                      CEO & Founder
                    </p>
                    <button className="bg-[#a855f7] text-white text-[10px] sm:text-xs px-2 py-1 rounded-full">
                      Join Channel
                    </button>
                  </div>
                </div>
              </div>

              {/* Floating: Students */}
              <div className="absolute top-1/2 -translate-y-1/2 right-1 sm:right-4 bg-white p-2 sm:p-3 rounded-xl shadow-lg w-28 sm:w-36 z-20">
                <div className="text-center">
                  <p className="font-bold text-sm sm:text-lg text-[#a855f7] mb-1">
                    10K+
                  </p>
                  <p className="text-[10px] sm:text-sm text-gray-700 mb-2">
                    Online Students
                  </p>
                  <div className="flex justify-center -space-x-1 sm:-space-x-2">
                    {[...Array(3)].map((_, i) => (
                      <img
                        key={i}
                        src={two}
                        alt="Student"
                        className="w-5 h-5 sm:w-7 sm:h-7 rounded-full border-2 border-white"
                      />
                    ))}
                    <div className="w-5 h-5 sm:w-7 sm:h-7 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center">
                      <span className="text-[9px] sm:text-xs font-bold text-gray-600">
                        +
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* ---------- END RIGHT ---------- */}
        </div>
      </div>
    </section>
  );
};

export default Hero;
