import { Link, useNavigate } from "react-router-dom";
import "tailwindcss";

function Navbar({ isLoggedIn, setIsLoggedIn }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
  <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
    
    {/* Logo / Title - LEFT */}
    <h1 className="text-xl font-semibold text-gray-800 tracking-tight">
      My Blog App
    </h1>

    {/* All links - RIGHT */}
    <div className="flex items-center gap-6 text-sm font-medium text-gray-600">
      <Link to="/" className="hover:text-black transition">
        Feed
      </Link>
      <Link to="/create" className="hover:text-black transition">
        Create Post
      </Link>

      {isLoggedIn ? (
        <button
          onClick={handleLogout}
          className="bg-black text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-800 transition"
        >
          Logout
        </button>
      ) : (
        <>
          <Link to="/login" className="hover:text-black transition">
            Login
          </Link>
          <Link to="/register" className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition">
            Register
          </Link>
        </>
      )}
    </div>

  </div>
</nav>
  );
}

export default Navbar;

