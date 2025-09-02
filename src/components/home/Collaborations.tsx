import React from "react";
import Image from "next/image";
import Link from "next/link";

const collaborations = [
  {
    name: "IIT Kanpur",
    logo: "/assets/images/iitklogo.png",
    url: "https://www.iitk.ac.in/",
  },
  {
    name: "IIM Bangalore",
    logo: "/assets/images/iimblogo.png",
    url: "https://www.iimb.ac.in/",
  },
  {
    name: "Lucknow University",
    logo: "/assets/images/lulogo.png",
    url: "https://www.lkouniv.ac.in/",
  },
  {
    name: "Kanpur University",
    logo: "/assets/images/kulogo.png",
    url: "https://csjmu.ac.in/",
  },
  {
    name: "Maharishi University",
    logo: "/assets/images/muit.png",
    url: "https://www.maharishiuniversity.ac.in/",
  },
  {
    name: "RRGI",
    logo: "/assets/images/rrlogo.png",
    url: "https://rrimt.ac.in/",
  },
  {
    name: "BBD University",
    logo: "/assets/images/bbdulogo.png",
    url: "https://bbdu.ac.in/",
  },
  {
    name: "SRGI",
    logo: "/assets/images/srlogo.png",
    url: "https://www.srgi.in/",
  },
  {
    name: "SmartX foundation",
    logo: "/assets/images/sxslogo.png",
    url: "https://smartxshaktifoundation.com",
  },
  {
    name: "Old Child Foundation ",
    logo: "/assets/images/oldchildlogo.png",
    url: "https://oldchildfoundation.com/",
  },
  {
    name: "Hope Foundation",
    logo: "/assets/images/hopelogo.png",
    url: "https://hopefoundation.org.in/",
  },
  {
    name: "Shiksharthi Pvt. Ltd.",
    logo: "/assets/images/shikshasarthilogo.png",
    url: "https://shikshasarthi.com/",
  },
  {
    name: "IIT Kanpur",
    logo: "/assets/images/iitklogo.png",
    url: "https://www.iitk.ac.in/",
  },
  {
    name: "IIM Bangalore",
    logo: "/assets/images/iimblogo.png",
    url: "https://www.iimb.ac.in/",
  },
  {
    name: "Lucknow University",
    logo: "/assets/images/lulogo.png",
    url: "https://www.lkouniv.ac.in/",
  },
  {
    name: "Kanpur University",
    logo: "/assets/images/kulogo.png",
    url: "https://csjmu.ac.in/",
  },
  {
    name: "Maharishi University",
    logo: "/assets/images/muit.png",
    url: "https://www.maharishiuniversity.ac.in/",
  },
  {
    name: "RR group of Colleges",
    logo: "/assets/images/rrlogo.png",
    url: "https://rrimt.ac.in/",
  },
  {
    name: "BBD University",
    logo: "/assets/images/bbdulogo.png",
    url: "https://bbdu.ac.in/",
  },
  {
    name: "SR group of Colleges",
    logo: "/assets/images/srlogo.png",
    url: "https://www.srgi.in/",
  },
  {
    name: "SmartX foundation",
    logo: "/assets/images/sxslogo.png",
    url: "https://smartxshaktifoundation.com",
  },
  {
    name: "Old Child Foundation ",
    logo: "/assets/images/oldchildlogo.png",
    url: "https://oldchildfoundation.com/",
  },
  {
    name: "Hope Foundation",
    logo: "/assets/images/hopelogo.png",
    url: "https://hopefoundation.org.in/",
  },
  {
    name: "Shiksharthi Private Limited",
    logo: "/assets/images/shikshasarthilogo.png",
    url: "https://shikshasarthi.com/",
  },
  {
    name: "IIT Kanpur",
    logo: "/assets/images/iitklogo.png",
    url: "https://www.iitk.ac.in/",
  },
  {
    name: "IIM Bangalore",
    logo: "/assets/images/iimblogo.png",
    url: "https://www.iimb.ac.in/",
  },
  {
    name: "Lucknow University",
    logo: "/assets/images/lulogo.png",
    url: "https://www.lkouniv.ac.in/",
  },
  {
    name: "Kanpur University",
    logo: "/assets/images/kulogo.png",
    url: "https://csjmu.ac.in/",
  },
  {
    name: "Maharishi University",
    logo: "/assets/images/muit.png",
    url: "https://www.maharishiuniversity.ac.in/",
  },
  {
    name: "RRGI",
    logo: "/assets/images/rrlogo.png",
    url: "https://rrimt.ac.in/",
  },
  {
    name: "BBD University",
    logo: "/assets/images/bbdulogo.png",
    url: "https://bbdu.ac.in/",
  },
  {
    name: "SRGI",
    logo: "/assets/images/srlogo.png",
    url: "https://www.srgi.in/",
  },
  {
    name: "SmartX foundation",
    logo: "/assets/images/iitklogo.png",
    url: "https://example.com/smartx-foundation",
  },
  {
    name: "Old Child Foundation ",
    logo: "/assets/images/oldchildlogo.png",
    url: "https://oldchildfoundation.com/",
  },
  {
    name: "Hope Foundation",
    logo: "/assets/images/hopelogo.png",
    url: "https://hopefoundation.org.in/",
  },
  {
    name: "Shiksharthi Private Limited",
    logo: "/assets/images/shikshasarthilogo.png",
    url: "https://shikshasarthi.com/",
  },
];

const Collaborations: React.FC = () => {
  const logos = [...collaborations, ...collaborations];
  return (
    <section className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
          Our{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
            Collaborations
          </span>
        </h2>
        <p className="text-gray-600 max-w-4xl text-base text-center sm:text-lg mx-auto mb-6 sm:mb-12">
          Proudly partnered with leading organizations and institutions who
          share our vision for transformative learning. Together, we&apos;re creating
          real-world opportunities and driving positive change in education.
        </p>
        <div className="overflow-hidden relative">
          <div
            className="flex items-center gap-6 sm:gap-12 min-w-max animate-slide-infinite"
          >
            {logos.map((item, idx) => (
              <Link
                key={idx}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 flex flex-col items-center justify-center w-36 sm:w-48 h-16 sm:h-24 px-4"
                title={item.name}
              >
                <Image
                  src={item.logo}
                  alt={item.name}
                  className="h-10 sm:h-16 object-contain mb-2 drop-shadow-md"
                  draggable={false}
                  width={128}
                  height={64}
                />
                <span className="text-xs text-gray-500 font-medium text-center break-words">
                  {item.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <style jsx global>{`
        @keyframes slide-infinite {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-slide-infinite {
          animation: slide-infinite 45s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Collaborations;
