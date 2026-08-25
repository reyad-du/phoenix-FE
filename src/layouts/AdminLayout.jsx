import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function AdminLayout() {
  return (
    <div className="d-flex bg-light min-vh-100 align-items-start">
      <div style={{ flexShrink: 0 }}>
        <Sidebar />
      </div>
      <main className="flex-grow-1 p-4">
        <Outlet />
      </main>
    </div>
  );
}
