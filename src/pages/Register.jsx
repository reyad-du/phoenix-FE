import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/auth";

export default function Register() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = Object.fromEntries(new FormData(e.target));
      await registerUser(data);
      navigate("/login");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "70vh" }}
    >
      <div
        className="card shadow p-4 border-0"
        style={{ maxWidth: "400px", width: "100%" }}
      >
        <h3 className="text-center text-danger fw-bold mb-4">Register</h3>
        <form onSubmit={handleSubmit}>
          <input
            name="name"
            type="text"
            className="form-control mb-3"
            placeholder="Name"
            required
          />
          <input
            name="email"
            type="email"
            className="form-control mb-3"
            placeholder="Email"
            required
          />
          <input
            name="password"
            type="password"
            className="form-control mb-4"
            placeholder="Password"
            required
          />
          <button type="submit" className="btn btn-danger w-100 fw-bold">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
