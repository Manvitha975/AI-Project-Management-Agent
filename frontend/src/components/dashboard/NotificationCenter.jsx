import { Bell } from "lucide-react";
import { useDashboard } from "../../hooks/useDashboard";

export default function NotificationCenter() {

  const { data } = useDashboard();

  const notifications = [];

  if (data?.high_priority > 0) {

    notifications.push(
      `⚠ ${data.high_priority} high priority project(s) need attention`
    );

  }

  if ((data?.meetings?.length ?? 0) > 0) {

    notifications.push(
      `📅 ${data.meetings[0].title} at ${data.meetings[0].time}`
    );

  }

  notifications.push(
    "📊 Weekly report is ready"
  );

  notifications.push(
    "✅ Dashboard synchronized successfully"
  );

  return (

    <div className="bg-white rounded-xl shadow p-6">

      <div className="flex items-center gap-2 mb-5">

        <Bell className="text-blue-600"/>

        <h2 className="font-bold text-xl">

          Notifications

        </h2>

      </div>

      <div className="space-y-3">

        {notifications.map((item,index)=>(

          <div
            key={index}
            className="border rounded-lg p-3"
          >

            {item}

          </div>

        ))}

      </div>

    </div>

  );

}