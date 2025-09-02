"use client";

// app/blog/[id]/page.tsx
// This component can be a Server Component because it only reads static data
// and doesn't use client-side hooks.

import { BlogPost } from "@/types/blogs"; // Import your BLOGS array
import Image from "next/image"; // For optimized image handling
import { Calendar, User, Clock, Tag } from "lucide-react"; // Icons
import GlowingPatch from "@/components/GlowingPatch";
import { useEffect, useState } from "react";

const Page = ({ params }: { params: { slug: string } }) => {
  const [blog, setBlog] = useState<BlogPost | null>(null);
  useEffect(() => {
    // Fetch data or perform any side effects here
    const fetchBlog = async () => {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/blog/${params.slug}`,
      );
      const data = await response.json();
      console.log(data);
      setBlog(data);
    };
    fetchBlog();
  }, [params.slug]);

  // // If no blog is found, render a 404 page
  // if (!blog) {
  //   notFound(); // Next.js utility for 404
  // }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      {/* margin top for the navbar */}
      <div className="mt-20 max-w-4xl mx-auto bg-white rounded-lg overflow-hidden">
        <GlowingPatch />
        {/* Hero Image Section */}
        {blog && blog.heroImageUrl && (
          <div className="relative w-full h-72 sm:h-96">
            <Image
              src={blog.heroImageUrl}
              alt={blog.altText || blog.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 50vw"
              style={{ objectFit: "cover" }}
              className="object-center"
              priority // Prioritize loading for LCP
            />
          </div>
        )}

        {/* Blog Content Section */}
        <article className="p-6 sm:p-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
            {blog && blog.title}
          </h1>

          {/* Metadata: Author, Date, Reading Time, Category */}
          <div className="flex flex-wrap items-center text-sm text-gray-600 mb-6 border-b pb-4 gap-4">
            <span className="flex items-center">
              <User className="h-4 w-4 mr-1 text-blue-500" />
              {blog && blog.author.name}
            </span>
            <span className="flex items-center">
              <Calendar className="h-4 w-4 mr-1 text-green-500" />
              {/* Format the Date object to a readable string */}
              {blog &&
                new Date(blog.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
            </span>
            {blog && blog.readingTimeMinutes && blog.readingTimeMinutes > 0 && (
              <span className="flex items-center">
                <Clock className="h-4 w-4 mr-1 text-purple-500" />
                {blog.readingTimeMinutes} min read
              </span>
            )}
            {blog && blog.category && (
              <span className="flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                <Tag className="h-3 w-3 mr-1" />
                {blog && blog.category}
              </span>
            )}
          </div>

          {/* The main content rendered from HTML string using dangerouslySetInnerHTML */}
          <div
            className="prose prose-lg max-w-none text-gray-800 leading-relaxed"
            // THIS IS THE KEY: Trusting your admin panel, so directly setting HTML
            dangerouslySetInnerHTML={{ __html: blog?.content ?? "" }}
          />

          {/* Tags Section */}
          {blog && blog.tags && blog.tags.length > 0 && (
            <div className="mt-8 pt-4 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                Tags:
              </h3>
              <div className="flex flex-wrap gap-2">
                {blog &&
                  blog.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
              </div>
            </div>
          )}
        </article>
      </div>
    </div>
  );
};

export default Page;
