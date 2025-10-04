import React, { useState } from "react";
import Heading from "../components/Heading";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Agenda() {
  const videoUrl = "https://youtu.be/oFVac5DGFWg";
  const videoId = videoUrl.split("/").pop();

  const [currentFeaturedIndex, setCurrentFeaturedIndex] = useState(0);

  const featuredPosts = [
    {
      id: 1,
      image: "https://www.deped.gov.ph/wp-content/uploads/2025-Awardee_Teachers_00_Cover-1-768x960.jpg",
      title: "Outstanding Teacher Awardees 2025",
      description: "Recognizing educators who have demonstrated exceptional dedication and innovation in teaching.",
      date: "October 5, 2025",
    },
    {
      id: 2,
      image: "https://www.deped.gov.ph/wp-content/uploads/2025-Awardee_Teachers_01_Sadinas-768x960.jpg",
      title: "Leadership in Education Award",
      description:
        "Honoring teachers who have shown exemplary leadership in promoting quality education and community involvement.",
      date: "October 4, 2025",
    },
    {
      id: 3,
      image: "https://www.deped.gov.ph/wp-content/uploads/2025-Awardee_Teachers_02_Molin-768x960.jpg",
      title: "Excellence in Teaching Recognition",
      description:
        "Celebrating teachers who have consistently achieved outstanding classroom performance and student engagement.",
      date: "October 3, 2025",
    },
  ];

  const nextFeatured = () => {
    setCurrentFeaturedIndex((prev) => (prev + 1) % featuredPosts.length);
  };

  const prevFeatured = () => {
    setCurrentFeaturedIndex((prev) => (prev - 1 + featuredPosts.length) % featuredPosts.length);
  };

  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gray-50">
      <Heading
        subtitle="Featured Content"
        title="DepEd Updates & Highlights"
        description="Watch the latest announcements and updates from the Department of Education"
        subtitleColor="text-primary"
        titleColor="text-primary"
        descriptionColor="text-gray-600"
        alignment="center"
        maxWidth="max-w-2xl"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Video Section */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl p-4 shadow-lg">
            <h3 className="text-xl font-bold text-primary mb-4">DepEd 5-Point Agenda</h3>
            <div className="relative w-full rounded-xl overflow-hidden shadow-2xl bg-black">
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
                  title="DepEd 5-Point Agenda"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-gray-600">Stay updated with the latest news and developments from DepEd</p>
            </div>
          </div>
        </div>

        {/* Featured Posts Carousel */}
       <div className="lg:col-span-1">
          <div className="bg-white rounded-xl p-4 shadow-lg h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-primary">Featured</h3>
              <div className="flex gap-2">
                <button
                  onClick={prevFeatured}
                  className="p-1.5 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-all duration-200"
                  aria-label="Previous featured post"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={nextFeatured}
                  className="p-1.5 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-all duration-200"
                  aria-label="Next featured post"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-grow overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out h-full"
                style={{ transform: `translateX(-${currentFeaturedIndex * 100}%)` }}
              >
                {featuredPosts.map((post) => (
                  <div key={post.id} className="w-full flex-shrink-0 flex flex-col">
                    <div className="rounded-lg overflow-hidden mb-3">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h4 className="text-lg font-bold text-primary mb-2">{post.title}</h4>
                    <p className="text-sm text-gray-600 mb-3 flex-grow">{post.description}</p>
                    <div className="mt-auto">
                      <span className="text-xs text-gray-500">{post.date}</span>
                      <button className="mt-3 w-full bg-primary text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors duration-200">
                        Read More
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Carousel Indicators */}
            <div className="flex justify-center gap-2 mt-4">
              {featuredPosts.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentFeaturedIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentFeaturedIndex ? "w-8 bg-primary" : "w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to featured post ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
