"use client";

import ContactForm from "@/components/contact/contactForm";
import Map from "@/components/contact/Map";
import FAQSection from "@/components/home/FAQSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import GlassCardStatic from "@/components/GlassCardStatic";
import FeedbackForm from "@/components/home/FeedbackForm";

const Contact = () => {
  return (
    <section className="min-h-screen px-6 py-20 text-gray-800 relative flex flex-col items-center justify-center">
      <div className="max-w-7xl mx-auto w-full flex flex-col items-center">
        <GlassCardStatic className="w-full p-10 mb-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 text-center">
            Contact Us
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto text-center mb-8">
            We&apos;re here to help! Reach out for support, feedback, or just to say hi.
          </p>
          <ContactForm />
        </GlassCardStatic>
        <div className="w-full">
          <Map />
        </div>
      </div>
      <div className="w-full max-w-7xl mx-auto mt-10">
        <FAQSection />
        <FeedbackForm />
        <NewsletterSection />
      </div>
    </section>
  );
};

export default Contact;

