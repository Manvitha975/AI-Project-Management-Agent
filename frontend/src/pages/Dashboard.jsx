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
import MorningSprint from "../components/dashboard/MorningSprint";
import AIRecommendation from "../components/dashboard/AIRecommendation";
import TodaysMeetings from "../components/dashboard/TodaysMeetings";
import RaidAlerts from "../components/dashboard/RaidAlerts";
import EndOfDaySummary from "../components/dashboard/EndOfDaySummary";
import ActionItems from "../components/dashboard/ActionItems";
import AIInsights from "../components/dashboard/AIInsights";
import NotificationCenter from "../components/dashboard/NotificationCenter";
import AnalyticsChart from "../components/dashboard/AnalyticsChart";
import Timeline from "../components/dashboard/Timeline";
import ExecutiveSummary from "../components/dashboard/ExecutiveSummary";
import GlobalSearch from "../components/dashboard/GlobalSearch";

export default function Dashboard() {
  const {
  data,
  isLoading,
  error,
} = useDashboard();

  if (isLoading) {

  return (

    <MainLayout>

      <div className="flex items-center justify-center h-[70vh]">

        Loading Dashboard...

      </div>

    </MainLayout>

  );

}

if (error) {

  return (

    <MainLayout>

      <div className="flex items-center justify-center h-[70vh] text-red-600">

        Failed to load dashboard.

      </div>

    </MainLayout>

  );

}

  const projects = data?.projects ?? [];

const totalProjects = data?.total_projects ?? 0;

const planning = data?.planning ?? 0;

const progress = data?.progress ?? 0;

const completed = data?.completed ?? 0;

  return (
    <MainLayout>

      <div className="space-y-8">

        {/* Header */}

        <div>
          <h1 className="text-3xl font-bold">
            Welcome Back 👋
          </h1>

          <p className="text-slate-500 mt-2">
            AI Project Management Dashboard
          </p>
        </div>
        {/* AI Executive Summary */}

         <ExecutiveSummary />
         <GlobalSearch />

        {/* KPI Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          <StatCard
            title="Projects"
            value={totalProjects}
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

        {/* Morning Sprint + AI Recommendation */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          <MorningSprint />

          <AIRecommendation />

        </div>
        <div className="grid grid-cols-1 gap-6">

          <AIInsights />

        </div>
        <div className="grid grid-cols-1 gap-6">

          <AnalyticsChart/>

        </div>

        {/* Project Status + Quick Actions */}

        <div className="grid grid-cols-1 gap-6">
          <QuickActions />

        </div>

        {/* Today's Meetings + RAID Alerts */}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          <TodaysMeetings/>

          <RaidAlerts/>

          <NotificationCenter/>

        </div>

        {/* End of Day Summary + Recent Projects */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          <EndOfDaySummary />

          <RecentProjects
            projects={projects}
          />

        </div>

        {/* Activity Feed */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          <Timeline />

          <ActivityFeed />

        </div>
      </div>

    </MainLayout>
  );
}