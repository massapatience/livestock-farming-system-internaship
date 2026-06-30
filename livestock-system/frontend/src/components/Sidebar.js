import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Dashboard", icon: "📊", exact: true },
  { section: "Livestock" },
  { to: "/animals", label: "Animal Registry", icon: "🐄" },
  { section: "Records" },
  { to: "/health", label: "Health & Vaccines", icon: "💉" },
  { to: "/feeding", label: "Feeding Log", icon: "🌾" },
  { to: "/production", label: "Production", icon: "🥛" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h1>FarmTrack</h1>
        <span>Livestock Manager</span>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item, i) =>
          item.section ? (
            <div key={i} className="nav-section-label">{item.section}</div>
          ) : (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.exact}
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          )
        )}
      </nav>
      <div style={{ padding: "16px 20px", borderTop: "1px solid var(--border)" }}>
        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>FarmTrack v1.0</div>
      </div>
    </aside>
  );
}
