import { useEffect, useState } from "react";
import { getPosts } from "../api/postService";
import { createRequest } from "../api/requestService";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    getPosts()
      .then((res) => setPosts(res.data))
      .catch(console.error);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    data.budget = Number(data.budget);

    try {
      await createRequest(data);
      setMsg("Request submitted successfully!");
      setTimeout(() => setMsg(""), 5000);
      e.target.reset();
    } catch (err) {
      console.error(err);
      alert("Failed to submit!");
    }
  };

  return (
    <div className="container py-5">
      <h2 className="text-danger fw-bold mb-4 text-center">Recent Builds</h2>
      <div className="row mb-5 justify-content-center">
        {posts.map((post) => (
          <div className="col-md-4 mb-4" key={post._id}>
            <div className="card shadow-sm border-0 h-100">
              {post.url && (
                <img
                  src={`${import.meta.env.VITE_API_URL}/uploads/posts/${post.url}`}
                  className="card-img-top"
                  alt={post.title}
                  style={{ height: "200px", objectFit: "cover" }}
                />
              )}
              <div className="card-body">
                <h5 className="fw-bold">{post.title}</h5>
                <p className="text-muted">{post.short_content}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        className="card shadow p-4 border-0 mx-auto"
        style={{ maxWidth: "700px" }}
      >
        <h3 className="fw-bold mb-4 text-center">Submit a Custom PC Request</h3>

        {msg && (
          <div className="text-success text-center fw-bold mb-3">{msg}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label fw-bold">
                Name <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                name="name"
                className="form-control"
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label fw-bold">
                Email <span className="text-danger">*</span>
              </label>
              <input
                type="email"
                name="email"
                className="form-control"
                required
              />
            </div>
          </div>
          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label fw-bold">
                Phone <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                name="phone"
                className="form-control"
                required
              />
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label fw-bold">
                Budget ($) <span className="text-danger">*</span>
              </label>
              <input
                type="number"
                name="budget"
                className="form-control"
                required
              />
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label fw-bold">
                Usage <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                name="usage"
                placeholder="Gaming, Work..."
                className="form-control"
                required
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="form-label fw-bold">
              Specifications & Details
            </label>
            <textarea
              name="specs"
              className="form-control"
              rows="4"
              placeholder="Enter PC specifications and details here..."
            ></textarea>
          </div>
          <button type="submit" className="btn btn-danger w-100 fw-bold py-2">
            Send Request
          </button>
        </form>
      </div>
    </div>
  );
}
