import React, { useState, useEffect } from "react";
import DuolingoButton from "./DuolingoButton";
import { carouselSlides } from "../assets/heroImages";

const HeroCarousel = () => {
  const [currentCarouselSlide, setCurrentCarouselSlide] = useState(0);

  useEffect(() => {
    const carouselInterval = setInterval(() => {
      setCurrentCarouselSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 5000);

    return () => clearInterval(carouselInterval);
  }, []);

  const nextCarouselSlide = () => {
    setCurrentCarouselSlide((prev) => (prev + 1) % carouselSlides.length);
  };

  const prevCarouselSlide = () => {
    setCurrentCarouselSlide((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length);
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto mb-10">
      <div className="overflow-hidden rounded-xl shadow-2xl">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentCarouselSlide * 100}%)` }}
        >
          {carouselSlides.map((slide) => (
            <div key={slide.id} className="w-full flex-shrink-0 relative">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-80 sm:h-96 lg:h-[28rem] xl:h-[32rem] object-cover"
              />
              
              {/* Content Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent">
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                    <div className="text-left">
                      <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                        {slide.title}
                      </h3>
                      <p className="text-gray-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                        {slide.description}
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                      <DuolingoButton variant="danger" size="small">
                        Read More
                      </DuolingoButton>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Navigation Arrows */}
      <button
        onClick={prevCarouselSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-200 hover:scale-110"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <button
        onClick={nextCarouselSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-200 hover:scale-110"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>        
    </div>
  );
};

export default HeroCarousel;