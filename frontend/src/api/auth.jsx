import api from "./axios";

// LOGIN
export const loginUser = async ({ email, password }) => {
  const res = await api.post("/auth/login", { email, password });
  const token = res.data.token || res.data.accessToken;
  if (token) {
    localStorage.setItem("accessToken", token);
  }
  if (res.data.refreshToken) {
    localStorage.setItem("refreshToken", res.data.refreshToken);
  }
  return { ...res.data, token };
};

// REGISTER
export const registerUser = async ({ name, email, password }) => {
  const res = await api.post("/auth/register", { name, email, password });
  const token = res.data.token || res.data.accessToken;
  if (token) {
    localStorage.setItem("accessToken", token);
  }
  return { ...res.data, token };
};

// GOOGLE AUTH
export const getGoogleAuthConfig = async () => {
  const res = await api.get("/auth/google-config");
  return res.data;
};

export const googleAuthUser = async ({ credential, accessToken }) => {
  const res = await api.post("/auth/google", { credential, accessToken });
  const token = res.data.token || res.data.accessToken;
  if (token) {
    localStorage.setItem("accessToken", token);
  }
  return { ...res.data, token };
};

// GET PROFILE
export const getProfile = async () => {
  const res = await api.get("/user/profile");
  return res.data;
};

// UPDATE PROFILE
export const updateUserProfile = async (payload) => {
  const res = await api.put("/user/profile", payload);
  return res.data;
};
