import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { getCurrentAdmin, adminLogout } from "../lib/api";
import AdminSidebar from "../components/AdminSidebar";
import AdminOverview from "./admin/AdminOverview";
import AdminContacts from "./admin/AdminContacts";
import AdminInquiries from "./admin/AdminInquiries";
import AdminBlogs from "./admin/AdminBlogs";
import "./AdminDashboard.css";

const sectionTitles = {
  overview: "Overview",
  contacts: "Contact",
  inquiries: "Inquiry",
  blogs: "Blog",
};

export default function AdminDashboard({ section = "overview" }) {
  const [admin, setAdmin] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const verifyAdmin = async () => {
      const token =
        localStorage.getItem("adminToken") ||
        sessionStorage.getItem("adminToken");

      if (!token) {
        window.location.replace("/admin/login");
        return;
      }

      try {
        const response = await getCurrentAdmin();
        if (mounted) {
          setAdmin(response.admin);
        }
      } catch {
        if (mounted) {
          adminLogout();
          window.location.replace("/admin/login");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    verifyAdmin();

    return () => {
      mounted = false;
    };
  }, []);

  const handleLogout = () => {
    if (!window.confirm("Are you sure you want to logout?")) return;
    adminLogout();
    window.location.replace("/admin/login");
  };

  if (loading) {
    return (
      <div className="admin-dashboard-loading">
        <div className="admin-loading-spinner" />
        <p>Verifying admin session...</p>
      </div>
    );
  }

  if (!admin) {
    return null;
  }

  const renderSection = () => {
    switch (section) {
      case "contacts":
        return <AdminContacts />;
      case "inquiries":
        return <AdminInquiries />;
      case "blogs":
        return <AdminBlogs />;
      case "overview":
      default:
        return <AdminOverview admin={admin} />;
    }
  };

  return (
    <div className="admin-dashboard-shell">
      <AdminSidebar
        admin={admin}
        sidebarOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      <div className="admin-dashboard-main">
        <header className="admin-dashboard-topbar">
          <button
            type="button"
            className="admin-mobile-menu-btn"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>

          <strong className="admin-topbar-title">
            {sectionTitles[section] || "Overview"}
          </strong>
        </header>

        <div className="admin-dashboard-content">{renderSection()}</div>
      </div>
    </div>
  );
}
