import { useDashboard } from "../../hooks/useDashboard";

export default function EndOfDaySummary() {

  const { data } = useDashboard();

  const summary = data?.end_of_day;

  return (

    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold mb-4">

        🌙 End of Day Summary

      </h2>

      <div className="space-y-3">

        <div className="flex justify-between">

          <span>Completed</span>

          <span className="font-bold text-green-600">

            {summary?.completed_tasks ?? 0}

          </span>

        </div>

        <div className="flex justify-between">

          <span>Pending</span>

          <span className="font-bold text-yellow-600">

            {summary?.pending_tasks ?? 0}

          </span>

        </div>

        <div className="flex justify-between">

          <span>High Priority</span>

          <span className="font-bold text-red-600">

            {summary?.high_risks ?? 0}

          </span>

        </div>

        <hr />

        <p className="text-gray-600">

          {data?.recommendation}

        </p>

      </div>

    </div>

  );

}