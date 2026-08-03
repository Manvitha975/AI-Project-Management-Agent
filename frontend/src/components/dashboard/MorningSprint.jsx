export default function MorningSprint() {

  const sprint = [
    {
      name: "Alice",
      task: "Backend API",
      status: "On Track",
    },
    {
      name: "Bob",
      task: "React Dashboard",
      status: "Blocked",
    },
    {
      name: "Charlie",
      task: "Meeting Agent",
      status: "Completed",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold mb-4">
        🌞 Morning Sprint Plan
      </h2>

      <div className="space-y-4">

        {sprint.map((member, index) => (

          <div
            key={index}
            className="border rounded-lg p-3 flex justify-between"
          >

            <div>

              <h3 className="font-semibold">
                {member.name}
              </h3>

              <p className="text-sm text-gray-500">
                {member.task}
              </p>

            </div>

            <span className="font-semibold">
              {member.status}
            </span>

          </div>

        ))}

      </div>

    </div>
  );

}