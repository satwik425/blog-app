import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import  getCurrentUserName  from "../assets/getCurrentUserName";
import "tailwindcss";


const CommentPage = () => {
  const { blogId } = useParams(); // blogId from route
  const navigate = useNavigate();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
 
  const [currentUserName, setCurrentUserName] = useState("");


  useEffect(() => {
  const name = getCurrentUserName();
  setCurrentUserName(name);
}, []);

  // Fetch comments for this blog
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await axios.get(`https://blog-app-on4m.onrender.com/api/userComments/commentsByPost/${blogId}`, { withCredentials: true });
        setComments(res.data.comments);
      } catch (err) {
        console.error("Error fetching comments:", err);
      }
    };
    fetchComments();
  }, [blogId]);

  // Add a comment
  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    try {
      const res = await axios.post(
        "https://blog-app-on4m.onrender.com/api/userComments/write_comment",
        { blogId, content: newComment },
        { withCredentials: true }
      );
      setComments([...comments, res.data.newComment]);
      setNewComment("");
    } catch (err) {
      console.error("Error adding comment:", err);
    }
  };

  // Delete a comment
  const handleDeleteComment = async (id) => {
    try {
      await axios.delete(`https://blog-app-on4m.onrender.com/api/userComments/delete_comment/${id}`,{ withCredentials: true });
      setComments(comments.filter((c) => c._id !== id));
    } catch (err) {
      console.error("Error deleting comment:", err);
    }
  };

 return (
  <div className="min-h-screen bg-gray-100 flex justify-center">
    <div className="w-full max-w-2xl bg-white p-6 mt-6 rounded-xl shadow">

      <h2 className="text-2xl font-bold mb-4">
        Comments for Blog
      </h2>

      {/* Add comment */}
      <div className="mb-6">
        <textarea
          className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          rows="3"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Write your comment..."
        />

        <button
          onClick={handleAddComment}
          className="mt-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          Add Comment
        </button>
      </div>

      {/* Comments list */}
      <div className="space-y-4">
        {comments.map((c) => (
          <div
            key={c._id}
            className="p-4 border rounded-lg bg-gray-50 flex justify-between items-start"
          >
            <div>
              <p className="font-semibold">{c.author}</p>
              <p className="text-gray-700">{c.content}</p>
            </div>

            {c.author === currentUserName && (
              <button
                onClick={() => handleDeleteComment(c._id)}
                className="text-red-500 hover:text-red-700"
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Back button */}
      <button
        onClick={() => navigate("/")}
        className="mt-6 text-blue-500 hover:underline"
      >
        ← Back to Blogs
      </button>

    </div>
  </div>
);
};

export default CommentPage;
