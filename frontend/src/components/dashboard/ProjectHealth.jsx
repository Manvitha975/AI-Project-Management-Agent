import StatCard from "./StatCard";
import { Activity } from "lucide-react";

export default function ProjectHealth() {
  return (
    <StatCard
      title="Project Health"
      value="94%"
      subtitle="Excellent"
      icon={<Activity size={24} />}
      color="bg-green-500"
    />
  );
}