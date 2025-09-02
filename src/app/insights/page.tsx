"use client";

import Link from "next/link";
import Image from "next/image"; // Import Image component for optimized images
import { useEffect, useState } from "react";
import { BlogPost } from "@/types/blogs"; // Assuming BlogPost is defined in this path

const Page = () => {
  // Helper function to format dates
  const formatDate = (dateString: string | undefined): string => {
    if (!dateString) return "";
    const dateObject = new Date(dateString);
    if (isNaN(dateObject.getTime())) {
      return "Invalid Date";
    }
    return dateObject.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const [blogs, setBlogs] = useState<BlogPost[]>([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blog`);
        const data = await response.json();
        setBlogs(data);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className="mt-20 max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Header */}
      <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 text-center mb-4">
        Insights
      </h1>
      <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mb-12">
        Dive into our latest articles, tutorials, and thoughts on technology,
        design, and more.
      </p>

      {/* Blog List Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog) => {
          return (
            <article
              key={blog.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 overflow-hidden"
            >
              <Link href={`/insights/${blog.slug}`} className="block h-full">
                {/* Hero Image */}
                <div className="relative w-full h-48 sm:h-56 lg:h-64">
                  <Image
                    src={blog.heroImageUrl}
                    alt={blog.altText}
                    fill // Use fill to make image cover its parent
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" // Optimize image loading
                    className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                  />
                </div>
                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                    {blog.category}
                  </span>
                  <h2 className="text-xl font-bold text-gray-900 mb-2 leading-tight">
                    {blog.title}
                  </h2>
                  <p className="text-gray-600 text-base mb-4 flex-grow">
                    {blog.excerpt}
                  </p>
                  {/* Meta Information */}
                  <div className="flex flex-wrap items-center text-sm text-gray-500 mt-auto">
                    <div className="flex items-center mr-4">
                      {blog.author.avatarUrl && (
                        <Image
                          src={blog.author.avatarUrl}
                          alt={blog.author.name}
                          width={24}
                          height={24}
                          className="rounded-full mr-2 object-cover"
                        />
                      )}
                      <span>{blog.author.name}</span>
                    </div>
                    <div className="flex items-center mr-4">
                      <time dateTime={blog.createdAt}>
                        {formatDate(blog.createdAt)}
                      </time>
                      {blog.updatedAt && (
                        <time
                          dateTime={blog.updatedAt}
                          className="ml-1 text-gray-400 italic"
                        >
                          (Updated: {formatDate(blog.updatedAt)})
                        </time>
                      )}
                    </div>
                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                      {blog.readingTimeMinutes} min read
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          );
        })}
      </section>
    </div>
  );
};

export default Page;
