import { useQuery } from "@tanstack/react-query";
import { getProjects } from "../services/projectService";

export function useProjects(filters) {

    return useQuery({

        queryKey:["projects",filters],

        queryFn:()=>getProjects(filters),

    });

}