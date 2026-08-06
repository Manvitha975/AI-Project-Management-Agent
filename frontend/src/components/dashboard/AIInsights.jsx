import { useDashboard } from "../../hooks/useDashboard";
import {
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Activity,
} from "lucide-react";

export default function AIInsights() {

  const { data } = useDashboard();

  return (

    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold mb-5">

        🤖 AI Project Insights

      </h2>

      <div className="grid grid-cols-2 gap-4">

        <div className="border rounded-lg p-4">

          <TrendingUp
            className="text-blue-600 mb-2"
            size={28}
          />

          <p className="text-sm text-gray-500">

            Total Projects

          </p>

          <p className="text-2xl font-bold">

            {data?.total_projects}

          </p>

        </div>

        <div className="border rounded-lg p-4">

          <CheckCircle
            className="text-green-600 mb-2"
            size={28}
          />

          <p className="text-sm text-gray-500">

            Completed

          </p>

          <p className="text-2xl font-bold">

            {data?.completed}

          </p>

        </div>

        <div className="border rounded-lg p-4">

          <AlertTriangle
            className="text-red-600 mb-2"
            size={28}
          />

          <p className="text-sm text-gray-500">

            High Priority

          </p>

          <p className="text-2xl font-bold">

            {data?.high_priority}

          </p>

        </div>

        <div className="border rounded-lg p-4">

          <Activity
            className="text-purple-600 mb-2"
            size={28}
          />

          <p className="text-sm text-gray-500">

            Project Health

          </p>

          <p className="font-bold text-lg">

            {data?.health}

          </p>

        </div>

      </div>

    </div>

  );

}