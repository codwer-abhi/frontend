import { ChevronRight } from "lucide-react";
import ProgressBar from "../ui/Progressbar";
import GlassCard from "../ui/GlassCard";

const CourseCard = ({ course, progress }: { course: { title: string, instructor: string, gradient: string, icon: React.ElementType, progressColor: string, lessons: number, duration: string }, progress: number }) => (
    <GlassCard className="group cursor-pointer">
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${course.gradient} flex items-center justify-center`}>
          <course.icon className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold mb-1 group-hover:text-blue-300 transition-colors">
            {course.title}
          </h3>
          <p className="text-white/60 text-sm mb-3">{course.instructor}</p>
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/80 text-xs">Progress</span>
            <span className="text-white text-sm font-medium">{progress}%</span>
          </div>
          <ProgressBar value={progress} color={course.progressColor as "blue" | "green" | "purple" | "orange" | "pink"} />
          <div className="flex items-center justify-between mt-3 text-xs text-white/60">
            <span>{course.lessons} lessons</span>
            <span>{course.duration}</span>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-white/40 group-hover:text-white/80 transition-colors" />
      </div>
    </GlassCard>
  );

  export default CourseCard;