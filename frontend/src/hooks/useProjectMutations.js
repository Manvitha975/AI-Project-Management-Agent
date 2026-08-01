import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  createProject,
  updateProject,
  deleteProject,
} from "../services/projectService";

export function useCreateProject() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn:createProject,

        onSuccess:()=>{

            queryClient.invalidateQueries({
                queryKey:["projects"]
            });

        }

    });

}

export function useUpdateProject(){

    const queryClient=useQueryClient();

    return useMutation({

        mutationFn:({id,data})=>updateProject(id,data),

        onSuccess:()=>{

            queryClient.invalidateQueries({
                queryKey:["projects"]
            });

        }

    });

}

export function useDeleteProject(){

    const queryClient=useQueryClient();

    return useMutation({

        mutationFn:deleteProject,

        onSuccess:()=>{

            queryClient.invalidateQueries({
                queryKey:["projects"]
            });

        }

    });

}