import { Link, useNavigate } from "react-router-dom";
import {useAuth} from "../auth/useAuth";
import { toast } from "react-toastify";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully 👋");
    navigate("/login");
  };

  if (!user) return null; // safety check

  return (
    <nav className="bg-white shadow mb-6">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Left */}
        <Link to="/" className="text-xl font-bold text-indigo-600">
          Blogify
        </Link>

        {/* Right */}
        <div className="flex items-center gap-6">
          <span className="text-gray-700 text-sm">
            👋 {user.email}
          </span>

          <Link
            to="/create"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
          >
            + Create Blog
          </Link>

          <button
            onClick={handleLogout}
            className="text-red-500 font-medium hover:underline text-sm"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
