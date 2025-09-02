import { Star, Users, BookOpen, MapPin, ChevronRight } from "lucide-react";
import GlassCard from "./GlassCard";
import { useState } from "react";
import Image from 'next/image';

interface Instructor {
  id: number;
  name: string;
  title: string;
  avatar: string;
  rating: number;
  students: number;
  courses: number;
  location: string;
  specialties: string[];
  bio: string;
}

interface InstructorCardProps {
  instructor: Instructor;
}

const InstructorCard: React.FC<InstructorCardProps> = ({ instructor }) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [selectedInstructor, setSelectedInstructor] = useState<Instructor | null>(null);

  return (
  <GlassCard className="group hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden">
    <div className="relative">
      <Image
        src={instructor.avatar}
        alt={instructor.name}
        className="w-full h-48 object-cover"
        width={500}
        height={300}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
        <span className="text-white text-xs font-medium">
          {instructor.rating}
        </span>
      </div>
      <div className="absolute bottom-3 left-3 text-white">
        <h3 className="font-bold text-lg">{instructor.name}</h3>
        <p className="text-sm opacity-90">{instructor.title}</p>
      </div>
    </div>

    <div className="p-4">
      <div className="flex items-center justify-between mb-3 text-xs text-gray-600">
        <div className="flex items-center gap-1">
          <Users className="w-3 h-3" />
          <span>{instructor.students.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1">
          <BookOpen className="w-3 h-3" />
          <span>{instructor.courses} courses</span>
        </div>
        <div className="flex items-center gap-1">
          <MapPin className="w-3 h-3" />
          <span>{instructor.location.split(",")[0]}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-1 mb-3">
        {instructor.specialties.slice(0, 2).map((specialty, index) => (
          <span
            key={index}
            className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium"
          >
            {specialty}
          </span>
        ))}
        {instructor.specialties.length > 2 && (
          <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs font-medium">
            +{instructor.specialties.length - 2}
          </span>
        )}
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {instructor.bio}
      </p>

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
};

export default InstructorCard;
