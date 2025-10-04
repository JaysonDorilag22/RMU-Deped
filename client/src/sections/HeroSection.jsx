import React, { useState, useEffect } from "react";
import DuolingoButton from "../components/DuolingoButton";
import { backgroundSlides } from "../assets/heroImages";
import HeroCarousel from "../components/HeroCarousel";

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % backgroundSlides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-auto flex flex-col items-center justify-center ">
      <div
        className="absolute h-[100vh] inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out"
        style={{ backgroundImage: `url("${backgroundSlides[currentSlide].image}")` }}
      />

      <div className="absolute h-[100vh] inset-0 bg-primary/85"></div>

      <div className="relative mt-5 z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="flex justify-center items-center space-x-8 mb-8">
          <img
            src="https://res.cloudinary.com/dlonvtnfq/image/upload/v1759478126/44_kendju.png"
            alt="Logo 1"
            className="w-16 h-16 sm:w-20 sm:h-20 object-contain"
          />
          <img
            src="https://res.cloudinary.com/dlonvtnfq/image/upload/v1759478126/46_qxye6w.png"
            alt="Logo 2"
            className="w-16 h-16 sm:w-20 sm:h-20 object-contain"
          />
          <img
            src="https://res.cloudinary.com/dlonvtnfq/image/upload/v1759478126/45_op681x.png"
            alt="Logo 3"
            className="w-16 h-16 sm:w-20 sm:h-20 object-contain"
          />
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-snug tracking-wide my_heading text-center">
          Quality Education for Every <br /> Filipino Learner
        </h1>

        <p className="text-sm sm:text-base lg:text-lg mb-8 text-gray-100 max-w-md mx-auto leading-relaxed text-center">
          The Department of Education is committed to accessible, inclusive, and relevant learning for all
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-4 mb-8">
          <DuolingoButton variant="primary">Explore Programs</DuolingoButton>
          <DuolingoButton variant="danger">Access Resources</DuolingoButton>
        </div>

        <HeroCarousel />
      </div>
    </section>
  );
}