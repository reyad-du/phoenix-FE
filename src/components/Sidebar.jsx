import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <aside
      className="bg-dark text-white p-4 d-flex flex-column"
      style={{ width: "250px", height: "100vh", position: "sticky", top: "0" }}
    >
      <h4 className="text-danger fw-bold mb-4">{user?.name}</h4>
      <nav className="d-flex flex-column gap-3 flex-grow-1">
        <NavLink className="text-white text-decoration-none" to="/" end>
          Home
        </NavLink>
        <NavLink className="text-white text-decoration-none" to="/admin" end>
          Requests
        </NavLink>
        <NavLink
          className="text-white text-decoration-none"
          to="/admin/posts"
          end
        >
          Posts
        </NavLink>
        <NavLink
          className="text-white text-decoration-none"
          to="/admin/posts/new"
        >
          Create Post
        </NavLink>
      </nav>
      <button className="btn btn-outline-danger mt-auto" onClick={handleLogout}>
        Logout
      </button>
    </aside>
  );
}
