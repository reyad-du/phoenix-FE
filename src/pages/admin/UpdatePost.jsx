import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPost, updatePost } from "../../api/postService";

export default function UpdatePost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => {
    getPost(id)
      .then((res) => setPost(res.data))
      .catch(console.error);
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData(e.target);
      await updatePost(id, data);
      navigate("/admin/posts");
    } catch (err) {
      console.error(err);
    }
  };

  if (!post) return null;

  return (
    <div className="card shadow p-4 border-0" style={{ maxWidth: "600px" }}>
      <h3 className="fw-bold mb-4">Update Post</h3>
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          defaultValue={post.title}
          className="form-control mb-3"
          required
        />
        <input
          name="short_content"
          defaultValue={post.short_content}
          className="form-control mb-3"
          required
        />
        <textarea
          name="content"
          defaultValue={post.content}
          className="form-control mb-3"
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
            Update
          </button>
        </div>
      </form>
    </div>
  );
}
