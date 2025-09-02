"use client";

import Link from "next/link";
import {
  FaGithub,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white/80 w-full backdrop-blur-xl border-t border-white/40 text-gray-800 px-0 py-8 sm:py-12">
      <div className="w-full mx-auto px-3 sm:px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-10">
        <div>
          <div className="flex items-center gap-2 text-xl sm:text-2xl font-bold mb-2">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
              Shikshart
            </span>
          </div>
          <p className="text-sm sm:text-base text-gray-600">
            Learning platform connecting students to their dream internships.
          </p>
          <div className="flex gap-3 sm:gap-4 mt-4 text-lg sm:text-xl text-gray-500">
            <FaGithub className="hover:text-blue-600 cursor-pointer transition-colors" />
            <FaTwitter className="hover:text-blue-600 cursor-pointer transition-colors" />
            <FaLinkedinIn className="hover:text-blue-600 cursor-pointer transition-colors" />
            <FaInstagram className="hover:text-blue-600 cursor-pointer transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-xl mb-3 text-gray-800">Platform</h4>
          <ul className="space-y-2 text-base text-gray-600">
            <Link
              href="/internships"
              className="flex items-center group hover:text-blue-600 transition-colors"
            >
              Internships
            </Link>
            <Link
              href="/insights"
              className="flex items-center group hover:text-blue-600 transition-colors"
            >
              Insights
            </Link>
            {/* <Link
              href="/leaderboard"
              className="flex items-center group hover:text-blue-600 transition-colors"
            >
              Leaderboard
            </Link> */}
            {/* <Link
              href="/community"
              className="flex items-center group hover:text-blue-600 transition-colors"
            >
              Community
            </Link> */}
            {/* <Link
              href="/events"
              className="flex items-center group hover:text-blue-600 transition-colors"
            >
              Events
            </Link> */}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-xl mb-3 text-gray-800">Support</h4>
          <ul className="space-y-2 text-base text-gray-600">
            <Link
              href="/about"
              className="flex items-center group hover:text-blue-600 transition-colors"
            >
              About Us
            </Link>
            {/* <Link
              href="/blog"
              className="flex items-center group hover:text-blue-600 transition-colors"
            >
              Blog
            </Link> */}
            <Link
              href="/faqs"
              className="flex items-center group hover:text-blue-600 transition-colors"
            >
              FAQs
            </Link>
            {/* <Link
              href="/help_center"
              className="flex items-center group hover:text-blue-600 transition-colors"
            >
              Help Center
            </Link> */}
            <Link
              href="/contact"
              className="flex items-center group hover:text-blue-600 transition-colors"
            >
              Contact
            </Link>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-lg sm:text-xl mb-2 sm:mb-3 text-gray-800">
            Stay Updated
          </h4>
          <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">
            Get weekly updates on new internships and opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 items-stretch">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-white/50 backdrop-blur-sm border border-gray-300 rounded px-4 py-2 w-full text-sm focus:outline-none focus:border-blue-500 text-gray-800 placeholder-gray-500"
            />
            <button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 px-4 py-2 rounded text-white text-lg transition-all duration-300 flex items-center justify-center">
              <FaEnvelope />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-100 mx-auto border-t border-gray-200 mt-8 sm:mt-10 pt-4 sm:pt-6 flex flex-col md:flex-row items-center justify-between text-xs sm:text-sm text-gray-600">
        <p>© 2025 Shikshart. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link
            href="/privacy_policy"
            className="flex items-center group hover:text-blue-600 transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms_and_conditions"
            className="flex items-center group hover:text-blue-600 transition-colors"
          >
            Terms and Conditions
          </Link>
          {/* <Link
            href="/cookies"
            className="flex items-center group hover:text-blue-600 transition-colors"
          >
            Cookies
          </Link> */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
