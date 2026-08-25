import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await login({ email, password });

      if (user?.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      alert("Login failed!");
    }
  };

  return (
    <div className="container py-5">
      <div
        className="card shadow p-4 border-0 mx-auto"
        style={{ maxWidth: "400px" }}
      >
        <h3 className="text-danger fw-bold mb-4 text-center">Login</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-danger w-100 fw-bold mb-3">
            Login
          </button>
          <div className="text-center mt-2">
            <Link
              to="/register"
              className="text-danger fw-bold text-decoration-none"
            >
              Register
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
