import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#2563eb",
  "#16a34a",
  "#f59e0b",
];

export default function ProjectStatusChart({
  projects,
}) {

  const data = [

    {
      name: "Planning",
      value: projects.filter(
        p => p.status === "Planning"
      ).length,
    },

    {
      name: "In Progress",
      value: projects.filter(
        p => p.status === "In Progress"
      ).length,
    },

    {
      name: "Completed",
      value: projects.filter(
        p => p.status === "Completed"
      ).length,
    },

  ];

  return (

    <div className="bg-white rounded-2xl shadow p-6 h-[350px]">

      <h2 className="font-semibold mb-4">

        Project Status

      </h2>

      <ResponsiveContainer>

        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            outerRadius={100}
          >

            {data.map((entry, index) => (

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