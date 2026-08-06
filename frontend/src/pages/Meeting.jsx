import MainLayout from "../layouts/MainLayout";
import { useNavigate } from "react-router-dom";

export default function Meeting() {

  const navigate = useNavigate();

  const meetings = [
    {
      id: 1,
      title: "Sprint Planning",
      date: "04 Aug 2026",
      time: "09:30 AM",
      status: "Scheduled",
    },
    {
      id: 2,
      title: "Client Review",
      date: "04 Aug 2026",
      time: "02:00 PM",
      status: "Completed",
    },
  ];

  return (
    <MainLayout>

      <div className="space-y-6">

        <div className="flex justify-between items-center">

          <div>

            <h1 className="text-3xl font-bold">
              Meetings
            </h1>

            <p className="text-slate-500">
              Manage all project meetings
            </p>

          </div>

          <button
            onClick={() => navigate("/meeting-intelligence")}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg"
          >
            AI Meeting Intelligence
          </button>

        </div>

        <div className="bg-white rounded-xl shadow">

          <table className="w-full">

            <thead className="bg-slate-100">

              <tr>

                <th className="p-4 text-left">Meeting</th>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-left">Time</th>
                <th className="p-4 text-left">Status</th>

              </tr>

            </thead>

            <tbody>

              {meetings.map((meeting) => (

                <tr
                  key={meeting.id}
                  className="border-t"
                >

                  <td className="p-4">
                    {meeting.title}
                  </td>

                  <td className="p-4">
                    {meeting.date}
                  </td>

                  <td className="p-4">
                    {meeting.time}
                  </td>

                  <td className="p-4">
                    {meeting.status}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </MainLayout>
  );

}