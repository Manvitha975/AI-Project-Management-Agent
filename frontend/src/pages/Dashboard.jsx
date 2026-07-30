import MainLayout from "../layouts/MainLayout";

import ProjectHealth from "../components/dashboard/ProjectHealth";
import SprintProgress from "../components/dashboard/SprintProgress";
import MeetingSummary from "../components/dashboard/MeetingSummary";
import RaidSummary from "../components/dashboard/RaidSummary";
import ActionItems from "../components/dashboard/ActionItems";
import UpcomingMeetings from "../components/dashboard/UpcomingMeetings";
import SprintVelocity from "../components/dashboard/SprintVelocity";
import TeamStatus from "../components/dashboard/TeamStatus";

import StatCard from "../components/dashboard/StatCard";

import {
    Users,
    ClipboardCheck,
    TriangleAlert
} from "lucide-react";

export default function Dashboard() {

    return (

        <MainLayout>

            <div className="space-y-8">

                <div>

                    <h1 className="text-4xl font-bold">

                        AI Project Management Agent

                    </h1>

                    <p className="text-gray-500 mt-2">

                        Welcome back, Manvitha 👋

                    </p>

                </div>

                <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

                    <ProjectHealth />

                    <StatCard
                        title="Active Tasks"
                        value="128"
                        subtitle="16 completed today"
                        icon={<ClipboardCheck />}
                        color="bg-blue-500"
                    />

                    <StatCard
                        title="Team Members"
                        value="12"
                        subtitle="10 Active"
                        icon={<Users />}
                        color="bg-purple-500"
                    />

                    <StatCard
                        title="Open Risks"
                        value="4"
                        subtitle="Needs attention"
                        icon={<TriangleAlert />}
                        color="bg-red-500"
                    />

                </div>
                 
                <div className="grid lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                     <SprintVelocity />
                  </div>
                    <TeamStatus />

                    <SprintProgress />

                    <MeetingSummary />

                    <RaidSummary />

                    <UpcomingMeetings />

                </div>

                <ActionItems />

            </div>

        </MainLayout>

    );

}