"use client";

import React, { useState, useEffect, useRef } from "react";
import GlassCard from "../GlassCard";
import Image from "next/image";

const instructors = [
  {
    id: 1,
    name: "Puneet Pandey",
    title: "Software Engineer & Tech Instructor",
    avatar: "/assets/images/puneet-pandey-shikshart.jpeg",
    rating: 4.9,
    students: 0,
    courses: 0,
    experience: "5+ years in Software Development",
    category: "software-development",
    location: "India",
    bio: "Experienced Software Engineer with expertise in full-stack development, cloud technologies, and modern programming frameworks. Passionate about teaching and mentoring students in software development best practices.",
    specialties: [
      "Full-Stack Development",
      "JavaScript/TypeScript",
      "React.js",
      "Node.js",
      "Python",
      "Cloud Computing",
      "Database Design",
      "API Development",
      "DevOps",
      "System Architecture",
    ],
    achievements: [
      "5+ years of professional software development experience",
      "Expertise in modern web technologies and frameworks",
      "Experience with cloud platforms and deployment",
      "Strong background in database design and optimization",
      "Proven track record in building scalable applications",
    ],
    email: "puneet.pandey@example.com",
    phone: "",
    social: {
      linkedin: "puneet-pandey-07b3a1a5",
      twitter: "",
    },
    courseHighlights: [
      "Web Development Fundamentals",
      "React.js Mastery",
      "Node.js Backend Development",
      "Database Design & Management",
      "Cloud Deployment Strategies",
      "API Development Best Practices",
    ],
  },
  {
    id: 2,
    name: "Harish Dwivedi",
    title: "Instructor",
    avatar: "/assets/images/harish-dwivedi-shikshart.jpeg",
    rating: 4.8,
    students: 0,
    courses: 0,
    experience:
      "Experience in education and training (update with actual years/roles as needed)",
    category: "general",
    location: "India",
    bio: "Dedicated educator and mentor with a passion for teaching and helping students achieve their goals. (Update with more details from profile if available)",
    specialties: ["Education", "Mentoring", "Training"],
    achievements: [
      "Contributed to student success",
      "Experience in academic and professional training",
    ],
    email: "harish.dwivedi@example.com",
    phone: "",
    social: {
      linkedin: "harish-dwivedi-4731b622",
      twitter: "",
    },
    courseHighlights: [
      "Effective Teaching Strategies",
      "Mentorship Programs",
      "Professional Development",
    ],
  },
  {
    id: 3,
    name: "Prakhar Jindal",
    title: "Instructor",
    avatar: "/assets/images/prakhar-jindal-shikshart.jpeg",
    rating: 4.8,
    students: 0,
    courses: 0,
    experience: "Expert in personal development and life coaching.",
    category: "personal-development",
    location: "India",
    bio: "Passionate about helping individuals unlock their potential and live fulfilling lives. (Update with more details from profile if available)",
    specialties: [
      "Life Coaching",
      "Personal Development",
      "Motivational Speaking",
    ],
    achievements: [
      "Transformed lives through coaching",
      "Recognized motivational speaker",
    ],
    email: "thelifeartist@example.com",
    phone: "",
    social: {
      linkedin: "thelifeartist",
      twitter: "",
    },
    courseHighlights: [
      "Personal Growth Mastery",
      "Goal Setting & Achievement",
      "Mindset Transformation",
    ],
  },
];

