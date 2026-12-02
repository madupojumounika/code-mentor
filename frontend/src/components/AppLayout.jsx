import { Outlet, useLocation } from "react-router-dom";
import PublicNavbar from "./PublicNavbar";
import DashboardNavbar from "./DashboardNavbar";
import Footer from "./Footer";
import { useAuth } from "../context/AuthContext";

const AppLayout = () => {
  const location = useLocation();
  const { user } = useAuth();

  const isAuthOrHome =
    location.pathname === "/" ||
    location.pathname === "/login" ||
    location.pathname === "/register";

  const isWorkspaceIDE =
    location.pathname.startsWith("/simulator") ||
    location.pathname.startsWith("/interview");

  const showDashboardNav = Boolean(user) && !isAuthOrHome;

  return (
    <div className="min-h-screen flex flex-col bg-cream-100 dark:bg-obsidian-950 text-stone-900 dark:text-cream-50 transition-colors duration-200">
      {showDashboardNav ? <DashboardNavbar /> : <PublicNavbar />}

      <main className="flex-1">
        <Outlet />
      </main>

      {!isWorkspaceIDE && <Footer />}
    </div>
  );
};

export default AppLayout;
