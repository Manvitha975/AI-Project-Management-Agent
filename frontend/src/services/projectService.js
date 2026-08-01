import api from "./api";

export async function getProjects() {
  const { data } = await api.get("/projects/");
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
  const { data } = await api.delete(`/projects/${id}`);
  return data;
}