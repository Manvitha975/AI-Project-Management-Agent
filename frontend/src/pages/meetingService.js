import api from "./api";

export async function summarizeMeeting(notes) {

  const response = await api.post("/meeting/summarize", {
    notes,
  });

  return response.data;

}