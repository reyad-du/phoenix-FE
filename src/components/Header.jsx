import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 shadow-sm">
      <Link className="navbar-brand fw-bold text-danger" to="/">
        PHOENIX PC
      </Link>

      <div className="navbar-nav mx-auto">
        <Link className="nav-link text-white" to="/">
          Home
        </Link>
        <Link className="nav-link text-white" to="/about">
          About
        </Link>
        <Link className="nav-link text-white" to="/contact">
          Contact
        </Link>
      </div>

      <div className="d-flex gap-2">
        {user && (
          <button className="btn btn-outline-danger btn-sm" onClick={logout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
