import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Etech.</h3>
            <p className="text-gray-400">
              Developing skills in a new and unique way through innovative online learning.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Courses</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">All Courses</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Popular Courses</a></li>
              <li><a href="#" className="hover:text-white transition-colors">New Courses</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Teachers</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Our Instructors</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Become a Teacher</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Email: xbox@youtu.be</li>
              <li>Support: help@etech.com</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Etech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;