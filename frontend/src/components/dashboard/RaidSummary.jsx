import { TriangleAlert } from "lucide-react";

export default function RaidSummary() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-6">

      <div className="flex items-center gap-3 mb-4">

        <TriangleAlert className="text-red-500"/>

        <h2 className="font-semibold">
          RAID Summary
        </h2>

      </div>

      <ul className="space-y-3">

        <li>⚠ 2 High Risks</li>

        <li>🟡 1 Dependency</li>

        <li>🔵 3 Issues</li>

      </ul>

    </div>
  );
}