"use client";
import React, { useState, useEffect } from "react";
import {
  // Star,
  Users,
  BookOpen,
  ChevronRight,
  Filter,
  Search,
  X,
} from "lucide-react";
import GlassCard from "@/components/GlassCard";
import Image from "next/image";
import { apiService } from "@/lib/api";

// Types
interface SocialMedia {
  linkedin: string;
  twitter: string;
}

interface Instructor {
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
  social: SocialMedia;
  courseHighlights: string[];
}

interface Category {
  id: string;
  name: string;
  count: number;
}

interface InstructorCardProps {
  instructor: Instructor;
}

interface InstructorModalProps {
  instructor: Instructor;
  onClose: () => void;
}

const InstructorsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedInstructor, setSelectedInstructor] =
    useState<Instructor | null>(null);
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchInstructors = async () => {
      setLoading(true);
      try {
        const response = await apiService.getInstructors();
        console.log("API Response:", response.data); // Debug log
        if (response.data && Array.isArray(response.data)) {
          setInstructors(response.data);
        } else {
          setInstructors([]);
          setError(response.error || "Failed to fetch instructors");
        }
      } catch {
        setError("Failed to fetch instructors");
      } finally {
        setLoading(false);
      }
    };
    fetchInstructors();
  }, []);

  const categories: Category[] = [
    { id: "all", name: "All", count: instructors.length },
    {
      id: "data-science",
      name: "Data Science",
      count: instructors.filter((i) => i.category === "data-science").length,
    },
    {
      id: "web-development",
      name: "Web Dev",
      count: instructors.filter((i) => i.category === "web-development").length,
    },
    {
      id: "marketing",
      name: "Marketing",
      count: instructors.filter((i) => i.category === "marketing").length,
    },
    {
      id: "design",
      name: "Design",
      count: instructors.filter((i) => i.category === "design").length,
    },
  ];

  const filteredInstructors: Instructor[] = instructors.filter((instructor) => {
    const matchesSearch =
      instructor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (instructor.specialties || []).some((spec) =>
        spec.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    const matchesCategory =
      selectedCategory === "all" || instructor.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const InstructorCard: React.FC<InstructorCardProps> = ({ instructor }) => (
    <GlassCard className="group hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden">
      <div className="relative">
        <Image
          src={
            instructor.avatar ||
            `https://ui-avatars.com/api/?name=${encodeURIComponent(instructor.name)}`
          }
          alt={instructor.name}
          className="w-full h-48 object-cover"
          width={300}
          height={200}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        {/* <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
          <span className="text-white text-xs font-medium">
            {instructor.rating}
          </span>
        </div> */}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-1">
          {instructor.name}
        </h3>
        <p className="text-sm text-gray-600 mb-2">{instructor.title}</p>

        <div className="flex items-center gap-2 text-gray-500 text-xs mb-2">
          <Users className="w-4 h-4" />
          <span>{instructor.students.toLocaleString()} students</span>
          <BookOpen className="w-4 h-4 ml-2" />
          <span>{instructor.courses} courses</span>
        </div>
        <button
          onClick={() => setSelectedInstructor(instructor)}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center justify-center gap-2 group"
        >
          View Profile
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </GlassCard>
  );

  const InstructorModal: React.FC<InstructorModalProps> = ({
    instructor,
    onClose,
  }) => {
    useEffect(() => {
      const handleEscapeKey = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          onClose();
        }
      };

      document.addEventListener("keydown", handleEscapeKey);
      return () => document.removeEventListener("keydown", handleEscapeKey);
    }, [onClose]);

    const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
      if (event.target === event.currentTarget) {
        onClose();
      }
    };

    return (
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={handleBackdropClick}
      >
        <GlassCard className="max-w-full sm:max-w-2xl md:max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-gray-100">
          <div className="relative">
            <Image
              src={
                instructor.avatar ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(instructor.name)}`
              }
              alt={instructor.name}
              className="w-full h-72 object-cover object-top rounded-t-2xl"
              width={400}
              height={400}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-t-2xl" />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 text-white hover:bg-white/30 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="absolute bottom-6 left-8 text-white drop-shadow-lg">
              <h2 className="text-3xl font-bold mb-1">{instructor.name}</h2>
              <p className="text-lg opacity-90">{instructor.title}</p>
            </div>
          </div>
          <div className="p-6">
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
                  {instructor.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
                <h3 className="text-lg font-bold mb-3">Achievements</h3>
                {/* <div className="space-y-2">
                  {instructor.achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span className="text-yellow-500 flex-shrink-0">🏆</span>
                      <span className="text-gray-600 text-sm">
                        {achievement}
                      </span>
                    </div>
                  ))}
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
                <h3 className="text-lg font-bold mb-3">Top Courses</h3>
                <div className="space-y-2">
                  {instructor.courseHighlights.map((course, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg"
                    >
                      <span className="text-blue-600">▶️</span>
                      <span className="text-gray-700 text-sm">{course}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    );
  };

  if (loading)
    return (
      <div className="text-center text-lg mt-20">Loading instructors...</div>
    );
  if (error)
    return <div className="text-center text-red-500 mt-20">{error}</div>;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Meet Our Expert{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
                Instructors
              </span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Learn from industry experts who bring real-world experience and
              passion for teaching
            </p>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <GlassCard className="p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search instructors..."
                className="w-full pl-10 pr-4 py-3 bg-white/50 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
                value={searchTerm}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setSearchTerm(e.target.value)
                }
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                className="px-4 py-3 bg-white/50 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
                value={selectedCategory}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  setSelectedCategory(e.target.value)
                }
              >
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name} ({category.count})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </GlassCard>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedCategory === category.id
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                  : "bg-white/60 text-gray-700 hover:bg-white/80 backdrop-blur-sm"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Instructors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredInstructors.map((instructor) => (
            <InstructorCard key={instructor.id} instructor={instructor} />
          ))}
        </div>

        {filteredInstructors.length === 0 && (
          <GlassCard className="text-center py-12">
            <div className="text-gray-400 text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No instructors found
            </h3>
            <p className="text-gray-500">
              Try adjusting your search or filter criteria
            </p>
          </GlassCard>
        )}
      </div>

      {/* Modal */}
      {selectedInstructor && (
        <InstructorModal
          instructor={selectedInstructor}
          onClose={() => setSelectedInstructor(null)}
        />
      )}
    </div>
  );
};

export default InstructorsPage;