const InstructorSection = () => {
  // Map homepage instructor data to the structure expected by the card/modal
  const mappedInstructors = instructors.map((inst, idx) => ({
    id: idx,
    name: inst.name,
    title: inst.title,
    avatar: inst.avatar,
    rating: 4.9, // placeholder, or add to your data
    students: 1000 + idx * 100, // placeholder, or add to your data
    courses: 3 + idx, // placeholder, or add to your data
    experience: inst.experience,
    category: "general", // placeholder
    location: "India", // placeholder
    bio: inst.bio,
    specialties: inst.specialties,
    achievements: ["Award Winner", "Top Mentor"], // placeholder
    email: `${inst.name.split(" ").join(".").toLowerCase()}@lms.com`,
    phone: "+91-9999999999", // placeholder
    social: {
      linkedin: inst.social.linkedin
        ? inst.social.linkedin.replace("https://www.linkedin.com/in/", "")
        : "",
      twitter: "", // placeholder
    },
    courseHighlights: ["Course 1", "Course 2"], // placeholder
  }));

  const [selectedInstructor, setSelectedInstructor] =
    useState<InstructorType | null>(null);

  interface InstructorType {
    id: number;
    name: string;
    title: string;
    avatar: string;
    rating: number;
    students: number;
    courses: number;
    experience: string;
    category: string;
    location: string;
    bio: string;
    specialties: string[];
    achievements: string[];
    email: string;
    phone: string;
    social: { linkedin: string; twitter: string };
    courseHighlights: string[];
  }

  const InstructorCard = ({ instructor }: { instructor: InstructorType }) => (
    <GlassCard
      className="group hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden p-4"
      onClick={() => setSelectedInstructor(instructor)}
    >
      <div className="relative">
        <Image
          src={instructor.avatar}
          alt={instructor.name}
          className="w-full h-[120px] object-fit rounded-xl"
          width={400}
          height={400}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent rounded-xl" />
        {/* <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
          <span className="text-white text-xs font-medium">
            {instructor.rating}
          </span>
        </div> */}
      </div>
      <div className="pt-4 pb-2">
        <h3 className="text-lg font-bold text-gray-900 mb-1">
          {instructor.name}
        </h3>
        <p className="text-sm text-gray-600 mb-2">{instructor.title}</p>
        {/* Specialties removed from collapsed card */}
        <div className="flex items-center gap-2 text-gray-500 text-xs mb-2">
          <span>{instructor.students.toLocaleString()} students</span>
          <span className="ml-2">{instructor.courses} courses</span>
        </div>
        <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center justify-center gap-2 group">
          View Profile
        </button>
      </div>
    </GlassCard>
  );

  const InstructorModal = ({
    instructor,
    onClose,
  }: {
    instructor: InstructorType;
    onClose: () => void;
  }) => (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <GlassCard className="max-w-full sm:max-w-2xl md:max-w-4xl w-full max-h-[90vh] bg-gray-100 flex flex-col">
        {" "}
        {/* Added flex flex-col here */}
        <div className="relative flex-shrink-0">
          <Image
            src={instructor.avatar}
            alt={instructor.name}
            className="w-full h-72 object-fit object-top rounded-t-2xl"
            width={400}
            height={400}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-t-2xl" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 text-white hover:bg-white/30 transition-colors"
            aria-label="Close modal"
          >
            ×
          </button>
          <div className="absolute bottom-6 left-8 text-white drop-shadow-lg">
            <h2 className="text-3xl font-bold mb-1">{instructor.name}</h2>
            <p className="text-lg opacity-90">{instructor.title}</p>
          </div>
        </div>
        <div className="p-6 overflow-y-auto flex-grow">
          {/* <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-xl font-bold text-blue-600">
                {instructor.rating}
              </div>
              <div className="text-xs text-gray-600">Rating</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-xl font-bold text-green-600">
                {instructor.students.toLocaleString()}
              </div>
              <div className="text-xs text-gray-600">Students</div>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <div className="text-xl font-bold text-purple-600">
                {instructor.courses}
              </div>
              <div className="text-xs text-gray-600">Courses</div>
            </div>
          </div> */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-bold mb-3">About</h3>
              <p className="text-gray-600 text-sm mb-4">{instructor.bio}</p>
              <h3 className="text-lg font-bold mb-3">Specialties</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {instructor.specialties.map(
                  (specialty: string, index: number) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {specialty}
                    </span>
                  ),
                )}
              </div>
              {/* <h3 className="text-lg font-bold mb-3">Achievements</h3> */}
              {/* <div className="space-y-2">
                {instructor.achievements.map(
                  (achievement: string, index: number) => (
                    <div key={index} className="flex items-center gap-2">
                      <span className="text-yellow-500 flex-shrink-0">🏆</span>
                      <span className="text-gray-600 text-sm">
                        {achievement}
                      </span>
                    </div>
                  ),
                )}
              </div> */}
            </div>
            <div>
              <h3 className="text-lg font-bold mb-3">Contact</h3>
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">📍</span>
                  <span className="text-gray-600 text-sm">
                    {instructor.location}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">✉️</span>
                  <span className="text-gray-600 text-sm">
                    {instructor.email}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">📞</span>
                  <span className="text-gray-600 text-sm">
                    {instructor.phone}
                  </span>
                </div>
              </div>
              <h3 className="text-lg font-bold mb-3">Social</h3>
              <div className="flex gap-2 mb-4">
                <a
                  href={`https://linkedin.com/in/${instructor.social.linkedin}`}
                  className="flex items-center gap-2 bg-blue-100 text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-200 transition-colors text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                {instructor.social.twitter && (
                  <a
                    href={`https://twitter.com/${instructor.social.twitter}`}
                    className="flex items-center gap-2 bg-sky-100 text-sky-600 px-3 py-2 rounded-lg hover:bg-sky-200 transition-colors text-sm"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Twitter
                  </a>
                )}
              </div>
              {/* <h3 className="text-lg font-bold mb-3">Top Courses</h3> */}
              {/* <div className="space-y-2">
                {instructor.courseHighlights.map(
                  (course: string, index: number) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg"
                    >
                      <span className="text-blue-600">▶️</span>
                      <span className="text-gray-700 text-sm">{course}</span>
                    </div>
                  ),
                )}
              </div> */}
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );

  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only autoslide on mobile
    const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
    if (!isMobile) return;
    const slider = sliderRef.current;
    if (!slider) return;
    const scrollAmount = 280; // px to scroll each time (card width + gap)
    const interval = setInterval(() => {
      if (!slider) return;
      // If at end, scroll back to start
      if (slider.scrollLeft + slider.offsetWidth >= slider.scrollWidth - 5) {
        slider.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        slider.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-12 sm:py-16 md:py-20 px-2 sm:px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-center">
          Meet Our{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
            Instructors
          </span>
        </h2>
        <p className="text-gray-600 max-w-4xl text-base text-center sm:text-lg mx-auto mb-6 sm:mb-12">
          Our platform empowers instructors to share their expertise, connect
          with motivated learners, and make a meaningful impact on the next
          generation of professionals.
        </p>
        {/* Carousel for mobile, grid for desktop */}
        <div
          className="flex gap-4 overflow-x-auto pb-4 sm:grid sm:grid-cols-2 md:grid-cols-4 sm:gap-8 sm:overflow-x-visible scrollbar-hide"
          ref={sliderRef}
        >
          {mappedInstructors.map((instructor) => (
            <div
              className="min-w-[260px] max-w-[90vw] sm:min-w-0 sm:max-w-none"
              key={instructor.id}
            >
              <InstructorCard instructor={instructor} />
            </div>
          ))}
        </div>
        {/* View All Instructors Button */}
        <div className="flex justify-center mt-8">
          <a
            href="/instructors"
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:from-blue-700 hover:to-purple-700 transition-all"
          >
            View All Instructors
          </a>
        </div>
        {selectedInstructor && (
          <InstructorModal
            instructor={selectedInstructor}
            onClose={() => setSelectedInstructor(null)}
          />
        )}
      </div>
    </section>
  );
};

export default InstructorSection;
