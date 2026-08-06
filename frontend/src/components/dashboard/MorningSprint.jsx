import { useDashboard } from "../../hooks/useDashboard";

export default function MorningSprint() {

  const { data } = useDashboard();

  const sprint = data?.today_sprint || [];

  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold mb-4">
        🌞 Morning Sprint Plan
      </h2>

      <div className="space-y-3">

        {sprint.map((task, index) => (

          <div
            key={index}
            className="border rounded-lg p-3 flex justify-between items-center"
          >

            <span>{task}</span>

            <span className="text-green-600 font-semibold">
              Planned
            </span>

          </div>

        ))}

      </div>

    </div>
  );

}