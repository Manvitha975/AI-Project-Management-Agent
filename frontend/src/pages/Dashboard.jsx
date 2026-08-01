import MainLayout from "../layouts/MainLayout";

import { useDashboard } from "../hooks/useDashboard";

import {
  FolderKanban,
  Loader,
  CheckCircle,
  TriangleAlert,
} from "lucide-react";

import StatCard from "../components/dashboard/StatCard";
import ProjectStatusChart from "../components/dashboard/ProjectStatusChart";
import RecentProjects from "../components/dashboard/RecentProjects";
import ActivityFeed from "../components/dashboard/ActivityFeed";
import QuickActions from "../components/dashboard/QuickActions";

export default function Dashboard() {

  const { data, isLoading } = useDashboard();

  if (isLoading)
    return (
      <MainLayout>
        Loading...
      </MainLayout>
    );

  const projects = data?.projects || [];

const planning = projects.filter(
    p => p.status === "Planning"
).length;

const progress = projects.filter(
    p => p.status === "In Progress"
).length;

const completed = projects.filter(
    p => p.status === "Completed"
).length;

  return (

    <MainLayout>

      <div className="space-y-8">

        <div>

          <h1 className="text-3xl font-bold">

            Welcome Back 👋

          </h1>

          <p className="text-slate-500 mt-2">

            AI Project Management Dashboard

          </p>

        </div>

        <div className="grid lg:grid-cols-4 gap-6">

          <StatCard
            title="Projects"
            value={data.totalProjects}
            icon={FolderKanban}
          />

          <StatCard
            title="Planning"
            value={planning}
            icon={Loader}
            color="text-yellow-500"
          />

          <StatCard
            title="In Progress"
            value={progress}
            icon={TriangleAlert}
            color="text-blue-600"
          />

          <StatCard
            title="Completed"
            value={completed}
            icon={CheckCircle}
            color="text-green-600"
          />

        </div>

        <div className="grid lg:grid-cols-2 gap-6">

          <ProjectStatusChart
            projects={projects}
          />

          <QuickActions />

        </div>

        <div className="grid lg:grid-cols-2 gap-6">

          <RecentProjects
            projects={projects}
          />

          <ActivityFeed />

        </div>

      </div>

    </MainLayout>

  );

}