import { useMemo, useState } from "react";

import MainLayout from "../layouts/MainLayout";

import { useProjects } from "../hooks/useProjects";

import SearchBar from "../components/project/SearchBar";
import ProjectTable from "../components/project/ProjectTable";
import ProjectDialog from "../components/project/ProjectDialog";
import ProjectFilters from "../components/project/ProjectFilters";

export default function Projects() {

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");

    const { data = [], isLoading } = useProjects({
        status,
        priority,
    });

    const filteredProjects = useMemo(() => {
        return data.filter(project =>
            project.name.toLowerCase().includes(search.toLowerCase())
        );
    }, [data, search]);

    if (isLoading) {
        return (
            <MainLayout>
                Loading...
            </MainLayout>
        );
    }

    return (
        <MainLayout>

            <div className="space-y-6">

                <div className="flex justify-between items-center">

                    <div>

                        <h1 className="text-3xl font-bold">
                            Projects
                        </h1>

                        <p className="text-slate-500">
                            Manage all projects
                        </p>

                    </div>

                    <ProjectDialog />

                </div>

                <SearchBar
                    value={search}
                    onChange={setSearch}
                />

                <ProjectFilters
                    status={status}
                    priority={priority}
                    onStatusChange={setStatus}
                    onPriorityChange={setPriority}
                />

                <ProjectTable
                    projects={filteredProjects}
                />

            </div>

        </MainLayout>
    );
}