"use client"; // This is a Client Component, needed for state management and modals

import React, { useState, useEffect, FormEvent } from "react";
import Link from "next/link";
import { BlogPost } from "@/types/blogs"; // Assuming BlogPost matches your schema structure

// Helper function to estimate reading time
const calculateReadingTime = (text: string): number => {
  const wordsPerMinute = 200; // Average reading speed
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.ceil(words / wordsPerMinute);
};

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // --- State for the new blog creation form fields ---
  const [newBlogTitle, setNewBlogTitle] = useState<string>("");
  const [newBlogExcerpt, setNewBlogExcerpt] = useState<string>("");
  const [newBlogParagraphs, setNewBlogParagraphs] = useState<string[]>([""]); // Start with one empty paragraph
  const [newBlogHeroImageUrl, setNewBlogHeroImageUrl] = useState<string>("");
  const [newBlogAltText, setNewBlogAltText] = useState<string>("");
  const [newBlogCategory, setNewBlogCategory] = useState<string>("general"); // Default category from enum
  const [newBlogTags, setNewBlogTags] = useState<string>(""); // Stored as comma-separated string in state
  const [newBlogAuthorName, setNewBlogAuthorName] = useState<string>("");
  const [newBlogAuthorAvatarUrl, setNewBlogAuthorAvatarUrl] =
    useState<string>("");
  const [newBlogIsFeatured, setNewBlogIsFeatured] = useState<boolean>(false);
  // --- End of new blog form state ---

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      setError(null); // Clear previous errors
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blog`);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: BlogPost[] = await response.json();
        // console.log("Fetched blogs:", data); // For debugging
        setBlogs(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(`Failed to fetch blogs: ${err.message}`);
        } else {
          setError("An unknown error occurred while fetching blogs.");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []); // Empty dependency array means this runs once on mount

  // --- Paragraph management functions ---
  const handleAddParagraph = () => {
    setNewBlogParagraphs([...newBlogParagraphs, ""]);
  };

  const handleParagraphChange = (index: number, value: string) => {
    const updatedParagraphs = [...newBlogParagraphs];
    updatedParagraphs[index] = value;
    setNewBlogParagraphs(updatedParagraphs);
  };

  const handleRemoveParagraph = (index: number) => {
    const updatedParagraphs = newBlogParagraphs.filter((_, i) => i !== index);
    setNewBlogParagraphs(updatedParagraphs);
  };
  // --- End of paragraph management ---

  // --- Blog Submission Handler ---
  const handleCreateBlogSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true); // Set loading state for submission
    setError(null); // Clear previous errors

    try {
      // 1. Prepare content HTML
      const contentHtml = newBlogParagraphs
        .map((p) => `<p>${p}</p>`) // <p> tags are block-level, no need for <br/> between them usually
        .join("");

      // 2. Estimate reading time
      const estimatedReadingTime = calculateReadingTime(contentHtml);

      // 3. Generate slug
      const generatedSlug = newBlogTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-*|-*$/g, "");

      // 4. Parse tags from comma-separated string to array
      const parsedTags = newBlogTags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag !== "");

      // 5. Construct the data object matching your Mongoose schema
      const newBlogData = {
        title: newBlogTitle,
        slug: generatedSlug,
        heroImageUrl: newBlogHeroImageUrl,
        altText: newBlogAltText,
        category: newBlogCategory,
        tags: parsedTags,
        author: {
          name: newBlogAuthorName,
          avatarUrl: newBlogAuthorAvatarUrl, // Optional
        },
        excerpt: newBlogExcerpt,
        content: contentHtml,
        readingTimeMinutes: estimatedReadingTime,
        isFeatured: newBlogIsFeatured,
        // 'views' and 'createdAt/updatedAt' will be handled by the backend defaults/timestamps
      };

      console.log("Submitting new blog data:", newBlogData);

      // 6. Make the actual API call
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blog`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Add Authorization header if your API requires authentication
          // 'Authorization': `Bearer ${yourAuthToken}`,
        },
        body: JSON.stringify(newBlogData),
        credentials: "include", // Essential if your backend uses cookies/sessions for authentication
      });

      if (!response.ok) {
        // Attempt to parse a detailed error message from the backend
        const errorData = await response
          .json()
          .catch(() => ({ message: "No detailed error message from server." }));
        throw new Error(
          `HTTP error! Status: ${response.status}. ${errorData.message || "Unknown server error."}`,
        );
      }

      const createdBlog: BlogPost = await response.json();
      setBlogs((prevBlogs) => [...prevBlogs, createdBlog]); // Add the newly created blog to your state
      alert("Blog created successfully!");
      setIsModalOpen(false); // Close the modal

      // 7. Reset all form fields
      setNewBlogTitle("");
      setNewBlogExcerpt("");
      setNewBlogParagraphs([""]);
      setNewBlogHeroImageUrl("");
      setNewBlogAltText("");
      setNewBlogCategory("general");
      setNewBlogTags(""); // Reset to empty string
      setNewBlogAuthorName("");
      setNewBlogAuthorAvatarUrl("");
      setNewBlogIsFeatured(false);
    } catch (err) {
      if (err instanceof Error) {
        setError(`Failed to create blog: ${err.message}`);
        alert(`Error creating blog: ${err.message}`);
      } else {
        setError("An unknown error occurred while creating the blog.");
        alert("An unknown error occurred while creating the blog.");
      }
    } finally {
      setLoading(false); // End loading state after submission attempt
    }
  };
  // --- End of Blog Submission Handler ---

  if (loading) {
    return (
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">Admin Blog Management</h1>
        <p>Loading blogs...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">Admin Blog Management</h1>
        <p className="text-red-500">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Admin Blog Management</h1>

      <button
        onClick={() => setIsModalOpen(true)}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-6"
      >
        Create New Blog
      </button>

      {blogs.length === 0 ? (
        <p>No blogs found. Create one!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <Link
              key={blog.id} // Use blog.id (Mongoose virtual) or blog._id (raw MongoDB) depending on backend serialization
              href={`/admin/insights/${blog.id}`}
              legacyBehavior
            >
              <div className="block bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 cursor-pointer">
                <h2 className="text-xl font-semibold mb-2">{blog.title}</h2>
                <p className="text-gray-600 mb-3">{blog.excerpt}</p>
                <div className="text-sm text-gray-500">
                  <p>
                    Created: {new Date(blog.createdAt).toLocaleDateString()}
                  </p>
                  {blog.updatedAt && (
                    <p>
                      Last Updated:{" "}
                      {new Date(blog.updatedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Create New Blog Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop overlay */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => {
              setIsModalOpen(false);
              // Reset all form fields on close
              setNewBlogTitle("");
              setNewBlogExcerpt("");
              setNewBlogParagraphs([""]);
              setNewBlogHeroImageUrl("");
              setNewBlogAltText("");
              setNewBlogCategory("general");
              setNewBlogTags("");
              setNewBlogAuthorName("");
              setNewBlogAuthorAvatarUrl("");
              setNewBlogIsFeatured(false);
            }}
          ></div>

          {/* Modal Content */}
          <div className="relative bg-gray-100 rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-300">
              <h3 className="font-bold text-xl text-zinc-700">
                Create New Blog
              </h3>
              <button
                className="btn btn-sm btn-circle btn-ghost"
                onClick={() => {
                  setIsModalOpen(false);
                  // Reset all form fields on close
                  setNewBlogTitle("");
                  setNewBlogExcerpt("");
                  setNewBlogParagraphs([""]);
                  setNewBlogHeroImageUrl("");
                  setNewBlogAltText("");
                  setNewBlogCategory("general");
                  setNewBlogTags("");
                  setNewBlogAuthorName("");
                  setNewBlogAuthorAvatarUrl("");
                  setNewBlogIsFeatured(false);
                }}
              >
                ✕
              </button>
            </div>

            {/* Form Content */}
            <div className="p-6">
              <form onSubmit={handleCreateBlogSubmit} className="space-y-6">
                <div className="form-control">
                  <label htmlFor="title" className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Title:
                    </span>
                  </label>
                  <input
                    type="text"
                    id="title"
                    className="input input-bordered bg-white w-full focus:input-primary"
                    value={newBlogTitle}
                    onChange={(e) => setNewBlogTitle(e.target.value)}
                    placeholder="Enter blog title"
                    required
                  />
                </div>

                <div className="form-control">
                  <label htmlFor="heroImageUrl" className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Hero Image URL:
                    </span>
                  </label>
                  <input
                    type="url" // Use type="url" for better browser validation
                    id="heroImageUrl"
                    className="input input-bordered bg-white w-full focus:input-primary"
                    value={newBlogHeroImageUrl}
                    onChange={(e) => setNewBlogHeroImageUrl(e.target.value)}
                    placeholder="e.g., https://example.com/image.jpg"
                    required
                  />
                </div>

                <div className="form-control">
                  <label htmlFor="altText" className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Alt Text for Image:
                    </span>
                  </label>
                  <input
                    type="text"
                    id="altText"
                    className="input input-bordered bg-white w-full focus:input-primary"
                    value={newBlogAltText}
                    onChange={(e) => setNewBlogAltText(e.target.value)}
                    placeholder="A descriptive text for the image"
                    required
                  />
                </div>

                <div className="form-control">
                  <label htmlFor="category" className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Category:
                    </span>
                  </label>
                  <select
                    id="category"
                    className="select select-bordered bg-white w-full focus:select-primary"
                    value={newBlogCategory}
                    onChange={(e) => setNewBlogCategory(e.target.value)}
                    required
                  >
                    <option value="student">Student</option>
                    <option value="college">College</option>
                    <option value="startup">Startup</option>
                    <option value="general">General</option>
                  </select>
                </div>

                <div className="form-control">
                  <label htmlFor="tags" className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Tags (comma-separated):
                    </span>
                  </label>
                  <input
                    type="text"
                    id="tags"
                    className="input input-bordered bg-white w-full focus:input-primary"
                    value={newBlogTags}
                    onChange={(e) => setNewBlogTags(e.target.value)}
                    placeholder="e.g., JavaScript, React, Web Dev"
                  />
                </div>

                <div className="form-control">
                  <label htmlFor="authorName" className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Author Name:
                    </span>
                  </label>
                  <input
                    type="text"
                    id="authorName"
                    className="input input-bordered bg-white w-full focus:input-primary"
                    value={newBlogAuthorName}
                    onChange={(e) => setNewBlogAuthorName(e.target.value)}
                    placeholder="e.g., John Doe"
                    required
                  />
                </div>

                <div className="form-control">
                  <label htmlFor="authorAvatarUrl" className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Author Avatar URL (Optional):
                    </span>
                  </label>
                  <input
                    type="url"
                    id="authorAvatarUrl"
                    className="input input-bordered bg-white w-full focus:input-primary"
                    value={newBlogAuthorAvatarUrl}
                    onChange={(e) => setNewBlogAuthorAvatarUrl(e.target.value)}
                    placeholder="e.g., https://example.com/avatar.jpg"
                  />
                </div>

                <div className="form-control">
                  <label htmlFor="excerpt" className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Excerpt:
                    </span>
                  </label>
                  <textarea
                    id="excerpt"
                    className="textarea textarea-bordered bg-white w-full focus:textarea-primary h-24"
                    value={newBlogExcerpt}
                    onChange={(e) => setNewBlogExcerpt(e.target.value)}
                    placeholder="A brief summary of your blog post"
                    required
                  ></textarea>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Content Paragraphs:
                    </span>
                  </label>
                  {newBlogParagraphs.map((paragraph, index) => (
                    <div key={index} className="flex items-center gap-2 mb-3">
                      <textarea
                        className="textarea textarea-bordered bg-white w-full focus:textarea-primary h-32 flex-grow"
                        placeholder={`Paragraph ${index + 1}`}
                        value={paragraph}
                        onChange={(e) =>
                          handleParagraphChange(index, e.target.value)
                        }
                        required
                      ></textarea>
                      {newBlogParagraphs.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveParagraph(index)}
                          className="btn btn-sm btn-circle btn-error btn-outline"
                          title="Remove paragraph"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleAddParagraph}
                    className="btn btn-accent btn-outline text-sm mt-2"
                  >
                    Add Paragraph
                  </button>
                </div>

                <div className="form-control">
                  <label className="label cursor-pointer justify-start gap-2">
                    <input
                      type="checkbox"
                      className="checkbox checkbox-primary"
                      checked={newBlogIsFeatured}
                      onChange={(e) => setNewBlogIsFeatured(e.target.checked)}
                    />
                    <span className="label-text font-medium text-zinc-700">
                      Mark as Featured
                    </span>
                  </label>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t border-gray-300">
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => {
                      setIsModalOpen(false);
                      // Reset all form fields on cancel
                      setNewBlogTitle("");
                      setNewBlogExcerpt("");
                      setNewBlogParagraphs([""]);
                      setNewBlogHeroImageUrl("");
                      setNewBlogAltText("");
                      setNewBlogCategory("general");
                      setNewBlogTags("");
                      setNewBlogAuthorName("");
                      setNewBlogAuthorAvatarUrl("");
                      setNewBlogIsFeatured(false);
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary btn-outline"
                    disabled={loading} // Disable button while submitting
                  >
                    {loading ? (
                      <>
                        <span className="loading loading-spinner loading-sm"></span>
                        Creating...
                      </>
                    ) : (
                      "Create Blog"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
