import axios from "axios";
import { API_URL } from "../config";

// Long enough to sit through a free-tier host waking from sleep.
const client = axios.create({ baseURL: API_URL, withCredentials: true, timeout: 45000 });

const MAX_RETRIES = 3;
const WAKING_STATUSES = [502, 503, 504];
const NO_REFRESH = ["/user/login", "/user/register", "/user/refresh", "/user/logout"];

const isHostNotReady = ({ response, code }) => {
  if (code === "ERR_CANCELED") return false;
  if (!response) return true;
  if (WAKING_STATUSES.includes(response.status)) return true;
  // Our API always answers with JSON, so a non-JSON 404 came from the host.
  return response.status === 404 && typeof response.data !== "object";
};

const isRepeatable = ({ method, url }) => method === "get" || url === "/user/refresh";

let refreshing = null;
const refreshSession = () => {
  refreshing ??= client.post("/user/refresh").finally(() => {
    refreshing = null;
  });
  return refreshing;
};

client.interceptors.response.use(undefined, async (error) => {
  const request = error.config;
  if (!request) throw error;

  const attempt = request.attempt || 0;
  if (attempt < MAX_RETRIES && isRepeatable(request) && isHostNotReady(error)) {
    await new Promise((resolve) => setTimeout(resolve, 1500 * 2 ** attempt));
    return client({ ...request, attempt: attempt + 1 });
  }

  if (error.response?.status === 401 && !request.refreshed && !NO_REFRESH.includes(request.url)) {
    const { data } = await refreshSession();
    if (data.user) return client({ ...request, refreshed: true });
  }

  throw error;
});

export const getErrorMessage = (error) =>
  error.response?.data?.error || "Could not reach the server. Check your connection and try again.";

export default client;
