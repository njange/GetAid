import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { APP_NAME } from "../lib/appName";
import { initials } from "../lib/initials";
import { Icon } from "./Icon";
import { NAV_ITEMS, isNavItemActive } from "./navItems";
import "./AppHeader.css";

export function AppHeader() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <header className="app-header">
      <div className="app-header-inner container">
        <Link to="/" className="app-header-brand">
          {APP_NAME}
        </Link>

        <nav className="app-header-nav" aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end
              className={({ isActive }) =>
                `app-header-nav-link${isNavItemActive(item, isActive, pathname) ? " active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="app-header-actions">
          <button
            type="button"
            className="app-header-search"
            aria-label="Search first aid topics"
            onClick={() => navigate("/", { state: { focusSearch: true } })}
          >
            <Icon name="search" />
          </button>
          <Link to="/profile" className="app-header-avatar" aria-label="Profile">
            {initials(user?.name)}
          </Link>
        </div>
      </div>
    </header>
  );
}
