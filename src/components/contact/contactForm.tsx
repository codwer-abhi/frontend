import React, { useState } from "react";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";

const ContactForm = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          message: form.message,
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to submit contact form");
      }
      setSuccess(true);
      setForm({ firstName: "", lastName: "", email: "", phone: "", message: "" });
    } catch (err: unknown) {
      let errorMsg = 'Failed to submit contact form';
      if (err instanceof Error) errorMsg = err.message;
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto rounded-2xl p-4 sm:p-8 md:p-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        <div className="space-y-4 sm:space-y-6">
          <div className="flex items-start gap-3 sm:gap-4">
            <FaEnvelope className="text-blue-600 text-xl mt-1 flex-shrink-0" />
            <div>
              <p className="text-base sm:text-lg font-medium text-gray-800">Email</p>
              <a href="mailto:connect@shikshart.com" className="text-gray-600 hover:underline break-all">
                connect@shikshart.com
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3 sm:gap-4">
            <FaPhoneAlt className="text-blue-600 text-xl mt-1 flex-shrink-0" />
            <div>
              <p className="text-base sm:text-lg font-medium text-gray-800">Phone</p>
              <div className="flex flex-col sm:flex-row gap-0 sm:gap-2">
                <a href="tel:+919250696982" className="text-gray-600 hover:underline">
                  +91 92506 96982
                </a>
                <a href="tel:+919792949822" className="text-gray-600 hover:underline">
                  +91 97929 49822
                </a>
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3 sm:gap-4">
            <FaMapMarkerAlt className="text-blue-600 text-xl mt-1 flex-shrink-0" />
            <div>
              <p className="text-base sm:text-lg font-medium text-gray-800">Address</p>
              <a
                href="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14234.812712377416!2d80.982701!3d26.88117!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa2b741ad7d11c14b%3A0xb52c01a04a8cd7e5!2sShikshart!5e0!3m2!1sen!2sin!4v1751886555654!5m2!1sen!2sin"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:underline break-all"
              >
                B-2013, Indira Nagar Rd, opposite of PNB, B Block, Indira Nagar, Lucknow, Uttar Pradesh 226016
              </a>
            </div>
          </div>
        </div>
        <form className="space-y-4 sm:space-y-6" onSubmit={handleSubmit}>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg backdrop-blur-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800 placeholder-gray-500 text-sm sm:text-base"
                placeholder="First Name"
                required
              />
            </div>
            <div className="flex-1 mt-2 sm:mt-0">
              <input
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg backdrop-blur-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800 placeholder-gray-500 text-sm sm:text-base"
                placeholder="Last Name"
                required
              />
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                pattern="[0-9+]{10,15}"
                className="w-full px-4 py-2 rounded-lg backdrop-blur-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800 placeholder-gray-500 text-sm sm:text-base"
                placeholder="Phone Number"
                required
              />
            </div>
            <div className="flex-1 mt-2 sm:mt-0">
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg backdrop-blur-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800 placeholder-gray-500 text-sm sm:text-base"
                placeholder="example@gmail.com"
                required
              />
            </div>
          </div>
          <div>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 rounded-lg backdrop-blur-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800 placeholder-gray-500 text-sm sm:text-base"
              placeholder="Write your message..."
              required
            />
          </div>
          {error && <div className="text-red-500 text-sm">{error}</div>}
          {success && <div className="text-green-600 text-sm">Message sent successfully!</div>}
          <button
            type="submit"
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 px-6 py-2 rounded-full font-medium transition-all duration-300 text-white shadow-lg text-sm sm:text-base"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
