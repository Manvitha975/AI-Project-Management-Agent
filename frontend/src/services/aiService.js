import api from "./api";

export async function getMitigation(risk) {

    const response = await api.get(`/ai/mitigation/${encodeURIComponent(risk)}`);

    return response.data;

}