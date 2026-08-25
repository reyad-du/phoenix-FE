import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPosts, deletePost } from "../../api/postService";

export default function AdminPosts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    getPosts()
      .then((res) => setPosts(res.data))
      .catch(console.error);
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      await deletePost(id);
      setPosts(posts.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">Posts</h2>
        <Link to="/admin/posts/new" className="btn btn-danger">
          Create
        </Link>
      </div>
      <div className="row">
        {posts.map((post) => (
          <div className="col-md-4 mb-4" key={post._id}>
            <div className="card shadow-sm border-0 h-100">
              {post.url && (
                <img
                  src={`${import.meta.env.VITE_API_URL}/uploads/posts/${post.url}`}
                  className="card-img-top"
                  alt={post.title}
                  style={{ height: "150px", objectFit: "cover" }}
                />
              )}
              <div className="card-body d-flex flex-column">
                <h5 className="fw-bold">{post.title}</h5>
                <p className="text-muted small">{post.short_content}</p>
                <div className="mt-auto d-flex gap-2">
                  <Link
                    to={`/admin/posts/${post._id}/edit`}
                    className="btn btn-outline-danger btn-sm flex-grow-1"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(post._id)}
                    className="btn btn-outline-danger btn-sm flex-grow-1"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
