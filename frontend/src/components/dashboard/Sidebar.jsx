import {
  LayoutDashboard,
  ClipboardList,
  CalendarDays,
  AlertTriangle,
  FileText,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menu = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    path: "/",
  },
  {
    icon: ClipboardList,
    label: "Sprint",
    path: "/sprint",
  },
  {
    icon: CalendarDays,
    label: "Meetings",
    path: "/meeting",
  },
  {
    icon: AlertTriangle,
    label: "RAID Log",
    path: "/raid",
  },
  {
    icon: FileText,
    label: "Reports",
    path: "/reports",
  },
  {
    icon: Settings,
    label: "Settings",
    path: "/settings",
  },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-md min-h-screen">
      <div className="p-6 border-b">
        <h2 className="text-xl font-bold text-blue-600">
          AI PM Agent
        </h2>
      </div>

      <nav className="p-4 space-y-2">
        {menu.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                isActive
                  ? "bg-blue-100 text-blue-600 font-semibold"
                  : "hover:bg-slate-100"
              }`
            }
          >
            <item.icon size={18} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}