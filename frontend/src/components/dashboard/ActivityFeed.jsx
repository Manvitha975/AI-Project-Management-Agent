import { Clock3 } from "lucide-react";

const activities = [
  {
    title: "Project 'AI PM Agent' created",
    time: "10 mins ago",
  },
  {
    title: "Meeting summary generated",
    time: "35 mins ago",
  },
  {
    title: "RAID report updated",
    time: "1 hour ago",
  },
];

export default function ActivityFeed() {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="font-semibold text-lg mb-5">
        Recent Activity
      </h2>

      <div className="space-y-5">
        {activities.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-4"
          >
            <Clock3 className="text-blue-600 mt-1" size={18} />

            <div>
              <p className="font-medium">
                {item.title}
              </p>

              <p className="text-sm text-slate-500">
                {item.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}