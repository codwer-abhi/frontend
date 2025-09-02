import InternshipPage from "@/components/InternshipPage";

export default function AppDevelopmentInternship() {
  return (
     <InternshipPage
      title="Mobile App Development Internship"
      description="Design and build fully functional mobile apps using Flutter, React Native, or Kotlin with real-world deployment experience."
      targetAudience={[
        "Students (12th + UG)",
        "Freshers / Career switchers",
        "App enthusiasts & builders",
        "No prior app experience needed",
      ]}
      stacks={["Flutter", "React Native", "Kotlin"]}
      duration="6 / 8 / 12 weeks"
      tools={["Firebase", "Android Studio", "VS Code"]}
      priceRange="₹499–₹1499 (track-based)"
      outcomes={[
        "Build 1–2 fully functional mobile apps",
        "Integrate Firebase, add push notifications",
        "Implement design systems, animations & debugging",
      ]}
      perks={[
        "App published on Play Store",
        "Access to premium Flutter templates",
        "1:1 mentorship from senior app developers",
      ]}
      curriculum={[
        {
          week: "Week 1-2",
          topic: "UI Development & Navigation",
          details: "Widgets, navigation stacks, layouts (Flutter/React Native)",
        },
        {
          week: "Week 3-4",
          topic: "Backend & Firebase Integration",
          details: "Auth, Firestore DB, push notifications, analytics",
        },
        {
          week: "Week 5-6",
          topic: "Animations & State Management",
          details: "Lottie, custom transitions, Provider/Zustand/Bloc",
        },
        {
          week: "Week 7-8",
          topic: "Debugging & Deployment",
          details: "Testing, app signing, Play Store publishing",
        },
      ]}
      requirements={[
        "Basic programming or logic skills",
        "Laptop with Android Studio / VS Code",
        "Willingness to learn UI + backend concepts",
        "Consistency and curiosity",
      ]}
      path="/assets/gif/appdev.gif"
    />
  );
}
