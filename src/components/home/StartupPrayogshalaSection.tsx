import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaRocket, FaLightbulb, FaHandshake, FaArrowRight } from "react-icons/fa";

const StartupPrayogshalaSection: React.FC = () => {
  const benefits = [
    {
      icon: <FaLightbulb className="w-6 h-6" />,
      title: "Idea Validation",
      description: "Transform concepts into viable business models"
    },
    {
      icon: <FaRocket className="w-6 h-6" />,
      title: "MVP Development", 
      description: "Build and launch your minimum viable product"
    },
    {
      icon: <FaHandshake className="w-6 h-6" />,
      title: "Mentorship Network",
      description: "Connect with industry experts and investors"
    }
  ];

  return (
    <section className="py-20 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Empowering Entrepreneurs: Our Tie-up with{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
              Startup Prayogshala
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Bridging the gap between learning and entrepreneurship through strategic partnerships
          </p>
        </div>

        {/* Main Card */}
        <Link href="/startupprayogshala" className="block group">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 shadow-2xl p-8 md:p-12 hover:bg-white/15 transition-all duration-300 hover:shadow-3xl hover:scale-[1.02] relative overflow-hidden">
            {/* Gradient Background Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-orange-500/10 rounded-3xl"></div>
            
            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12">
              {/* Logo Section */}
              <div className="flex-shrink-0 flex flex-col items-center">
                <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 group-hover:shadow-2xl transition-shadow duration-300">
                  <Image
                    src="https://startupprayogshala.com/wp-content/uploads/2023/07/Startup-Prayogshala-Logo-1.png"
                    alt="Startup Prayogshala Logo"
                    width={140}
                    height={140}
                    className="rounded-xl"
                  />
                </div>
                <div className="mt-4 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full text-sm font-semibold">
                  Strategic Partner
                </div>
              </div>

              {/* Content Section */}
              <div className="flex-1 text-center lg:text-left">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    Your Gateway to Startup Success
                  </h3>
                  <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                    We are excited to announce our collaboration with{" "}
                    <span className="font-semibold bg-gradient-to-r from-orange-600 to-red-600 text-transparent bg-clip-text">
                      Startup Prayogshala
                    </span>
                    , a leading startup incubator and ecosystem enabler. This partnership provides aspiring entrepreneurs with access to world-class mentorship, resources, and a thriving network of founders and investors.
                  </p>
                  
                  {/* Benefits Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {benefits.map((benefit, index) => (
                      <div key={index} className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
                        <div className="text-blue-600 mb-2 flex justify-center lg:justify-start">
                          {benefit.icon}
                        </div>
                        <h4 className="font-semibold text-gray-800 mb-1 text-sm">
                          {benefit.title}
                        </h4>
                        <p className="text-gray-600 text-xs">
                          {benefit.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
                    <p className="text-gray-700 mb-3">
                      Whether you are looking to validate your idea, build your MVP, or scale your startup, this partnership offers hands-on support, workshops, and funding opportunities tailored for early-stage founders.
                    </p>
                    <p className="text-gray-800 font-semibold flex items-center justify-center lg:justify-start gap-2">
                      <span className="text-orange-700">Ready to start your journey?</span>
                      <FaArrowRight className="w-4 h-4 text-orange-600 group-hover:translate-x-1 transition-transform" />
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Link>

        {/* Call to Action Footer */}
        <div className="text-center mt-12">
          <Link href="/startupprayogshala">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <FaRocket className="w-5 h-5" />
            <span>Explore Partnership Opportunities</span>
          </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default StartupPrayogshalaSection;