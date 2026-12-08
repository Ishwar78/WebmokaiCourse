import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  BookOpen,
  LogOut,
  Sparkles,
  X,
  ExternalLink,
} from "lucide-react";
import "./AdminSidebar.css";

const sidebarLinks = [
  {
    label: "Overview",
    to: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Contact",
    to: "/admin/contacts",
    icon: Users,
  },
  {
    label: "Inquiry",
    to: "/admin/inquiries",
    icon: MessageSquare,
  },
  {
    label: "Blog",
    to: "/admin/blogs",
    icon: BookOpen,
  },
];

export default function AdminSidebar({
  admin,
  sidebarOpen,
  onClose,
  onLogout,
}) {
  return (
    <>
      {sidebarOpen && (
        <div
          className="admin-sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="admin-sidebar-top">
          <div className="admin-sidebar-brand">
            <span className="admin-sidebar-logo">
              <Sparkles size={19} />
            </span>
            <div>
              <strong>Seedance Admin</strong>
              <small>Control Panel</small>
            </div>
          </div>

          <button
            type="button"
            className="admin-sidebar-close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="admin-sidebar-nav" aria-label="Admin navigation">
          <span className="admin-sidebar-section-label">DASHBOARD MENU</span>

          {sidebarLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `admin-sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="admin-sidebar-footer">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="admin-sidebar-site-link"
          >
            <ExternalLink size={15} />
            <span>View Live Site</span>
          </a>

          {admin && (
            <div className="admin-sidebar-user">
              <div className="admin-sidebar-avatar">
                {(admin.name || "A").charAt(0).toUpperCase()}
              </div>
              <div className="admin-sidebar-user-meta">
                <strong>{admin.name || "Admin"}</strong>
                <small>{admin.email}</small>
              </div>
            </div>
          )}

          <button
            type="button"
            className="admin-sidebar-logout"
            onClick={onLogout}
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

