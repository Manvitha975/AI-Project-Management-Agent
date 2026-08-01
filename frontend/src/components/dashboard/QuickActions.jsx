import {
  Plus,
  CalendarPlus,
  FileText,
  Bot,
} from "lucide-react";

const actions = [
  {
    title: "New Project",
    icon: Plus,
  },
  {
    title: "Schedule Meeting",
    icon: CalendarPlus,
  },
  {
    title: "Generate Report",
    icon: FileText,
  },
  {
    title: "Ask AI",
    icon: Bot,
  },
];

export default function QuickActions() {
  return (
    <div className="bg-white rounded-2xl shadow p-6">

      <h2 className="font-semibold text-lg mb-6">

        Quick Actions

      </h2>

      <div className="grid grid-cols-2 gap-4">

        {actions.map((item) => {

          const Icon = item.icon;

          return (

            <button
              key={item.title}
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