import Image from "next/image";
import Link from "next/link";
import { FaUsers, FaLightbulb, FaDollarSign, FaHandshake, FaRocket, FaArrowRight } from "react-icons/fa";

export default function StartupPrayogshalaPage() {
  const features = [
    {
      icon: <FaHandshake className="w-5 h-5" />,
      title: "Expert Mentorship",
      description: "Guidance from experienced founders, industry experts, and investors"
    },
    {
      icon: <FaLightbulb className="w-5 h-5" />,
      title: "Workshops & Bootcamps",
      description: "Hands-on sessions to validate ideas and build MVPs"
    },
    {
      icon: <FaDollarSign className="w-5 h-5" />,
      title: "Funding Access",
      description: "Connect with angel investors, VCs, and grant programs"
    },
    {
      icon: <FaUsers className="w-5 h-5" />,
      title: "Vibrant Community",
      description: "Network of founders, creators, and changemakers"
    },
    {
      icon: <FaRocket className="w-5 h-5" />,
      title: "Incubation Support",
      description: "Co-working spaces, legal help, and go-to-market strategies"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-32 h-32 rounded-3xl mb-8 p-4">
              <Image
                src="https://startupprayogshala.com/wp-content/uploads/2023/07/Startup-Prayogshala-Logo-1.png"
                alt="Startup Prayogshala Logo"
                width={120}
                height={120}
                className="rounded-2xl shadow-lg"
              />
            </div>
            
            <h1 className="text-5xl md:text-6xl font-light text-gray-900 mb-6 leading-tight">
              Startup Prayogshala
              <span className="block text-3xl md:text-4xl font-normal text-gray-600 mt-2">
                × Shikshart
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Empowering the next generation of entrepreneurs through strategic partnership and world-class resources
            </p>
          </div>

          {/* Main Content Card */}
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Introduction */}
            <div className="p-12 text-center border-b border-gray-100">
              <h2 className="text-2xl font-medium text-gray-900 mb-6">
                Your Gateway to Entrepreneurial Success
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
                <span className="font-medium text-orange-600">Startup Prayogshala</span> is a leading startup incubator and ecosystem enabler, dedicated to nurturing early-stage founders and innovators. Through our exclusive partnership, Shikshart users gain access to comprehensive entrepreneurial resources.
              </p>
            </div>

            {/* Features Grid */}
            <div className="p-12">
              <h3 className="text-xl font-medium text-gray-900 mb-8 text-center">
                What We Offer
              </h3>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {features.map((feature, index) => (
                  <div key={index} className="group">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-1 h-full">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 group-hover:bg-orange-200 transition-colors">
                          {feature.icon}
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">
                            {feature.title}
                          </h4>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Section */}
              <div className="text-center bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl p-8 border border-orange-100">
                <h3 className="text-xl font-medium text-gray-900 mb-3">
                  Ready to Transform Your Ideas?
                </h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  Whether you&apos;re just starting out or looking to scale, our partnership is your gateway to entrepreneurial success.
                </p>
                
                <Link 
                  href="http://startupprayogshala.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group"
                >
                  <button className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-medium rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <span>Explore Startup Prayogshala</span>
                    <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Stats */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white/50 rounded-2xl p-6 backdrop-blur-sm">
              <div className="text-3xl font-light text-orange-600 mb-2">100+</div>
              <div className="text-sm text-gray-600">Startups Incubated</div>
            </div>
            <div className="bg-white/50 rounded-2xl p-6 backdrop-blur-sm">
              <div className="text-3xl font-light text-orange-600 mb-2">50+</div>
              <div className="text-sm text-gray-600">Expert Mentors</div>
            </div>
            <div className="bg-white/50 rounded-2xl p-6 backdrop-blur-sm">
              <div className="text-3xl font-light text-orange-600 mb-2">₹10Cr+</div>
              <div className="text-sm text-gray-600">Funding Facilitated</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}