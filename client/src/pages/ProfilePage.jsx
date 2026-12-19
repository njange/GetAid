import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Icon } from "../components/Icon";
import { initials } from "../lib/initials";
import "./ProfilePage.css";

export function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await logout();
      navigate("/login");
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Profile</h1>
        <p className="lead">Your account details.</p>
      </div>

      <section className="card profile-card">
        <span className="profile-avatar" aria-hidden="true">
          {initials(user?.name)}
        </span>
        <div className="profile-info">
          <p className="card-title">{user?.name ?? "—"}</p>
          <p className="profile-email">{user?.email ?? ""}</p>
        </div>
        <button
          type="button"
          className="btn btn-outline"
          onClick={handleLogout}
          disabled={loggingOut}
        >
          <Icon name="logout" />
          {loggingOut ? "Logging out…" : "Log out"}
        </button>
      </section>
    </div>
  );
}
