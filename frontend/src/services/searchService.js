import api from "./api";

export async function search(query){

    const response = await api.get(`/search?q=${query}`);

    return response.data;

}