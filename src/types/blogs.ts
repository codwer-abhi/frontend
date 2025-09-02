export type BlogPost = {
  id: string; // Unique identifier for the blog post
  title: string;
  slug: string; // URL-friendly version of the title
  heroImageUrl: string; // URL for the main image of the blog post
  altText: string; // Alt text for the hero image
  category: "student" | "startup" | "college" | "general";
  tags: string[];
  author: {
    name: string;
    avatarUrl?: string; // Optional: URL to author's profile picture
  };
  excerpt: string; // A short summary for listings
  content: string; // The full HTML or Markdown content of the blog post (simplified here for example)
  readingTimeMinutes?: number; // Estimated reading time
  isFeatured: boolean; // Whether it should be prominently displayed
  views: number; // Number of times the blog post has been viewed
  createdAt: string; // ISO 8601 string (e.g., "YYYY-MM-DDTHH:MM:SSZ")
  updatedAt?: string; // Optional: if the post has been revised
};

export const BLOGS: BlogPost[] = [
  {
    id: "post-101",
    title: "The Future of AI in Everyday Life",
    slug: "future-ai-everyday-life",
    heroImageUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af036?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    altText:
      "Robotic hand interacting with a human hand, symbolizing AI integration",
    category: "startup",
    tags: ["AI", "Future Tech", "Innovation", "Smart Homes"],
    author: {
      name: "Alice Johnson",
      avatarUrl:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    createdAt: "2024-03-15T10:00:00Z",
    updatedAt: "2024-03-16T14:30:00Z",
    excerpt:
      "Explore how artificial intelligence is rapidly integrating into our daily routines, from smart assistants to predictive analytics, shaping a new era of convenience and efficiency.",
    content:
      "<p>Artificial intelligence is no longer a futuristic concept but a present reality that continues to evolve at an astounding pace. From personal assistants in our smartphones to sophisticated algorithms powering self-driving cars, AI's footprint in our daily lives is expanding.</p><p>One of the most significant impacts of AI is in personalization. Streaming services suggest content based on our viewing habits, e-commerce sites recommend products, and even our news feeds are curated by AI algorithms. This level of customization enhances user experience but also raises questions about filter bubbles and data privacy.</p><p>In the home, smart devices powered by AI are becoming ubiquitous. Thermostats learn our preferences, lighting systems adjust to our mood, and security cameras use facial recognition. These innovations promise greater comfort and energy efficiency, transforming our living spaces into intelligent environments.</p><p>Looking ahead, AI's role is set to become even more pervasive. Healthcare could see AI-driven diagnostics and personalized treatment plans. Education might leverage AI for adaptive learning experiences tailored to individual student needs. The challenges, of course, include ethical considerations, job displacement, and the need for robust regulatory frameworks. However, the potential for AI to solve complex global issues, from climate change to disease, remains a powerful driving force behind its development.</p>",
    readingTimeMinutes: 7,
    isFeatured: true,
    views: 1250,
  },
  {
    id: "post-102",
    title: "Mastering Remote Work: Tips for Productivity and Well-being",
    slug: "mastering-remote-work-productivity-wellbeing",
    heroImageUrl:
      "https://images.unsplash.com/photo-1589939525624-9b251125219e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    altText:
      "Person working on a laptop in a cozy home office setting with plants",
    category: "startup",
    tags: [
      "Remote Work",
      "Productivity",
      "Well-being",
      "Work From Home",
      "Lifestyle",
    ],
    author: {
      name: "Bob Lee",
    },
    createdAt: "2024-02-28T09:30:00Z",
    excerpt:
      "Working remotely offers flexibility but comes with its own set of challenges. Discover practical strategies to stay productive, maintain focus, and prioritize your well-being while working from home.",
    content:
      "<p>Remote work has become a staple for many, offering unparalleled flexibility but also requiring new strategies to maintain productivity and personal well-being. The blurred lines between home and office can lead to burnout if not managed effectively.</p><p>A crucial first step is to establish a dedicated workspace. Even a small corner of a room can help mentally separate your work life from your home life. Keep it tidy, well-lit, and equipped with essentials. This physical demarcation signals to your brain that it's time to focus.</p><p>Time management is equally vital. Implement a structured routine, including fixed start and end times, and schedule breaks. Techniques like the Pomodoro Method can help maintain focus and prevent fatigue. Over-communication with your team is also key; regular check-ins and clear expectations ensure everyone stays on the same page.</p><p>Beyond productivity, prioritizing well-being is non-negotiable. Step away from your screen periodically, take short walks, or engage in hobbies. Maintain social connections with colleagues through virtual coffee breaks or team-building activities. Remember, remote work is a marathon, not a sprint, and sustainable habits are essential for long-term success.</p>",
    readingTimeMinutes: 5,
    isFeatured: false,
    views: 890,
  },
  {
    id: "post-103",
    title: "The Art of Mindful Eating: Savoring Every Bite",
    slug: "art-mindful-eating",
    heroImageUrl:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1999&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    altText: "A person mindfully eating a bowl of salad with fresh ingredients",
    category: "college",
    tags: ["Mindfulness", "Nutrition", "Wellness", "Healthy Habits", "Eating"],
    author: {
      name: "Dr. Clara Health",
    },
    createdAt: "2024-01-20T11:45:00Z",
    excerpt:
      "Discover how mindful eating can transform your relationship with food, promote healthier habits, and enhance your overall well-being by paying attention to every sensation.",
    content:
      "<p>In our fast-paced world, eating often becomes a hurried activity, a means to an end rather than an experience to be savored. Mindful eating, however, invites us to slow down, pay attention, and truly connect with our food and our bodies.</p><p>The essence of mindful eating lies in being present. This means engaging all your senses: noticing the colors, textures, aromas, and flavors of your meal. It involves listening to your body's signals of hunger and fullness, rather than eating out of habit or emotion.</p><p>Start by eliminating distractions. Turn off the TV, put away your phone, and focus solely on your meal. Take smaller bites and chew thoroughly, allowing yourself to fully experience each mouthful. Pay attention to how the food feels in your mouth, its temperature, and its journey as you swallow.</p><p>Mindful eating isn't about rigid rules or dieting; it's about cultivating awareness. It can help you make healthier food choices, reduce overeating, and improve digestion. By fostering a more conscious relationship with food, you not only nourish your body but also cultivate a deeper appreciation for the simple act of eating.</p>",
    readingTimeMinutes: 6,
    isFeatured: false,
    views: 720,
  },
];
