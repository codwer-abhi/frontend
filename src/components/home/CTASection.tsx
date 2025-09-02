"use client";

import Link from "next/link";
import { FaRocket } from "react-icons/fa";
import GlassCard from "../GlassCard";

const CTASection = () => {
  return (
    <section className="max-w-7xl mx-auto relative z-10 py-12 sm:py-16 md:py-20 px-2 sm:px-6">
      <GlassCard className="max-w-7xl mx-auto rounded-3xl p-5 sm:p-10 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
          Ready to
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
            {" "}
            Upskill
          </span>{" "}
          and Get Hired?
        </h2>
        <p className="text-gray-600 mb-4 sm:mb-6 text-base sm:text-lg">
          Join Shikshart and unlock your potential with hybrid internships,
          skill certifications, and placement support.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <Link href="/signup">
            <button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white font-semibold px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 text-sm sm:text-base">
              <FaRocket /> Sign Up Now
            </button>
          </Link>
          <Link href="/internships">
            <button className="border border-blue-500 text-blue-600 px-4 sm:px-6 py-2 sm:py-3 rounded-full hover:bg-blue-50 transition-all duration-300 backdrop-blur-sm bg-white/50 text-sm sm:text-base">
              Explore internships
            </button>
          </Link>
        </div>
      </GlassCard>
    </section>
  );
};

export default CTASection;
