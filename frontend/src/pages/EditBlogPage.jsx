import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "tailwindcss";

function EditBlogPage() {
  const { blogId } = useParams();
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await axios.get(
          "https://blog-app-on4m.onrender.com/api/user/getAllBlogs",
          { withCredentials: true }
        );
        const blog = res.data.blogs.find((b) => b._id === blogId);
        if (blog) setContent(blog.content);
      } catch (err) {
        console.error("Error fetching blog:", err);
      }
    };
    fetchBlog();
  }, [blogId]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.patch(
        `https://blog-app-on4m.onrender.com/api/user/update/${blogId}`,
        {
          blog: content,
          date: new Date().toISOString(),
        },
        { withCredentials: true }
      );

      navigate("/");
    } catch (err) {
      console.error("Error updating blog:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Edit Post
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          Make changes to your blog and update it.
        </p>

        {/* Form Card */}
        <form
          onSubmit={handleUpdate}
          className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 flex flex-col gap-4"
        >
          {/* Textarea */}
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Edit your blog..."
            className="w-full h-40 resize-none outline-none text-gray-700 placeholder-gray-400 text-sm"
          />

          {/* Divider */}
          <div className="border-t border-gray-100" />

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="px-4 py-2 text-sm rounded-lg border border-gray-300 hover:bg-gray-100 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!content.trim()}
              className="px-5 py-2 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditBlogPage;
