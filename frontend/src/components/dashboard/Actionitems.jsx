export default function ActionItems() {

  const actions = [
    {
      owner: "Alice",
      task: "Complete Backend API",
      due: "Today",
      status: "Pending",
    },
    {
      owner: "Bob",
      task: "Dashboard UI",
      due: "Today",
      status: "Completed",
    },
    {
      owner: "Charlie",
      task: "Meeting Summary",
      due: "Tomorrow",
      status: "In Progress",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold mb-4">
        ✅ Action Items
      </h2>

      <div className="space-y-4">

        {actions.map((item, index) => (

          <div
            key={index}
            className="border rounded-lg p-3 flex justify-between items-center"
          >

            <div>

              <h3 className="font-semibold">
                {item.task}
              </h3>

              <p className="text-sm text-gray-500">
                {item.owner}
              </p>

            </div>

            <div className="text-right">

              <div className="font-semibold">
                {item.status}
              </div>

              <div className="text-sm text-gray-500">
                {item.due}
              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}