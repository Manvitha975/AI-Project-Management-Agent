import api from "./api";

export async function askCopilot(question) {

    const response = await api.post("/copilot/ask", {
        question,
    });

    return response.data;
}