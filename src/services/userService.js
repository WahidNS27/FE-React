import API from "../api/api";

export const getUsers = () => API.get("/users");
export const createUser = (data) => API.post("/users", data);
