"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import GlassCard from "../GlassCard";
import Image from "next/image";

interface Testimonial {
  _id: string;
  name: string;
  image?: string;
  message: string;
  rating: number;
  consent: boolean;
  domain: string;
}

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/feedback");
        const contentType = res.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
          setTestimonials([]);
          return;
        }
        const data = await res.json();
        setTestimonials(data.filter((t: Testimonial) => t.consent));
      } catch {
        setTestimonials([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  const [index, setIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [currentX, setCurrentX] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const originalLength = testimonials.length;

  // Get current slide width based on screen size
  const getSlideWidth = () => {
    if (typeof window === "undefined") return 25; // Default for SSR

    const width = window.innerWidth;
    if (width < 640) return 100; // Mobile: full width
    if (width < 1024) return 50; // Tablet: half width
    return 25; // Desktop: quarter width
  };

  const slideWidth = getSlideWidth();

  const nextSlide = useCallback(() => {
    if (isTransitioning || isDragging) return;

    setIsTransitioning(true);
    setIndex((prev) => {
      const newIndex = prev + 1;

      // If we're at the end of the original testimonials, reset to beginning
      if (newIndex >= originalLength) {
        setTimeout(() => {
          setIndex(0);
          setIsTransitioning(false);
        }, 500); // Wait for transition to complete
        return originalLength;
      }

      setTimeout(() => setIsTransitioning(false), 500);
      return newIndex;
    });
  }, [isTransitioning, isDragging, originalLength]);

  const prevSlide = () => {
    if (isTransitioning || isDragging) return;

    setIsTransitioning(true);
    setIndex((prev) => {
      const newIndex = prev - 1;

      // If we're at the beginning, jump to the end of original testimonials
      if (newIndex < 0) {
        setTimeout(() => {
          setIndex(originalLength - 1);
          setIsTransitioning(false);
        }, 500); // Wait for transition to complete
        return -1;
      }

      setTimeout(() => setIsTransitioning(false), 500);
      return newIndex;
    });
  };

  // Touch/Swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
    setCurrentX(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    setCurrentX(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;

    const diff = startX - currentX;
    const threshold = 50; // Minimum swipe distance

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        nextSlide(); // Swipe left
      } else {
        prevSlide(); // Swipe right
      }
    }

    setIsDragging(false);
    setStartX(0);
    setCurrentX(0);
  };

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.clientX);
    setCurrentX(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setCurrentX(e.clientX);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;

    const diff = startX - currentX;
    const threshold = 50;

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }

    setIsDragging(false);
    setStartX(0);
    setCurrentX(0);
  };

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isDragging) {
        nextSlide();
      }
    }, 5000); // Auto-advance every 5 seconds

    return () => clearInterval(interval);
  }, [index, isTransitioning, isDragging, nextSlide]);

  // Update slide width on window resize
  useEffect(() => {
    const handleResize = () => {
      // Force re-render when window resizes
      setIndex((prev) => prev);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="py-12 sm:py-16 md:py-20 px-2 sm:px-4 relative z-10">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
          What our{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
            Students
          </span>{" "}
          Say
        </h2>
        <p className="text-gray-600 mb-4 sm:mb-6 text-base sm:text-lg">
          Hear from our students who have transformed their careers with
          Shikshart.
        </p>

        <div className="relative overflow-hidden">
          <div
            ref={sliderRef}
            className="flex transition-transform duration-500 ease-in-out cursor-grab active:cursor-grabbing"
            style={{
              transform: `translateX(calc(-${index * slideWidth}% - ${32 * index}px - 8px))`,
              transition: isTransitioning
                ? "transform 0.5s ease-in-out"
                : "none",
            }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {loading ? (
              <div className="col-span-full text-center text-gray-500">
                Loading testimonials...
              </div>
            ) : testimonials.length === 0 ? (
              <div className="col-span-full text-center text-gray-500">
                No testimonials yet.
              </div>
            ) : (
              testimonials.map((testimonial) => (
                <GlassCard
                  key={testimonial._id}
                  className="w-full sm:w-1/2 lg:w-1/4 mx-4 my-8 shrink-0"
                >
                  <div className="p-6 h-full">
                    {testimonial.image && (
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={64}
                        height={64}
                        className="w-16 h-16 mx-auto rounded-full border-2 border-purple-500"
                      />
                    )}
                    <h4 className="font-bold text-lg text-purple-700 mb-1">
                      {testimonial.name}
                    </h4>
                    <div className="text-xs text-gray-500 mb-1">
                      {testimonial.domain}
                    </div>
                    <p className="italic text-gray-600 mb-2">
                      {testimonial.message}
                    </p>
                    <div className="flex justify-center space-x-1 mt-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <svg
                          key={i}
                          xmlns="http://www.w3.org/2000/svg"
                          fill={i < testimonial.rating ? "#facc15" : "#e5e7eb"}
                          viewBox="0 0 20 20"
                          className="w-5 h-5"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              ))
            )}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            disabled={isTransitioning || isDragging}
            className="mr-8 md:mr-0 md:absolute text-white left-0 top-1/2 -translate-y-1/2 bg-purple-700 hover:bg-purple-800 p-2 rounded-full z-10 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
          >
            <IoChevronBack size={24} />
          </button>

          <button
            onClick={nextSlide}
            disabled={isTransitioning || isDragging}
            className="md:absolute text-white right-0 top-1/2 -translate-y-1/2 bg-purple-700 hover:bg-purple-800 p-2 rounded-full z-10 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
          >
            <IoChevronForward size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
