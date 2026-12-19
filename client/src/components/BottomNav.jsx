import { NavLink, useLocation } from "react-router-dom";
import { Icon } from "./Icon";
import { NAV_ITEMS, isNavItemActive } from "./navItems";
import "./BottomNav.css";

export function BottomNav() {
  const { pathname } = useLocation();

  return (
    <nav className="bottom-nav" aria-label="Main">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end
          className={({ isActive }) =>
            `bottom-nav-link${isNavItemActive(item, isActive, pathname) ? " active" : ""}`
          }
        >
          <Icon name={item.icon} />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
