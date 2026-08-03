import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import {
  createProject,
  updateProject,
  deleteProject,
} from "../services/projectService";

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProject,

    onSuccess: () => {
      toast.success("Project created");
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      });
    },

    onError: () => {
      toast.error("Unable to create project");
    },
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, project }) =>
      updateProject(id, project),

    onSuccess: () => {
      toast.success("Project updated");
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      });
    },

    onError: () => {
      toast.error("Unable to update project");
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProject,

    onSuccess: () => {
      toast.success("Project deleted");
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      });
    },

    onError: () => {
      toast.error("Unable to delete project");
    },
  });
}