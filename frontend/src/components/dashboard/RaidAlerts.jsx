export default function RaidAlerts() {

  const raid = [
    {
      title: "API Integration Delay",
      type: "Risk",
      color: "text-red-600",
    },
    {
      title: "Login Bug",
      type: "Issue",
      color: "text-orange-600",
    },
    {
      title: "Client API",
      type: "Dependency",
      color: "text-blue-600",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold mb-4">
        🚨 RAID Alerts
      </h2>

      <div className="space-y-3">

        {raid.map((item, index) => (

          <div
            key={index}
            className="flex justify-between border rounded-lg p-3"
          >
            <span>{item.title}</span>

            <span className={item.color}>
              {item.type}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}