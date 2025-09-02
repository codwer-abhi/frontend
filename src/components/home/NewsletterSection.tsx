"use client";

import { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";
import GlassCard from "../GlassCard";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
    if (!email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }

    // Simulate submission
    alert(`Subscribed with: ${email}`);
    setEmail("");
  };

  return (
    <section className="max-w-7xl mx-auto relative z-10 py-12 sm:py-16 md:py-20 px-2 sm:px-6">
      <GlassCard>
        <div className="p-5 sm:p-10 flex flex-col items-center text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
          Stay{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
            Updated
          </span>
          ?
        </h2>
          <p className="text-gray-600 mb-4 sm:mb-6 text-base sm:text-lg">
            Subscribe to our newsletter for the latest updates on internships, internships, and career tips.
          </p>
          <form className="flex flex-col sm:flex-row w-full max-w-md mx-auto overflow-hidden gap-2 sm:gap-0">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-t-full sm:rounded-t-none sm:rounded-l-full border border-gray-300 focus:outline-none text-sm sm:text-base"
            />
            <button
              onClick={handleSubscribe}
              type="submit"
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 sm:px-6 py-2 flex gap-2 sm:gap-3 items-center justify-center rounded-b-full sm:rounded-b-none sm:rounded-r-full font-semibold shadow-lg hover:from-blue-400 hover:to-purple-500 transition-all duration-300 text-sm sm:text-base"
            >
              <FaPaperPlane />
              Subscribe
            </button>
          </form>
        </div>
      </GlassCard>
    </section>
  );
};

export default NewsletterSection;
