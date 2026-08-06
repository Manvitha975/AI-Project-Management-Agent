import { Clock } from "lucide-react";
import { useDashboard } from "../../hooks/useDashboard";

export default function Timeline() {

  const { data } = useDashboard();

  const timeline = [

    ...(data?.meetings || []).map((meeting) => ({
      time: meeting.time,
      title: meeting.title,
      type: "Meeting",
    })),

    {
      time: "11:00 AM",
      title: "Resolve High Priority Project",
      type: "Task",
    },

    {
      time: "05:00 PM",
      title: "Generate Weekly Report",
      type: "Report",
    },

  ];

  return (

    <div className="bg-white rounded-xl shadow p-6">

      <div className="flex items-center gap-2 mb-5">

        <Clock className="text-blue-600"/>

        <h2 className="font-bold text-xl">

          Today's Timeline

        </h2>

      </div>

      <div className="space-y-4">

        {timeline.map((item,index)=>(

          <div
            key={index}
            className="border-l-4 border-blue-500 pl-4 py-2"
          >

            <div className="font-semibold">

              {item.time}

            </div>

            <div>

              {item.title}

            </div>

            <div className="text-gray-500 text-sm">

              {item.type}

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}