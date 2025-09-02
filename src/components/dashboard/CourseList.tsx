import CourseCard from "./CourseCard";

const CourseList = ({ courses }: { courses: { title: string, instructor: string, gradient: string, icon: React.ElementType, progressColor: string, lessons: number, duration: string, progress: number }[] }) => (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Continue Learning</h2>
        <button className="text-blue-300 hover:text-white transition-colors text-sm font-medium">
          View All
        </button>
      </div>
      <div className="grid gap-4">
        {courses.map((course, index) => (
          <CourseCard key={index} course={course} progress={course.progress} />
        ))}
      </div>
    </div>
  );

  export default CourseList;