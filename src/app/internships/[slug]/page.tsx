import InternshipPage from "@/components/InternshipPage";
import { notFound } from "next/navigation";

// @ts-expect-error: Next.js dynamic route params type
export default async function Page({ params }) {
  const { slug } = params;
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://shikshartgamifiedlms.onrender.com/api';
  console.log('API URL:', API_BASE_URL); // Debug log
  const res = await fetch(`${API_BASE_URL}/internships/${slug}`, {
    cache: "no-store",
  });
  if (!res.ok) {
    notFound();
  }
  const internship = await res.json();

  return (
    <InternshipPage
      title={internship.title}
      description={internship.description}
      priceRange={internship.priceRange}
      duration={internship.duration}
      targetAudience={internship.targetAudience}
      curriculum={internship.curriculum}
      outcomes={internship.outcomes}
      stacks={internship.stacks}
      tools={internship.tools}
      requirements={internship.requirements}
      perks={internship.perks}
      path={internship.path}
    />
  );
} 