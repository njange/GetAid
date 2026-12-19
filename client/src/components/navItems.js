import { matchPath } from "react-router-dom";

export const NAV_ITEMS = [
  { label: "Hub", to: "/hub", icon: "emergency" },
  { label: "Learning", to: "/", icon: "school", alsoActiveOn: "/courses/*" },
  { label: "Progress", to: "/progress", icon: "analytics" },
  { label: "Profile", to: "/profile", icon: "person" },
];

export function isNavItemActive(item, isActive, pathname) {
  return isActive || Boolean(item.alsoActiveOn && matchPath(item.alsoActiveOn, pathname));
}
