import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useDashboard } from "../../hooks/useDashboard";

export default function AnalyticsChart() {

  const { data } = useDashboard();

  const chartData = [

    {
      name: "Completed",
      value: data?.completed || 0,
    },

    {
      name: "In Progress",
      value: data?.progress || 0,
    },

    {
      name: "Planning",
      value: data?.planning || 0,
    },

  ];

  const COLORS = [
    "#22c55e",
    "#3b82f6",
    "#facc15",
  ];

  return (

    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold mb-4">

        📊 Project Status Distribution

      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >

        <PieChart>

          <Pie
            data={chartData}
            dataKey="value"
            outerRadius={100}
          >

            {chartData.map((entry, index) => (

              <Cell
                key={index}
                fill={COLORS[index]}
              />

            ))}

          </Pie>

          <Tooltip />

        </PieChart>

      </ResponsiveContainer>

    </div>

  );

}