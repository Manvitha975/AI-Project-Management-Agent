import {
  Plus,
  CalendarPlus,
  FileText,
  Bot,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

export default function QuickActions() {

  const navigate = useNavigate();

  const actions = [

    {
      title: "New Project",
      icon: Plus,
      action: () => navigate("/projects"),
    },

    {
      title: "Schedule Meeting",
      icon: CalendarPlus,
      action: () => navigate("/meetings"),
    },

    {
      title: "Generate Report",
      icon: FileText,
      action: () => navigate("/reports"),
    },

    {
      title: "Ask AI",
      icon: Bot,
      action: () => navigate("/copilot"),
    },

  ];

  return (

    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="font-semibold text-lg mb-6">

        Quick Actions

      </h2>

      <div className="grid grid-cols-2 gap-4">

        {actions.map((item) => {

          const Icon = item.icon;

          return (

            <button
              key={item.title}
              onClick={item.action}
              className="rounded-xl border p-5 hover:bg-blue-50 transition"
            >

              <Icon
                className="mx-auto text-blue-600"
                size={26}
              />

              <p className="mt-3 font-medium">

                {item.title}

              </p>

            </button>

          );

        })}

      </div>

    </div>

  );

}