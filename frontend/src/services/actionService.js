import api from "./api";

export async function getActionItems() {
  const response = await api.get("/action-items/");
  return response.data;
}

export async function createActionItem(item) {
  const response = await api.post("/action-items/", item);
  return response.data;
}