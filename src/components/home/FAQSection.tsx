"use client";

import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import GlassCard from "../GlassCard";

const faqs = [
  {
    question: "Do I get a certificate after completing a course?",
    answer:
      "Yes! Every course comes with a shareable certificate upon successful completion and meeting the course criteria.",
  },
  {
    question: "Are the courses beginner-friendly?",
    answer:
      "Absolutely! We offer courses for all levels—beginner, intermediate, and advanced—with guided learning paths.",
  },
  {
    question: "Can I access the content after completing the course?",
    answer:
      "Yes, once enrolled, you'll have lifetime access to the course materials and updates.",
  },
  {
    question: "What is your refund policy?",
    answer:
      "We offer a 7-day money-back guarantee if you're not satisfied. No questions asked!",
  },
  {
    question: "Is there any free trial or free courses available?",
    answer:
      "Yes, we offer a selection of free courses and a 7-day trial for premium access plans.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 px-2 sm:px-4 md:px-6 relative z-10">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
          Frequently Asked{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
            {" "}
            Questions
          </span>{" "}
        </h2>
        <div className="space-y-3 sm:space-y-4 text-left">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <GlassCard
                key={index}
                className="bg-white/5 backdrop-blur-lg rounded-lg p-4 sm:p-6 cursor-pointer transition duration-300 hover:bg-white/10"
                onClick={() => toggle(index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-base sm:text-lg text-gray-800 font-semibold">{faq.question}</h3>
                  <span className="text-purple-300">
                    {isOpen ? <FaChevronUp /> : <FaChevronDown />}
                  </span>
                </div>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    isOpen ? "max-h-40 mt-2 sm:mt-3 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-gray-600 text-xs sm:text-sm">{faq.answer}</p>
                </div>
              </GlassCard>
            );
          })}
        </div>
        <div className="flex justify-center mt-6 sm:mt-8">
          <a href="/faqs" className="inline-block px-4 sm:px-6 py-2 sm:py-3 bg-purple-600 text-white rounded-lg font-semibold shadow hover:bg-purple-700 transition text-sm sm:text-base">View All FAQs</a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
