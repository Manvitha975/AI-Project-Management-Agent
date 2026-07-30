export default function UpcomingMeetings() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-6">

      <h2 className="font-semibold mb-4">
        Upcoming Meetings
      </h2>

      <div className="space-y-3">

        <div>
          Daily Scrum
          <p className="text-gray-500 text-sm">
            10:00 AM
          </p>
        </div>

        <div>
          Client Review
          <p className="text-gray-500 text-sm">
            3:00 PM
          </p>
        </div>

      </div>

    </div>
  );
}