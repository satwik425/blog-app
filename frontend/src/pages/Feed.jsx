import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import getCurrentUserName from "../assets/getCurrentUserName";
import "tailwindcss";

const Feed = () => {
  const [blogs, setBlogs] = useState([
    {
      _id: "1",
      content: "This is my first blog post!",
      author: "satwik",
      last_edited: new Date().toISOString(),
    },
    {
      _id: "2",
      content: "Learning React is fun.",
      author: "alex",
      last_edited: new Date().toISOString(),
    },
    {
      _id: "3",
      content: "Backend APIs connected soon.",
      author: "satwik",
      last_edited: new Date().toISOString(),
    },
  ]);

  const [currentUserName, setCurrentUserName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setCurrentUserName(getCurrentUserName());
  }, []);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get(
          "https://blog-app-on4m.onrender.com/api/user/getAllBlogs",
          { withCredentials: true }
        );
        setBlogs(res.data.blogs);
      } catch (err) {
        console.error("Error fetching blogs:", err);
      }
    };
    fetchBlogs();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://blog-app-on4m.onrender.com/api/user/delete/${id}`, {
        withCredentials: true,
      });
      setBlogs(blogs.filter((b) => b._id !== id));
    } catch (err) {
      console.error("Error deleting blog:", err);
    }
  };

  const handleEdit = (id) => {
    navigate(`/blogs/${id}/edit`);
  };

  const handleViewComments = (id) => {
    navigate(`/blogs/${id}/comments`);
  };

  const handleCreatePost = () => {
    navigate("/create");
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-800">All Blogs</h1>

        <button
          onClick={handleCreatePost}
          className="bg-black text-white px-5 py-2 rounded-lg shadow hover:bg-gray-800 transition"
        >
          + Create Post
        </button>
      </div>

      {/* Blog Grid */}
      <div className="max-w-6xl mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <div
            key={blog._id}
            className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 flex flex-col justify-between hover:shadow-md transition"
          >
            {/* Content */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-3">
                {blog.content}
              </h3>

              <p className="text-sm text-gray-500 mb-1">
                <span className="font-medium text-gray-700">Author:</span>{" "}
                {blog.author}
              </p>

              <p className="text-sm text-gray-500">
                <span className="font-medium text-gray-700">
                  Last Edited:
                </span>{" "}
                {new Date(blog.last_edited).toLocaleDateString()}
              </p>
            </div>

            {/* Actions */}
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={() => handleViewComments(blog._id)}
                className="text-sm px-3 py-1.5 rounded-md border border-gray-300 hover:bg-gray-100 transition"
              >
                Comments
              </button>

              {blog.author === currentUserName && (
                <>
                  <button
                    onClick={() => handleEdit(blog._id)}
                    className="text-sm px-3 py-1.5 rounded-md bg-blue-500 text-white hover:bg-blue-600 transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(blog._id)}
                    className="text-sm px-3 py-1.5 rounded-md bg-red-500 text-white hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feed;

