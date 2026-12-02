import axios from "axios";

const isLocalhost =
  typeof window !== "undefined" &&
  (window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1");

const REMOTE_FALLBACK_URL = "https://code-mentor-api.onrender.com";

const baseURL =
  isLocalhost && process.env.REACT_APP_FORCE_REMOTE !== "true"
    ? "http://localhost:5000/api"
    : `${process.env.REACT_APP_API_URL || REMOTE_FALLBACK_URL}/api`;

const api = axios.create({
  baseURL,
  timeout: isLocalhost && process.env.REACT_APP_FORCE_REMOTE !== "true" ? 15000 : 60000,
  headers: { "Content-Type": "application/json" },
});

// Attach token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");

  if (token && token !== "undefined" && token !== "null") {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Refresh logic
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    const reqUrl = String(originalRequest?.url || "");
    const isAuthEndpoint = reqUrl.includes("/auth/login") || reqUrl.includes("/auth/register");

    if (error.response?.status === 401 && !originalRequest?._retry && !isAuthEndpoint) {
      originalRequest._retry = true;

      const refreshToken = localStorage.getItem("refreshToken");
      if (!refreshToken || refreshToken === "undefined") {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");
        window.dispatchEvent(new Event("auth:expired"));
        return Promise.reject(error);
      }

      try {
        const res = await axios.post(`${baseURL}/auth/refresh-token`, {
          token: refreshToken,
        });

        const newAccessToken = res.data.accessToken;
        localStorage.setItem("accessToken", newAccessToken);
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        return api(originalRequest);
      } catch (err) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");
        window.dispatchEvent(new Event("auth:expired"));
        window.location.href = "/login";
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
