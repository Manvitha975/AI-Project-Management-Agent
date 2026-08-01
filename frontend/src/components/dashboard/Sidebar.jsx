import {
  LayoutDashboard,
  FolderKanban,
  CalendarDays,
  TriangleAlert,
  FileText,
  Bot,
  Settings,
  LogOut,
} from "lucide-react";

import { NavLink } from "react-router-dom";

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

  return (

    <aside className="w-72 bg-white border-r flex flex-col">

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
                `flex items-center gap-3 rounded-lg px-4 py-3 transition
                ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "hover:bg-slate-100"
                }`
              }
            >

              <Icon size={18} />

              {item.name}

            </NavLink>

          );

        })}

      </nav>

      <div className="p-5 border-t">

        <button
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 hover:bg-red-50"
        >

          <LogOut size={18} />

          Logout

        </button>

      </div>

    </aside>

  );

}