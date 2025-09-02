// import { FaStar } from "react-icons/fa";
// import Link from "next/link";
// import GlassCard from "../GlassCard";

// const internships = [
//   {
    // title: "React Native for Beginners",
//     instructor: "John Doe",
//     rating: 4.8,
//     price: "Free",
//   },
//   {
//     title: "Mastering JavaScript",
//     instructor: "Jane Smith",
//     rating: 4.7,
//     price: "$49",
//   },
//   {
//     title: "UI/UX Design Essentials",
//     instructor: "Emily Lee",
//     rating: 4.9,
//     price: "Free",
//   },
// ];

// const CoursePreview = () => {
//   return (
//     <section className="max-w-7xl mx-auto px-6 py-20 text-gray-800">
//       <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
//         Internship Opportunities
//       </h2>
//       {/* Cards Grid */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             internships.map((internship, idx) => {
//               const Icon = iconMap[internship.icon] || ServerCog;
//               return (
//                 <Link
//                   key={internship._id}
//                   href={`/internships/${internship.slug}`}
//                   className="group block"
//                   style={{
//                     animationDelay: `${idx * 100}ms`,
//                   }}
//                 >
//                   <GlassCard
//                     key={internship._id || idx}
//                     className="cursor-pointer group"
//                   >
//                     <div
//                       className={`
//                     relative overflow-hidden rounded-2xl border border-gray-200/50 
//                     bg-gradient-to-br ${internship.bgGradient} backdrop-blur-sm
//                     hover:shadow-2xl hover:shadow-purple-500/10 
//                     transform hover:scale-[1.02] hover:-translate-y-1
//                     transition-all duration-500 ease-out
//                     group-hover:bg-gradient-to-br ${internship.hoverGradient}
//                   `}
//                     >
//                       {/* Animated border gradient */}
//                       <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
//                         <div
//                           className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${internship.gradient} opacity-20 blur-sm`}
//                         ></div>
//                       </div>

//                       {/* Shine effect */}
//                       <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>

//                       <div className="relative p-8">
//                         {/* Icon with animated background */}
//                         <div className="relative mb-6">
//                           <div
//                             className={`
//                         absolute inset-0 rounded-2xl opacity-20 
//                         bg-gradient-to-br ${internship.gradient} 
//                         group-hover:opacity-30 group-hover:scale-110 
//                         transition-all duration-500 blur-xl
//                       `}
//                           ></div>
//                           <div
//                             className={`
//                         relative w-16 h-16 rounded-2xl 
//                         bg-gradient-to-br ${internship.gradient} 
//                         flex items-center justify-center
//                         group-hover:scale-110 group-hover:rotate-3
//                         transition-all duration-500 shadow-lg
//                       `}
//                           >
//                             <Icon className="w-8 h-8 text-white drop-shadow-sm" />
//                           </div>
//                         </div>

//                         {/* Content */}
//                         <div className="space-y-4">
//                           <h3 className="text-2xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors duration-300">
//                             {internship.name}
//                           </h3>

//                           <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
//                             {internship.subtitle}
//                           </p>

//                           {/* CTA with animated arrow */}
//                           <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-700 transition-colors duration-300">
//                             <span className="mr-2">Learn More</span>
//                             <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
//                           </div>
//                         </div>
//                       </div>

//                       {/* Bottom accent line */}
//                       <div
//                         className={`
//                     absolute bottom-0 left-0 right-0 h-1 
//                     bg-gradient-to-r ${internship.gradient} 
//                     transform scale-x-0 group-hover:scale-x-100 
//                     transition-transform duration-500 ease-out
//                   `}
//                       ></div>
//                     </div>
//                   </GlassCard>
//                 </Link>
//               );
//             })
//           )}
//         </div>
//       </div>
//       <div className="text-center mt-10">
//         <Link href="/internships">
//           <button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 shadow-lg">
//             View All Internships
//           </button>
//         </Link>
//       </div>
//     </section>
//   );
// };

// export default CoursePreview;