import { useEffect, useState } from "react";
import {
  getRequests,
  deleteRequest,
  updateRequestStatus,
} from "../../api/requestService";

export default function Dashboard() {
  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState("all");
  const [deleteId, setDeleteId] = useState(null);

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

  const confirmDelete = async () => {
    try {
      await deleteRequest(deleteId);
      setRequests(requests.filter((r) => r._id !== deleteId));
      setDeleteId(null);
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

      <div
        style={{ maxHeight: "65vh", overflowY: "auto", paddingRight: "10px" }}
      >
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
                  className={`badge mt-2 ${req.status === "accepted" ? "bg-success" : req.status === "rejected" ? "bg-danger" : "bg-warning text-dark"}`}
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
                  onClick={() => setDeleteId(req._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
      </div>

      {deleteId && (
        <div
          className="modal show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow">
              <div className="modal-body text-center p-4">
                <h5 className="fw-bold mb-4">
                  Are you sure you want to delete this request?
                </h5>
                <div className="d-flex justify-content-center gap-2">
                  <button
                    className="btn btn-secondary px-4"
                    onClick={() => setDeleteId(null)}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-danger px-4"
                    onClick={confirmDelete}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
