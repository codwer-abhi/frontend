"use client"; // This is a Client Component, needed for state management and forms

import React, { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { BlogPost } from "@/types/blogs";

type BlogCategory = "student" | "college" | "startup" | "general";

interface EditBlogPageProps {
  params: {
    id: string; // The dynamic segment [id] from the URL
  };
}

// Helper function to convert HTML content string to an array of paragraphs
const parseContentToParagraphs = (htmlContent: string): string[] => {
  if (!htmlContent) return [""];
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlContent, "text/html");
  const paragraphs = Array.from(doc.querySelectorAll("p")).map(
    (p) => p.innerHTML,
  );
  return paragraphs.length ? paragraphs : [""]; // Ensure at least one empty paragraph
};

// Helper function to convert an array of paragraphs back to an HTML string
const joinParagraphsToContent = (paragraphs: string[]): string => {
  return paragraphs.map((p) => `<p>${p}</p>`).join("");
};

export default function EditBlogPage({ params }: EditBlogPageProps) {
  const { id } = params;
  const router = useRouter();

  const [blog, setBlog] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Form state
  const [title, setTitle] = useState<string>("");
  const [heroImageUrl, setHeroImageUrl] = useState<string>("");
  const [altText, setAltText] = useState<string>("");
  const [category, setCategory] = useState<
    "student" | "college" | "startup" | "general"
  >("student");
  const [tagsInput, setTagsInput] = useState<string>(""); // Comma-separated string for input
  const [authorName, setAuthorName] = useState<string>("");
  const [authorAvatarUrl, setAuthorAvatarUrl] = useState<string>("");
  const [excerpt, setExcerpt] = useState<string>("");
  const [contentParagraphs, setContentParagraphs] = useState<string[]>([""]); // Array for dynamic paragraphs
  const [readingTimeMinutes, setReadingTimeMinutes] = useState<number>(1);
  const [isFeatured, setIsFeatured] = useState<boolean>(false);
  // Views will be displayed, but not directly editable here usually
  // const [views, setViews] = useState<number>(0);

  useEffect(() => {
    const fetchBlogPost = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/blog/id/${id}`,
        );
        if (!response.ok) {
          throw new Error(`Failed to fetch blog post: ${response.statusText}`);
        }
        const data: BlogPost = await response.json();
        populateForm(data);
        setBlog(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unknown error occurred.");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchBlogPost();

    // For now, use dummy data from BLOGS array
    // setLoading(true);
    // const foundBlog = BLOGS.find((b) => b.id === id);
    // if (foundBlog) {
    //   populateForm(foundBlog);
    //   setBlog(foundBlog);
    //   setError(null);
    // } else {
    //   setError("Blog post not found.");
    //   // Optionally redirect to a 404 page or blog list
    //   // router.push('/admin/blogs');
    // }
    // setLoading(false);
  }, [id]); // Re-run effect if slug changes (e.g., navigating between edit pages)

  const populateForm = (blogData: BlogPost) => {
    setTitle(blogData.title);
    setHeroImageUrl(blogData.heroImageUrl);
    setAltText(blogData.altText);
    setCategory(blogData.category);
    setTagsInput(blogData.tags.join(", ")); // Convert array to comma-separated string
    setAuthorName(blogData.author.name);
    setAuthorAvatarUrl(blogData.author.avatarUrl || ""); // Handle optional avatarUrl
    setExcerpt(blogData.excerpt);
    setContentParagraphs(parseContentToParagraphs(blogData.content)); // Parse HTML content
    setReadingTimeMinutes(blogData.readingTimeMinutes || 1);
    setIsFeatured(blogData.isFeatured);
    // setViews(blogData.views); // Views are typically not edited directly
  };

  const handleAddParagraph = () => {
    setContentParagraphs([...contentParagraphs, ""]);
  };

  const handleParagraphChange = (index: number, value: string) => {
    const updatedParagraphs = [...contentParagraphs];
    updatedParagraphs[index] = value;
    setContentParagraphs(updatedParagraphs);
  };

  const handleRemoveParagraph = (index: number) => {
    const updatedParagraphs = contentParagraphs.filter((_, i) => i !== index);
    setContentParagraphs(updatedParagraphs.length ? updatedParagraphs : [""]); // Ensure at least one field
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true); // Indicate submission is in progress
    setError(null);

    const updatedBlog: Partial<BlogPost> = {
      title,
      slug: blog?.slug, // Slug usually doesn't change on edit, or needs specific handling
      heroImageUrl,
      altText,
      category,
      tags: tagsInput
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag !== ""), // Convert string to array
      author: {
        name: authorName,
        avatarUrl: authorAvatarUrl || undefined, // Convert empty string to undefined if optional
      },
      excerpt,
      content: joinParagraphsToContent(contentParagraphs), // Join paragraphs back to HTML
      readingTimeMinutes,
      isFeatured,
      // views: blog?.views, // Keep original views
      // createdAt: blog?.createdAt, // Keep original createdAt
      // _id: blog?._id, // Keep original _id
      // __v: blog?.__v, // Keep original __v
    };

    console.log("Submitted Updated Blog Data:", updatedBlog);

    // In a real application, you'd send this data to your backend API
    // Example:
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/blog/${blog?.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedBlog),
        },
      );
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update blog");
      }
      alert("Blog updated successfully!");
      router.push("/admin/insights"); // Redirect to admin blog list
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred during update.");
      }
      alert(`Error updating blog: ${error}`);
    } finally {
      setLoading(false);
    }

    setLoading(false); // End loading for simulation
  };

  if (loading) {
    return (
      <div className="container mx-auto p-4 flex justify-center items-center h-screen">
        <span className="loading loading-spinner loading-lg text-primary"></span>
        <p className="ml-4 text-lg">Loading blog for editing...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6 text-red-600">Error</h1>
        <p className="text-red-500">{error}</p>
        <button onClick={() => router.back()} className="btn btn-ghost mt-4">
          Go Back
        </button>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6 text-orange-600">
          Blog Not Found
        </h1>
        <p className="text-gray-700">
          The blog post with id `{id}` could not be found.
        </p>
        <button
          onClick={() => router.push("/admin/blogs")}
          className="btn btn-primary mt-4"
        >
          Back to Blog List
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 bg-gray-50 rounded-lg shadow-md my-8">
      <h1 className="text-3xl font-bold mb-6 text-zinc-700">
        Edit Blog: <span className="text-primary">{blog.title}</span>
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 p-6 bg-white rounded-lg shadow-sm"
      >
        {/* Title */}
        <div className="form-control">
          <label htmlFor="title" className="label">
            <span className="label-text font-medium text-zinc-700">
              Blog Title:
            </span>
          </label>
          <input
            type="text"
            id="title"
            className="input input-bordered bg-white w-full border border-gray-300 focus:input-primary"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter blog title"
            required
          />
        </div>

        {/* Slug (Display Only - typically not editable directly) */}
        <div className="form-control">
          <label htmlFor="slug" className="label">
            <span className="label-text font-medium text-zinc-700">
              Slug (read-only):
            </span>
          </label>
          <input
            type="text"
            id="slug"
            className="input input-bordered bg-gray-400 w-full"
            value={blog.slug}
            readOnly
            disabled
          />
          <label className="label">
            <span className="label-text-alt text-base-content/70">
              Slugs are usually generated and not edited manually to prevent
              broken links.
            </span>
          </label>
        </div>

        {/* Hero Image URL */}
        <div className="form-control">
          <label htmlFor="heroImageUrl" className="label">
            <span className="label-text font-medium text-zinc-700">
              Hero Image URL:
            </span>
          </label>
          <input
            type="url"
            id="heroImageUrl"
            className="input input-bordered bg-white w-full focus:input-primary"
            value={heroImageUrl}
            onChange={(e) => setHeroImageUrl(e.target.value)}
            placeholder="e.g., https://example.com/image.jpg"
            required
          />
        </div>

        {/* Alt Text */}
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
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            placeholder="Descriptive text for the image"
            required
          />
        </div>

        {/* Category*/}
        <div className="form-control">
          <label htmlFor="category" className="label">
            <span className="label-text font-medium text-zinc-700">
              Category:
            </span>
          </label>
          <select
            id="category"
            className="select select-bordered bg-white w-full focus:select-primary"
            value={category}
            onChange={(e) => setCategory(e.target.value as BlogCategory)}
            required
          >
            <option value="" disabled>
              Select a category
            </option>{" "}
            {/* Optional: Placeholder option */}
            <option value="student">Student</option>
            <option value="college">College</option>
            <option value="startup">Startup</option>
            <option value="general">General</option>
          </select>
        </div>

        {/* Tags */}
        <div className="form-control">
          <label htmlFor="tagsInput" className="label">
            <span className="label-text font-medium text-zinc-700">
              Tags (comma-separated):
            </span>
          </label>
          <input
            type="text"
            id="tagsInput"
            className="input input-bordered bg-white w-full focus:input-primary"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            placeholder="e.g., react, javascript, ui, ux"
          />
          <label className="label">
            <span className="label-text-alt text-base-content/70">
              Separate tags with commas.
            </span>
          </label>
        </div>

        {/* Author Name */}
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
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="Author's full name"
            required
          />
        </div>

        {/* Author Avatar URL */}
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
            value={authorAvatarUrl}
            onChange={(e) => setAuthorAvatarUrl(e.target.value)}
            placeholder="e.g., https://example.com/avatar.jpg"
          />
        </div>

        {/* Excerpt */}
        <div className="form-control">
          <label htmlFor="excerpt" className="label">
            <span className="label-text font-medium text-zinc-700">
              Excerpt:
            </span>
          </label>
          <textarea
            id="excerpt"
            className="textarea textarea-bordered bg-white w-full focus:textarea-primary h-24"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="A short summary of the blog post"
            required
          ></textarea>
        </div>

        {/* Content Paragraphs - Dynamic Textareas */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-medium text-zinc-700">
              Content Paragraphs:
            </span>
          </label>
          {contentParagraphs.map((paragraph, index) => (
            <div key={index} className="flex items-center gap-2 mb-3">
              <textarea
                className="textarea textarea-bordered bg-white w-full focus:textarea-primary h-32 flex-grow"
                placeholder={`Paragraph ${index + 1}`}
                value={paragraph}
                onChange={(e) => handleParagraphChange(index, e.target.value)}
                required
              ></textarea>
              {contentParagraphs.length > 1 && (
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

        {/* Reading Time */}
        <div className="form-control">
          <label htmlFor="readingTimeMinutes" className="label">
            <span className="label-text font-medium text-zinc-700">
              Reading Time (minutes):
            </span>
          </label>
          <input
            type="number"
            id="readingTimeMinutes"
            className="input input-bordered bg-white w-full focus:input-primary"
            value={readingTimeMinutes}
            onChange={(e) =>
              setReadingTimeMinutes(
                Math.max(1, parseInt(e.target.value, 10) || 1),
              )
            } // Ensure min 1
            min="1"
            required
          />
        </div>

        {/* Is Featured */}
        <div className="form-control">
          <label className="label cursor-pointer justify-start gap-4">
            <span className="label-text font-medium text-zinc-700">
              Is Featured?
            </span>
            <input
              type="checkbox"
              className="checkbox checkbox-primary"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
            />
          </label>
        </div>

        {/* Views (Display only) */}
        <div className="form-control">
          <label htmlFor="views" className="label">
            <span className="label-text font-medium text-zinc-700">Views:</span>
          </label>
          <input
            type="number"
            id="views"
            className="input input-bordered bg-gray-200 w-full"
            value={blog.views}
            readOnly
            disabled
          />
          <label className="label">
            <span className="label-text-alt text-base-content/70">
              Views are automatically tracked and not manually editable.
            </span>
          </label>
        </div>

        {/* Timestamps (Display only) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium text-zinc-700">
                Created At:
              </span>
            </label>
            <input
              type="text"
              className="input input-bordered bg-gray-200 w-full"
              value={
                blog.createdAt
                  ? new Date(blog.createdAt).toLocaleString()
                  : "N/A"
              }
              readOnly
              disabled
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium text-zinc-700">
                Last Updated At:
              </span>
            </label>
            <input
              type="text"
              className="input input-bordered bg-gray-200 w-full"
              value={
                blog.updatedAt
                  ? new Date(blog.updatedAt).toLocaleString()
                  : "N/A"
              }
              readOnly
              disabled
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end pt-4 border-t border-gray-300">
          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={loading} // Disable during submission
          >
            {loading ? (
              <>
                <span className="loading loading-spinner loading-sm"></span>
                Saving...
              </>
            ) : (
              "Save Changes"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
