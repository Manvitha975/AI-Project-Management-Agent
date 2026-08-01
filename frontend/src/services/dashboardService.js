import api from "./api";

export async function getDashboardStats() {
  const response = await api.get("/projects/");

  return {
    totalProjects: response.data.length,
    projects: response.data,
  };
}