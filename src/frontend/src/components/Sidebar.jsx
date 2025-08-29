import { NavLink } from "react-router-dom";

const items = [
  { to: "/", label: "Home", icon: "📊" },
  { to: "/starter", label: "Starter Guide", icon: "🚀" },
  { to: "/reports", label: "Reports", icon: "📑" },
  { to: "/compliance", label: "Compliance", icon: "🛡️" },
  { to: "/trust", label: "Customer Trust", icon: "🤝" },
  { to: "/suppliers", label: "Suppliers", icon: "🏭" },
  { to: "/assets", label: "Assets", icon: "💾" },
  { to: "/integrations", label: "Integrations", icon: "🔌" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 shrink-0 h-screen sticky top-0 bg-ds-surface border-r border-white/5 p-5 flex flex-col gap-2">
      <div className="text-xl font-bold text-ds-primary mb-3">DefendSphere</div>
      {items.map((i) => (
        <NavLink
          key={i.to}
          to={i.to}
          end={i.to === "/"}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg transition ${
              isActive ? "bg-ds-primary/20 text-white" : "text-ds-muted hover:bg-white/5"
            }`
          }
        >
          <span>{i.icon}</span>
          <span>{i.label}</span>
        </NavLink>
      ))}
    </aside>
  );
}
