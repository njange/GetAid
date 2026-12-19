import { Outlet, useMatch } from "react-router-dom";
import { AppHeader } from "./AppHeader";
import { AppFooter } from "./AppFooter";
import { BottomNav } from "./BottomNav";
import "./AppLayout.css";

export function AppLayout() {
  // The course detail page has its own sticky call to action in place of the bottom nav.
  const showBottomNav = !useMatch("/courses/:courseSlug");

  return (
    <div className={`app-shell${showBottomNav ? " has-bottom-nav" : ""}`}>
      <AppHeader />
      <main className="app-main container">
        <Outlet />
      </main>
      <AppFooter />
      {showBottomNav && <BottomNav />}
    </div>
  );
}
