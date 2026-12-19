import { APP_NAME } from "../lib/appName";

export function AppFooter() {
  return (
    <footer className="app-footer">
      <div className="container">
        <p className="app-footer-name">{APP_NAME}</p>
        <p className="app-footer-text">
          © 2026 {APP_NAME}. Medical Disclaimer: This platform provides educational content only and
          is not a substitute for professional medical advice, diagnosis, or treatment.
        </p>
      </div>
    </footer>
  );
}
