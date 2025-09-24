import React, { useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaQuoteLeft, FaStar } from 'react-icons/fa';

const Testimonials= () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      text: "Students have to say about how homework they started represents that stress, not growth. Exercise learners do impact on successful student performance.",
      category: "About Assignment",
      points: [
        "Students are working in courses at the academy.",
        "Students will organize a teacher for the Academy to understand experiences."
      ]
    },
    {
      id: 2,
      text: "Students can learn from students' grades and taught learning through their basic professional skills and experience goals.",
      category: "Study Chest",
      points: [
        "Courses available for all skill levels",
        "Professional skills development",
        "Experience-based learning goals"
      ]
    },
    {
      id: 3,
      text: "Having accomplished the professional excellence and skills better opportunities in the course has been essential key achievements.",
      category: "Approach: Achievable Performance",
      points: [
        "Professional excellence development",
        "Better career opportunities",
        "Essential key achievements"
      ]
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const current = testimonials[currentTestimonial];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Student's Testimonials
          </h1>
          <div className="flex items-center justify-center mb-6">
            <div className="w-24 h-1 bg-blue-500"></div>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            WHAT ARE YOU DO? Discover what our students have to say about their learning journey.
          </p>
        </div>

        {/* Main Testimonial Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-12">
          {/* Testimonial Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 relative">
            {/* Quote Icon */}
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
              <FaQuoteLeft className="text-white text-xl" />
            </div>
            
            {/* Rating Stars */}
            <div className="flex items-center mb-6">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar key={star} className="text-yellow-400 w-5 h-5" />
              ))}
            </div>

            {/* Testimonial Text */}
            <p className="text-gray-700 text-lg leading-relaxed mb-6 italic">
              "{current.text}"
            </p>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button 
                  onClick={prevTestimonial}
                  className="w-12 h-12 rounded-full bg-gray-100 hover:bg-blue-500 hover:text-white transition-all duration-300 flex items-center justify-center"
                >
                  <FaChevronLeft />
                </button>
                <button 
                  onClick={nextTestimonial}
                  className="w-12 h-12 rounded-full bg-gray-100 hover:bg-blue-500 hover:text-white transition-all duration-300 flex items-center justify-center"
                >
                  <FaChevronRight />
                </button>
              </div>
              
              {/* Counter */}
              <div className="text-gray-500 font-medium">
                {currentTestimonial + 1} / {testimonials.length}
              </div>
            </div>
          </div>

          {/* Category Details */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <span className="w-3 h-3 bg-blue-500 rounded-full mr-3"></span>
              {current.category}
            </h3>
            
            <ul className="space-y-4">
              {current.points.map((point, index) => (
                <li key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-blue-300 rounded-full mt-2 mr-3"></div>
                  <span className="text-gray-700">{point}</span>
                </li>
              ))}
            </ul>

            {/* Progress Section */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">Course Completion</span>
                <span className="text-sm font-bold text-blue-600">30%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: '30%' }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">30 (1) - Progress Tracking</p>
            </div>
          </div>
        </div>

        {/* Additional Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-500">
            <h4 className="font-semibold text-gray-900 mb-2">Learning Impact</h4>
            <p className="text-gray-600 text-sm">
              Students experience real growth through practical assignments and professional guidance.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-green-50 rounded-xl p-6 border-l-4 border-green-500">
            <h4 className="font-semibold text-gray-900 mb-2">Skill Development</h4>
            <p className="text-gray-600 text-sm">
              Comprehensive courses designed to enhance professional skills and career opportunities.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-purple-50 rounded-xl p-6 border-l-4 border-purple-500">
            <h4 className="font-semibold text-gray-900 mb-2">Achievement Focus</h4>
            <p className="text-gray-600 text-sm">
              Focus on achievable performance metrics that lead to tangible results and success.
            </p>
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-12 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentTestimonial ? 'bg-blue-500' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials