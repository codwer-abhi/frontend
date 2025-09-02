"use client";

import React, { useState, useMemo } from 'react';
import { FaChevronDown, FaChevronUp, FaSearch, FaBook, FaUser, FaCreditCard, FaCog, FaQuestionCircle, FaShieldAlt } from 'react-icons/fa';
import GlassCard from "@/components/GlassCard";


// Define types
interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: string;
}

interface FAQCategory {
  name: string;
  icon: React.ReactNode;
  label: string;
}

const FAQPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories: FAQCategory[] = [
    { name: 'all', icon: <FaQuestionCircle />, label: 'All Questions' },
    { name: 'courses', icon: <FaBook />, label: 'Courses' },
    { name: 'account', icon: <FaUser />, label: 'Account' },
    { name: 'billing', icon: <FaCreditCard />, label: 'Billing' },
    { name: 'technical', icon: <FaCog />, label: 'Technical' },
    { name: 'privacy', icon: <FaShieldAlt />, label: 'Privacy' },
  ];

  const faqs = useMemo(() => [
    {
      id: 1,
      question: "Do I get a certificate after completing a course?",
      answer: "Yes! Every course comes with a shareable certificate upon successful completion and meeting the course criteria. You can download it as PDF or share directly on LinkedIn.",
      category: "courses"
    },
    {
      id: 2,
      question: "Are the courses beginner-friendly?",
      answer: "Absolutely! We offer courses for all levels—beginner, intermediate, and advanced—with guided learning paths and step-by-step instructions.",
      category: "courses"
    },
    {
      id: 3,
      question: "Can I access the content after completing the course?",
      answer: "Yes, once enrolled, you'll have lifetime access to the course materials, updates, and any additional resources added to the course.",
      category: "courses"
    },
    {
      id: 4,
      question: "Can I download courses for offline viewing?",
      answer: "Yes! Our mobile app allows you to download course videos and materials for offline access. Perfect for learning on the go without internet connectivity.",
      category: "courses"
    },
    {
      id: 5,
      question: "How do I reset my password?",
      answer: "Click on 'Forgot Password' on the login page, enter your email, and we'll send reset instructions. Check your spam folder if you don't see the email within 5 minutes.",
      category: "account"
    },
    {
      id: 6,
      question: "Can I change my email address?",
      answer: "Yes, you can update your email in Profile Settings > Account Information. You'll need to verify the new email address before the change takes effect.",
      category: "account"
    },
    {
      id: 7,
      question: "How do I update my profile information?",
      answer: "Go to your dashboard and click on 'Profile Settings'. You can update your name, bio, profile picture, and other personal information from there.",
      category: "account"
    },
    {
      id: 8,
      question: "What is your refund policy?",
      answer: "We offer a 30-day money-back guarantee if you're not satisfied with your purchase. Contact our support team within 30 days for a full refund, no questions asked!",
      category: "billing"
    },
    {
      id: 9,
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers. All payments are processed securely with 256-bit encryption.",
      category: "billing"
    },
    {
      id: 10,
      question: "Are there any subscription plans available?",
      answer: "Yes! We offer monthly and annual subscription plans that give you access to our entire course library, plus exclusive content and priority support.",
      category: "billing"
    },
    {
      id: 11,
      question: "Why is my video not playing?",
      answer: "Try clearing your browser cache, disabling ad blockers, or switching browsers. Ensure you have a stable internet connection and the latest browser version installed.",
      category: "technical"
    },
    {
      id: 12,
      question: "What are the system requirements?",
      answer: "Our platform works on any modern browser (Chrome, Firefox, Safari, Edge). For mobile, we support iOS 12+ and Android 8+. No special software installation required.",
      category: "technical"
    },
    {
      id: 13,
      question: "How do I contact technical support?",
      answer: "You can reach our technical support team via the live chat feature, email at support@lms.com, or through the help center contact form. We respond within 24 hours.",
      category: "technical"
    },
    {
      id: 14,
      question: "Is there any free trial or free courses available?",
      answer: "Yes, we offer a selection of free courses and a 7-day trial for premium access plans. You can explore our platform risk-free before committing.",
      category: "courses"
    },
    {
      id: 15,
      question: "How is my personal data protected?",
      answer: "We use industry-standard encryption (SSL/TLS) to protect your data. We never share your information with third parties without consent. View our privacy policy for complete details.",
      category: "privacy"
    },
    {
      id: 16,
      question: "Can I delete my account permanently?",
      answer: "Yes, you can permanently delete your account from Account Settings > Privacy. This action cannot be undone and will remove all your data and course progress.",
      category: "privacy"
    },
    {
      id: 17,
      question: "Do you use cookies on the website?",
      answer: "Yes, we use essential cookies for functionality and analytics cookies (with your consent) to improve user experience. You can manage cookie preferences in your account settings.",
      category: "privacy"
    },
    {
      id: 18,
      question: "How long does it take to complete a course?",
      answer: "Course duration varies from 2-50 hours depending on the topic and depth. Each course shows estimated completion time, and you can learn at your own pace.",
      category: "courses"
    }
  ], []);

  const filteredFAQs = useMemo(() => {
    return faqs.filter((faq: FAQ) => {
      const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory, faqs]);

  const toggle = (index: number): void => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (category: string): void => {
    setSelectedCategory(category);
    setOpenIndex(null);
  };

  return (
    <section className="py-20 px-6 relative z-10 min-h-screen">
      <div className="max-w-7xl mx-auto text-center">
        {/* Header */}
        <h1 className="text-3xl md:text-4xl font-bold mb-6">
          Frequently Asked{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
            Questions
          </span>
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Find answers to common questions about our learning management system, courses, and platform features.
        </p>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <GlassCard className="bg-white/5 backdrop-blur-lg rounded-lg p-1">
            <div className="relative">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search for questions..."
                className="w-full pl-12 pr-4 py-4 bg-transparent text-gray-800 placeholder-gray-500 focus:outline-none text-lg"
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
          </GlassCard>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category: FAQCategory) => (
            <button
              key={category.name}
              onClick={() => handleCategoryChange(category.name)}
              className={`
                px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2 font-medium text-sm
                ${selectedCategory === category.name
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-white/5 backdrop-blur-lg text-gray-700 hover:bg-white/10'
                }
              `}
            >
              {category.icon}
              <span>{category.label}</span>
            </button>
          ))}
        </div>

        {/* Results Count */}
        {searchTerm && (
          <div className="mb-6">
            <p className="text-gray-600 text-sm">
              {filteredFAQs.length} {filteredFAQs.length === 1 ? 'result' : 'results'} found for &quot;{searchTerm}&quot;
            </p>
          </div>
        )}

        {/* FAQ List */}
        <div className="space-y-4 text-left max-w-4xl mx-auto">
          {filteredFAQs.length === 0 ? (
            <GlassCard className="bg-white/5 backdrop-blur-lg rounded-lg p-8 text-center">
              <FaQuestionCircle className="text-4xl text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">No questions found</h3>
              <p className="text-gray-600">Try adjusting your search terms or browse different categories.</p>
            </GlassCard>
          ) : (
            filteredFAQs.map((faq: FAQ, index: number) => {
              const isOpen = openIndex === index;
              return (
                <GlassCard
                  key={faq.id}
                  className="bg-white/5 backdrop-blur-lg rounded-lg p-6 cursor-pointer transition duration-300 hover:bg-white/10"
                  onClick={() => toggle(index)}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg text-gray-800 font-semibold pr-4">{faq.question}</h3>
                    <span className="text-purple-300 flex-shrink-0">
                      {isOpen ? <FaChevronUp /> : <FaChevronDown />}
                    </span>
                  </div>

                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      isOpen ? "max-h-40 mt-3 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                </GlassCard>
              );
            })
          )}
        </div>

        {/* Contact Support */}
        <div className="flex justify-center mt-12">
          <GlassCard className="bg-white/5 backdrop-blur-lg rounded-lg p-6 max-w-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Still need help?</h3>
            <p className="text-gray-600 text-sm mb-4">
              Can&apos;t find what you&apos;re looking for? Our support team is ready to assist you.
            </p>
            <button className="inline-block px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold shadow hover:bg-purple-700 transition">
              Contact Support
            </button>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};

export default FAQPage;