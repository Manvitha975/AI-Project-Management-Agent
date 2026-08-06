import { useDashboard } from "../../hooks/useDashboard";

export default function TodaysMeetings() {

  const { data } = useDashboard();

  const meetings = data?.meetings || [];

  return (

    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold mb-4">

        📅 Today's Meetings

      </h2>

      <div className="space-y-4">

        {meetings.map((meeting, index) => (

          <div
            key={index}
            className="border rounded-lg p-3"
          >

            <div className="font-semibold">

              {meeting.time}

            </div>

            <div>

              {meeting.title}

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}