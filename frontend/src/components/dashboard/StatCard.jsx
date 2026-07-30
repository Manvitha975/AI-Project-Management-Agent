export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  color = "bg-blue-500",
}) {
  return (
    <div className="bg-white rounded-2xl border shadow-sm p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>

          <h2 className="text-3xl font-bold mt-2">{value}</h2>

          <p className="text-sm text-gray-400 mt-2">{subtitle}</p>
        </div>

        <div
          className={`w-14 h-14 rounded-xl ${color} flex items-center justify-center text-white`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}