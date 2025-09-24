import React from "react";
import { FaUserFriends } from "react-icons/fa";
import { FaBookOpen } from "react-icons/fa6";

// placeholder images (replace with your assets)
import img1 from "../assets/bl-3.png";
import img2 from "../assets/as.jpg";
import instructor1 from "../assets/her.png"; // 👈 add these

const Courses = () => {
  const courses = [
    {
      id: 1,
      title: "Web Design & Development",
      category: "Web Design",
      price: "$580.00",
      classes: "20 Classes",
      students: "495 Students",
      rating: "4.9",
      image: img2,
      instructor: {
        name: "Morgan",
        avatar: instructor1,
      },
    },
    {
      id: 2,
      title: "Wireframing & Prototyping",
      category: "UI/UX Design",
      price: "$190.00",
      classes: "8 Classes",
      students: "402 Students",
      rating: "4.8",
      image: img2,
      instructor: {
        name: "Jessica Fox",
        avatar: instructor1,
      },
    },
    {
      id: 3,
      title: "Python For Data Science",
      category: "Data Science",
      price: "$432.00",
      classes: "16 Classes",
      students: "180 Students",
      rating: "4.9",
      image: img2,
      instructor: {
        name: "Alex Taylor",
        avatar: instructor1,
      },
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-purple-400 to-pink-300">
      {/* Section Header */}
      <div className="text-center mb-12 px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Our Popular Courses
        </h2>
        <p className="text-white/90 max-w-2xl mx-auto">
          Discover our most sought-after courses, carefully curated to meet the
          demands of today’s learners. Dive into engaging content crafted for
          success in every step of your educational journey.
        </p>
      </div>

      {/* Courses Grid */}
      <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-3 px-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition relative"
          >
            {/* Image */}
            <div className="relative">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-56 object-cover"
              />
              {/* Category Tag */}
              <span className="absolute top-1/8 left-4 bg-purple-600 text-white text-xs font-medium px-3 py-1 rounded-full shadow mt-3 ">
                {course.category}
              </span>
              {/* Rating */}
              <span className="absolute top-1/8 right-4 bg-white text-purple-600 font-semibold text-sm px-2 py-1 rounded shadow mt-3">
                ⭐ {course.rating}
              </span>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3 mt-5">
                {course.title}
              </h3>

              {/* Classes & Students */}
              <div className="flex items-center text-gray-500 text-sm mb-4 gap-6">
                <div className="flex items-center gap-2">
                  <FaBookOpen className="text-purple-500" />
                  <span>{course.classes}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaUserFriends className="text-purple-500" />
                  <span>{course.students}</span>
                </div>
              </div>

              {/* Price & Instructor */}
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-gray-900">
                  {course.price}
                </span>
                <div className="flex items-center gap-2">
                  <img
                    src={course.instructor.avatar}
                    alt={course.instructor.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="text-sm text-gray-700 font-medium">
                    {course.instructor.name}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Courses;
