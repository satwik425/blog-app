import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Feed from "./pages/Feed";
import Register from "./pages/Register";
import Login from "./pages/Login";
import CommentPage from "./pages/CommentPage"; 
import CreatePost from "./pages/CreatePost";
import EditBlogPage from "./pages/EditBlogPage";
import Navbar from "./assets/Navbar";
import { useState } from "react";
import Cookies from "js-cookie";

function App() {
   const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return !!Cookies.get("token"); 
  });
  return (
    <>
    
    <Router>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      <Routes>
        <Route path="/" element={<Feed />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/blogs/:blogId/comments" element={<CommentPage />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/blogs/:blogId/edit" element={<EditBlogPage />} />

      </Routes>
    </Router>
    </>
  );
}

export default App;
