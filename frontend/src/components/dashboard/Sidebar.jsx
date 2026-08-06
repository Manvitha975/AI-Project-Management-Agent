import {
  LayoutDashboard,
  FolderKanban,
  CalendarDays,
  CheckSquare,
  TriangleAlert,
  FileText,
  Bot,
  Settings,
  BrainCircuit,
  LogOut,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

const menu = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },

  {
    name: "Projects",
    icon: FolderKanban,
    path: "/projects",
  },

  {
    name: "Meetings",
    icon: CalendarDays,
    path: "/meetings",
  },

  {
    name: "Meeting Intelligence",
    icon: BrainCircuit,
    path: "/meeting-intelligence",
  },

  {
    name: "Action Tracker",
    icon: CheckSquare,
    path: "/actions",
  },

  {
    name: "RAID",
    icon: TriangleAlert,
    path: "/raid",
  },

  {
    name: "Reports",
    icon: FileText,
    path: "/reports",
  },

  {
    name: "AI Copilot",
    icon: Bot,
    path: "/copilot",
  },

  {
    name: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

export default function Sidebar() {

  const navigate = useNavigate();

  function handleLogout() {

    localStorage.removeItem("token");

    navigate("/");

  }

  return (

    <aside className="w-72 bg-white border-r flex flex-col shadow-sm">

      <div className="h-20 flex items-center px-8 border-b">

        <h1 className="font-bold text-xl text-blue-600">

          AI PM Agent

        </h1>

      </div>

      <nav className="flex-1 p-5 space-y-2">

        {menu.map((item) => {

          const Icon = item.icon;

          return (

            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 transition font-medium ${
                  isActive
                    ? "bg-blue-600 text-white shadow"
                    : "hover:bg-slate-100 text-slate-700"
                }`
              }
            >

              <Icon size={18} />

              <span>{item.name}</span>

            </NavLink>

          );

        })}

      </nav>

      <div className="p-5 border-t">

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 hover:bg-red-50 text-red-600 font-medium transition"
        >

          <LogOut size={18} />

          Logout

        </button>

      </div>

    </aside>

  );

}