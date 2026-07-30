export default function ActionItems() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-6">

      <h2 className="font-semibold mb-4">
        Action Items
      </h2>

      <table className="w-full">

        <thead>

          <tr className="text-left text-gray-500">

            <th>Task</th>

            <th>Owner</th>

            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          <tr>

            <td>Backend API</td>

            <td>John</td>

            <td className="text-green-600">
              Done
            </td>

          </tr>

          <tr>

            <td>Dashboard</td>

            <td>Alice</td>

            <td className="text-orange-500">
              In Progress
            </td>

          </tr>

        </tbody>

      </table>

    </div>
  );
}