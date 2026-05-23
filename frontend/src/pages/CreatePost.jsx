import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "tailwindcss";

function CreatePost() {
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "https://blog-app-on4m.onrender.com/api/user/write",
        {
          blog: content,
          date: new Date().toISOString(),
        },
        { withCredentials: true }
      );

      navigate("/");
    } catch (err) {
      console.error("Error creating blog:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Create a New Post
        </h1>

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 flex flex-col gap-4"
        >
          {/* Textarea */}
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind..."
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
              className="px-5 py-2 text-sm rounded-lg bg-black text-white hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Publish
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreatePost;