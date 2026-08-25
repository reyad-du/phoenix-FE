import { useNavigate } from "react-router-dom";
import { createPost } from "../../api/postService";

export default function CreatePost() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData(e.target);
      await createPost(data);
      navigate("/admin/posts");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="card shadow p-4 border-0" style={{ maxWidth: "600px" }}>
      <h3 className="fw-bold mb-4">Create Post</h3>
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          className="form-control mb-3"
          placeholder="Title"
          required
        />
        <input
          name="short_content"
          className="form-control mb-3"
          placeholder="Short Content"
          required
        />
        <textarea
          name="content"
          className="form-control mb-3"
          placeholder="Content"
          rows="4"
          required
        ></textarea>
        <input
          name="image"
          type="file"
          className="form-control mb-4"
          accept="image/*"
        />
        <div className="d-flex justify-content-between">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
          <button type="submit" className="btn btn-danger">
            Create
          </button>
        </div>
      </form>
    </div>
  );
}
