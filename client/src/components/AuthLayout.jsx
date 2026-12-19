import { APP_NAME } from "../lib/appName";
import { Icon } from "./Icon";
import "./AuthLayout.css";

export function AuthLayout({ title, subtitle, children }) {
  return (
    <main className="auth-page">
      <Icon name="medical_services" filled className="auth-bg-icon" />

      <div className="auth-content">
        <div className="auth-badge">
          <Icon name="health_and_safety" filled />
        </div>
        <p className="auth-app-name">{APP_NAME}</p>
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="auth-subtitle">{subtitle}</p>}

        <div className="auth-card">{children}</div>
      </div>
    </main>
  );
}
