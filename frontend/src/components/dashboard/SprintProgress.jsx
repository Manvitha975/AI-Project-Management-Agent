import { Progress } from "@/components/ui/progress";

export default function SprintProgress() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-6">
      <h2 className="text-lg font-semibold mb-4">
        Sprint Progress
      </h2>

      <Progress value={72} />

      <div className="flex justify-between mt-4 text-sm text-gray-500">
        <span>72% Completed</span>

        <span>8 Days Left</span>
      </div>
    </div>
  );
}