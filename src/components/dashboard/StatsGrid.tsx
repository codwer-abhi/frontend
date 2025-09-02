import { BookOpen, Award, Clock, Target } from "lucide-react";
import StatCard from "../ui/StatCard";

const StatsGrid = ({ studentData }: { studentData: { enrolledCourses: number, certificates: number, studyHours: number, averageScore: number } }) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <StatCard
        icon={BookOpen}
        title="Active Courses"
        value={studentData.enrolledCourses.toString()}
        subtitle="2 new this month"
        color="blue"
        trend={12}
      />
      <StatCard
        icon={Award}
        title="Certificates"
        value={studentData.certificates.toString()}
        subtitle="1 pending review"
        color="purple"
        trend={25}
      />
      <StatCard
        icon={Clock}
        title="Study Hours"
        value={`${studentData.studyHours}h`}
        subtitle="This semester"
        color="green"
        trend={8}
      />
      <StatCard
        icon={Target}
        title="Average Score"
        value={`${studentData.averageScore}%`}
        subtitle="Last 10 assessments"
        color="orange"
        trend={3}
      />
    </div>
  );   

  export default StatsGrid;