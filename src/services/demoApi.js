import axios from "axios";

const demoApi = axios.create({
  baseURL: import.meta.env.VITE_DEMO_API_URL,
});

export default demoApi;