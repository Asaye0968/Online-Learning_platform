import React, { useState } from "react";
import { FiSearch, FiBook, FiClock, FiUser, FiVideo } from "react-icons/fi";

const OnlineLearning = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const benefits = [
    {
      icon: <FiBook className="text-3xl text-blue-600" />,
      title: "Online Degrees",
      description: "Each assembled segment finds the concept of your family, spinning doors to a world of possibilities."
    },
    {
      icon: <FiClock className="text-3xl text-green-600" />,
      title: "Short Courses",
      description: "Enlarges your skills with our complex and focussed cyber measures designed for a job and afterthe learning."
    },
    {
      icon: <FiUser className="text-3xl text-purple-600" />,
      title: "Training From Experts",
      description: "However yourself in knowledge with industry experts guiding you through minds or arguments."
    },
    {
      icon: <FiVideo className="text-3xl text-red-600" />,
      title: "1.5k+ Video Courses",
      description: "Echo into a vast history of over 10s video courses providing starts diligently offering a cloud learning experience"
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    // Handle search functionality here
    console.log("Searching for:", searchQuery);
  };

  return (
    <section className="bg-gradient-to-br from-gray-50 to-blue-50 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Search Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Search Courses</h2>
          <p className="text-lg text-gray-600 mb-8">Q. Search for over 50+ courses</p>
          
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FiSearch className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="What do you want to learn today?"
                className="block w-full pl-12 pr-4 py-4 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition-colors duration-300"
              >
                Search
              </button>
            </div>
          </form>
        </div>

        {/* Benefits Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Benefits From Our Online</h2>
          <h3 className="text-4xl font-bold text-blue-600 mb-6">Learning</h3>
          <div className="w-24 h-1 bg-blue-500 mx-auto mb-8"></div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                {benefit.icon}
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3 text-center">
                {benefit.title}
              </h4>
              <p className="text-gray-600 text-center leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section (Optional) */}
        <div className="mt-16 bg-white rounded-xl shadow-lg p-8 max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600">50+</div>
              <div className="text-gray-600">Courses Available</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600">1.5k+</div>
              <div className="text-gray-600">Video Courses</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600">100+</div>
              <div className="text-gray-600">Expert Instructors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-600">10k+</div>
              <div className="text-gray-600">Happy Students</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OnlineLearning