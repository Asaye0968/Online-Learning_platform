import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Partners from "./components/Partners";
import Courses from "./components/Courses";
import InstructorCTA from "./components/InstructorCTA";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import OnlineLearningSection from "./components/OnlineLearningSection";
import TestimonialsSection from "./components/TestimonialsSection";
export default function App() {
  return (
    <div className="font-sans bg-gradient-to-b from-pink-50 to-purple-100">
      <Navbar />
      
      <Hero />
      <Partners />
      <OnlineLearningSection/>

     
      <Courses />
      <InstructorCTA />
      <TestimonialsSection/>
      {/* <Testimonials /> */}
      <Footer />
    </div>
  );
}
