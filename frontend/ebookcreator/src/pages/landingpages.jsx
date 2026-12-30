import React from "react";
import Navbar from "../layout/Navbar";
import Hero from "../landing/Hero";
import Features from "../landing/Features";
import Testimonials from "../landing/Testimonials";
import Footer from "../landing/Footer"
export const landingpages = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Features />
      <Testimonials />
      <Footer />
    </div>
  );
};

