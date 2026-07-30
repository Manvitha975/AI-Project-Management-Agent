const members = [
  {
    name: "John",
    status: "Working",
  },
  {
    name: "Alice",
    status: "Review",
  },
  {
    name: "Rahul",
    status: "Blocked",
  },
];

export default function TeamStatus() {
  return (
    <div className="bg-white rounded-2xl border shadow-sm p-6">

      <h2 className="font-semibold mb-6">
        Team Status
      </h2>

      <div className="space-y-4">

        {members.map((m) => (

          <div
            key={m.name}
            className="flex justify-between"
          >

            <span>{m.name}</span>

            <span
              className={
                m.status === "Blocked"
                  ? "text-red-500"
                  : "text-green-600"
              }
            >
              {m.status}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}