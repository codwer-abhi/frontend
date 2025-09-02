import InternshipPage from "@/components/InternshipPage";

export default function AIMLInternship() {
  return (
    <InternshipPage
      title="AI & Machine Learning Internship"
      description="Build real-world AI solutions using Python, LLMs, and automation tools. No heavy math required!"
      targetAudience={[
        "Students (12th + UG)",
        "Freshers / Career switchers",
        "Tech enthusiasts & AI beginners",
        "No coding degree? Totally fine.",
      ]}
      stacks={["Python", "OpenAI", "LangChain", "Scikit-Learn"]}
      duration="4 / 8 / 12 weeks"
      tools={["Google Colab", "Jupyter", "Make.com", "HuggingFace"]}
      priceRange="₹999–₹2999 (track-based)"
      outcomes={[
        "Build chatbots & recommendation engines",
        "Learn prompt engineering + LLM workflows",
        "Train ML models (classification, clustering)",
        "Design no-code automation flows (Zapier/Make)",
      ]}
      perks={[
        "Work on real-world automation projects",
        "Access to GitHub repos + Colab notebooks",
        "Certificate + Letter of Recommendation",
        "Bonus rewards for custom AI solutions",
      ]}
      curriculum={[
        {
          week: "Week 1-2",
          topic: "Python & AI Foundations",
          details: "Python, NumPy, Pandas, prompt engineering basics",
        },
        {
          week: "Week 3-4",
          topic: "LLMs & LangChain",
          details: "OpenAI APIs, agents, chains, tools, embeddings",
        },
        {
          week: "Week 5-6",
          topic: "Machine Learning Essentials",
          details: "Scikit-Learn, classification, clustering models",
        },
        {
          week: "Week 7-8",
          topic: "Deployment & Automation",
          details: "Colab, Make.com, HuggingFace Spaces, Zapier",
        },
      ]}
      requirements={[
        "Basic Python or logic building skills",
        "Curiosity for AI/ML and automation",
        "Access to a laptop & internet",
        "Self-discipline and consistency",
      ]}
      path="/assets/gif/ai-ml.gif"
    />
  );
}
