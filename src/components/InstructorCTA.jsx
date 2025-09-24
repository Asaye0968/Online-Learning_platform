import React from "react";
import seek from "../assets/stud.jpg";

function InstructorCTA() {
  return (
    <section className="py-20 bg-pink-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Left Column */}
          <div className="md:w-1/2">
            <h3 className="text-4xl font-bold text-gray-900 leading-snug mb-4">
              If You Are A Certified Teacher <br />
              <span className="text-purple-600">Then Become An Instructor</span>
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Unlock the opportunity to inspire and educate by joining our team
              of instructors. If you're a certified teacher, elevate your impact
              and share your expertise with learners worldwide.
            </p>

            <h4 className="text-xl font-bold text-gray-900 mb-4">
              Enjoy Many Perks
            </h4>

            {/* Professional List without icons */}
            <div className="grid grid-cols-2 gap-y-4 gap-x-6 mb-8">
              {[
                "Global Impact",
                "Creative Freedom",
                "Flexible Schedule",
                "Monetize Your Expertise",
                "Innovative Teaching Tools",
                "Professional Development",
                "Recognition & Reputation",
                "Networking Opportunities",
              ].map((perk, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition"
                >
                  <span className="text-green-600 font-bold">✔</span>
                  <span className="text-gray-700">{perk}</span>
                </div>
              ))}
            </div>

            <button className="px-8 py-3 bg-purple-500 text-white rounded-lg shadow hover:bg-purple-600 transition">
              Become an Instructor
            </button>
          </div>

          {/* Right Column - Image with rounded bottom shape */}
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-72 h-80">
              {/* Background Shape */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8/6 h-full bg-gradient-to-br from-purple-200 to-pink-800 rounded-b-[9999px]"></div>

              {/* Instructor Image */}
              <img
                src={seek}
                alt="Instructor"
                className="absolute top-0 left-1/2 -translate-x-1/2  h-full object-cover rounded-b-[9999px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InstructorCTA;
