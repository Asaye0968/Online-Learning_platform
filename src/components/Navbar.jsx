import React, { useState, useEffect, useRef } from "react";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const dropdownRef = useRef(null);

  const dropdownData = {
    Courses: ["Web Development", "Data Science", "UI/UX Design", "Digital Marketing"],
    Teachers: ["John Doe", "Sarah Smith", "David Lee", "Emma Johnson"],
    Offers: ["50% Off - New Users", "Refer & Earn", "Free Trial for 7 Days"],
  };

  const navigationItems = [
    { name: "Courses", dropdown: true },
    { name: "Teachers", dropdown: true },
    { name: "Offers", dropdown: true },
    { name: "Contact", dropdown: false },
  ];

  // Close dropdown if clicking outside (desktop only)
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <h1 className="text-2xl font-bold text-gray-900">Etech.</h1>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8" ref={dropdownRef}>
            {navigationItems.map((item) => (
              <div key={item.name} className="relative">
                <button
                  onClick={() =>
                    setActiveDropdown(activeDropdown === item.name ? null : item.name)
                  }
                  className="flex items-center text-gray-700 hover:text-blue-600 transition-colors duration-200"
                >
                  {item.name}
                  {item.dropdown && (
                    <FiChevronDown
                      className={`ml-1 transition-transform duration-300 ${
                        activeDropdown === item.name ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </button>

                {/* Desktop Dropdown */}
                {item.dropdown && (
                  <div
                    className={`absolute top-full left-0 mt-2 w-52 bg-white rounded-md shadow-lg overflow-hidden transform transition-all duration-300 origin-top 
                      ${
                        activeDropdown === item.name
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-95 pointer-events-none"
                      }
                    `}
                  >
                    {dropdownData[item.name]?.map((option, index) => (
                      <a
                        key={index}
                        href={`#${option.toLowerCase().replace(/\s+/g, "-")}`}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                      >
                        {option}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-700 hover:text-blue-600 px-4 py-2 transition-colors rounded-lg bg-amber-400">
              Sign in
            </button>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Free Trial
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-blue-600 p-2"
          >
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-3">
              {navigationItems.map((item) => (
                <div key={item.name} className="w-full">
                  <button
                    onClick={() =>
                      setActiveDropdown(activeDropdown === item.name ? null : item.name)
                    }
                    className="flex items-center justify-between w-full text-gray-700 hover:text-blue-600 py-2 px-2"
                  >
                    {item.name}
                    {item.dropdown && (
                      <FiChevronDown
                        className={`transition-transform duration-300 ${
                          activeDropdown === item.name ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </button>

                  {/* Mobile Dropdown */}
                  {item.dropdown && activeDropdown === item.name && (
                    <div className="ml-2 mt-2 flex flex-col bg-white rounded-md p-3 shadow-md 
                                    max-h-48 overflow-y-auto w-[calc(100%-1rem)] animate-[fadeIn_0.25s_ease-in-out]">
                      {dropdownData[item.name]?.map((option, index) => (
                        <a
                          key={index}
                          href={`#${option.toLowerCase().replace(/\s+/g, "-")}`}
                          className="block px-3 py-2 text-sm text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded"
                        >
                          {option}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Auth Buttons on Mobile */}
              <div className="pt-4 border-t">
                <button className="w-full bg-amber-400 text-white py-2 rounded-lg hover:bg-amber-500 transition-colors font-medium mt-2">
                  Sign in
                </button>
                <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium mt-2">
                  Free Trial
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Keyframe Animation for Mobile Dropdown */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
