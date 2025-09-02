import { FaUserPlus, FaBookOpen, FaGraduationCap, FaChartLine } from "react-icons/fa";
import GlassCard from "../GlassCard";

const steps = [
  {
    icon: <FaUserPlus size={24} />,
    title: "Sign Up",
    description: "Create your account to get started.",
  },
  {
    icon: <FaBookOpen size={24} />,
    title: "Choose internship",
    description: "Browse and select from a wide range of topics.",
  },
  {
    icon: <FaChartLine size={24} />,
    title: "Learn",
    description: "Watch videos, read content, and take quizzes.",
  },
  {
    icon: <FaGraduationCap size={24} />,
    title: "Get Certified",
    description: "Receive certificates for your achievements.",
  },
];

const HowItWorks = () => {
  return (
    <section className="relative px-2 sm:px-4 md:px-6 py-12 sm:py-16 md:py-20 text-gray-800 z-10">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
          How It{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
            Works
          </span>
          ?
        </h2>
        <p className="text-gray-600 mb-4 sm:mb-6 text-base sm:text-lg">
          Learn how to use Shikshart to transform your career.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 max-w-7xl mx-auto">
        {steps.map((step, index) => (
          <GlassCard
            key={index}
            className="flex flex-col items-center text-center p-4 sm:p-6"
          >
            <div className="text-blue-600 mb-3 sm:mb-4">{step.icon}</div>
            <h3 className="text-base sm:text-xl font-semibold mb-1 sm:mb-2 text-gray-800">{step.title}</h3>
            <p className="text-xs sm:text-sm text-gray-600">{step.description}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;