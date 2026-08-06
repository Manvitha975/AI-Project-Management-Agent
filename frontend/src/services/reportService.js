import api from "./api";

export async function getWeeklyReport(){

    const response = await api.get("/reports/weekly");

    return response.data;

}