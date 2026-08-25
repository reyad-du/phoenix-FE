import { useEffect, useState } from "react";
import {
  getRequests,
  deleteRequest,
  updateRequestStatus,
} from "../../api/requestService";

export default function Dashboard() {
  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    getRequests()
      .then((res) => setRequests(res.data))
      .catch(console.error);
  }, []);

  const handleStatus = async (id, status) => {
    try {
      await updateRequestStatus(id, status);
      setRequests(requests.map((r) => (r._id === id ? { ...r, status } : r)));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this request?"))
      return;
    try {
      await deleteRequest(id);
      setRequests(requests.filter((r) => r._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2 className="fw-bold mb-4">Requests</h2>

      <div className="mb-4 d-flex gap-2">
        <button
          className="btn btn-dark btn-sm"
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className="btn btn-warning btn-sm"
          onClick={() => setFilter("pending")}
        >
          Pending
        </button>
        <button
          className="btn btn-success btn-sm"
          onClick={() => setFilter("accepted")}
        >
          Accepted
        </button>
        <button
          className="btn btn-danger btn-sm"
          onClick={() => setFilter("rejected")}
        >
          Rejected
        </button>
      </div>

      {requests
        .filter(
          (req) => filter === "all" || (req.status || "pending") === filter,
        )
        .map((req) => (
          <div
            key={req._id}
            className="card shadow-sm border-0 p-3 mb-3 d-flex flex-row justify-content-between align-items-center"
          >
            <div>
              <h5 className="fw-bold m-0">
                {req.name}
                <span className="badge bg-secondary ms-2">${req.budget}</span>
              </h5>
              <small className="text-muted d-block">
                {req.email} | {req.phone}
              </small>
              <small className="d-block mt-1">
                {req.usage} | {req.specs}
              </small>
              <span
                className={`badge mt-2 ${req.status === "accepted" ? "bg-success" : req.status === "rejected" ? "bg-danger" : "bg-dark"}`}
              >
                {req.status || "pending"}
              </span>
            </div>
            <div className="d-flex gap-2">
              <button
                className="btn btn-success btn-sm"
                onClick={() => handleStatus(req._id, "accepted")}
              >
                Accept
              </button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleStatus(req._id, "rejected")}
              >
                Reject
              </button>
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => handleDelete(req._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
    </div>
  );
}
