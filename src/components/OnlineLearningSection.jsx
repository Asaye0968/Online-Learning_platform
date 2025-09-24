import React from "react";
import sam from "../assets/man.jpg";
import teddy from "../assets/student.jpg";
import semira from "../assets/crrr.jpg";
import mekdes from "../assets/stud.jpg";
import { FiSearch, FiBookOpen, FiVideo, FiUserCheck, FiAward } from "react-icons/fi";

const OnlineLearningSection = () => {
  return (
    <section className="bg-[#f8f5ff] py-12 md:py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* ---------- HEADER ---------- */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Search Courses
          </h1>

          <div className="max-w-xl mx-auto relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400 text-lg" />
            <input
              type="text"
              placeholder="Search for over 50+ courses"
              className="w-full pl-12 pr-32 py-3 rounded-full border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-sm text-gray-700 placeholder-gray-400"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold px-6 py-2 rounded-full transition">
              Search
            </button>
          </div>
        </div>

        {/* ---------- MAIN GRID ---------- */}
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* LEFT: 2x2 Image grid */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <div
              className="grid grid-cols-2 grid-rows-2 rounded-[2rem] overflow-hidden border-2 border-dashed border-purple-300
                          w-[260px] sm:w-[320px] md:w-[380px] aspect-square"
            >
              <div className="bg-pink-200">
                <img src={sam} alt="Student 1" className="w-full h-full object-cover" />
              </div>
              <div className="bg-purple-200">
                <img src={teddy} alt="Student 2" className="w-full h-full object-cover" />
              </div>
              <div className="bg-yellow-200">
                <img src={semira} alt="Student 3" className="w-full h-full object-cover" />
              </div>
              <div className="bg-pink-100">
                <img src={mekdes} alt="Student 4" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          {/* RIGHT: Benefits */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              <span className="text-purple-600">Benefits</span> From Our Online Learning
            </h2>

            <div className="space-y-6">
              {[
                {
                  icon: <FiAward />,
                  title: "Online Degrees",
                  desc: "Earn accredited degrees from the comfort of your home, opening doors to a world of possibilities.",
                  color: "text-purple-500 bg-purple-100",
                },
                {
                  icon: <FiBookOpen />,
                  title: "Short Courses",
                  desc: "Enhance your skills quickly with concise and focused short courses.",
                  color: "text-pink-500 bg-pink-100",
                },
                {
                  icon: <FiUserCheck />,
                  title: "Training From Experts",
                  desc: "Learn directly from industry experts with engaging, hands-on lessons.",
                  color: "text-indigo-500 bg-indigo-100",
                },
                {
                  icon: <FiVideo />,
                  title: "1.5k+ Video Courses",
                  desc: "Access a massive library of 1,500+ video courses covering every subject imaginable.",
                  color: "text-red-500 bg-red-100",
                },
              ].map(({ icon, title, desc, color }, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full ${color}`}>
                    {React.cloneElement(icon, { className: "w-5 h-5" })}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                    <p className="text-gray-600 mt-1 text-sm sm:text-base">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OnlineLearningSection;
