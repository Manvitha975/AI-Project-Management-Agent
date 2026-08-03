import api from "./api";

export async function getProjects(filters = {}) {
  const { data } = await api.get("/projects/", {
    params: filters,
  });

  return data;
}

export async function createProject(project) {
  const { data } = await api.post("/projects/", project);
  return data;
}

export async function updateProject(id, project) {
  const { data } = await api.put(`/projects/${id}`, project);
  return data;
}

export async function deleteProject(id) {
  await api.delete(`/projects/${id}`);
}