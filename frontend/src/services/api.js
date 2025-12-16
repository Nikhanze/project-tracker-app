import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000", // 🔥 FIX HERE
  headers: {
    "Content-Type": "application/json",
  },
});

export const getProjects = async () => {
  return await API.get("/projects");
};

export const addProject = async (project) => {
  console.log("Sending project to backend:", project);
  return await API.post("/projects", project);
};
