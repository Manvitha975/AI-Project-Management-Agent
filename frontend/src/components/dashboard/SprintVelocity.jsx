import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { day: "Mon", velocity: 15 },
  { day: "Tue", velocity: 22 },
  { day: "Wed", velocity: 28 },
  { day: "Thu", velocity: 35 },
  { day: "Fri", velocity: 41 },
];

export default function SprintVelocity() {
  return (
    <div className="bg-white rounded-2xl border shadow-sm p-6">
      <h2 className="font-semibold mb-6">
        Sprint Velocity
      </h2>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="day" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="velocity"
            stroke="#2563eb"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}