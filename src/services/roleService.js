import API from "../api/api";

export const getRoles = () => API.get("/roles");
export const createRole = (data) => API.post("/roles", data);
