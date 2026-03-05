import api from "./api";

// Signup user
export const signup = async (user) => {
  const res = await api.post("/auth/signup", user);
  return res.data;
};

// Signin user
export const signin = async (user) => {
  const res = await api.post("/auth/signin", user);
  return res.data;
};

// Verify OTP
export const verifyOtp = async (email, otp) => {
  const res = await api.post("/auth/verifyotp", { email, otp });
  return res.data;
};

// Forget password
export const forgetPassword = async (email) => {
  const res = await api.post("/auth/forgetpass", { email });
  return res.data;
};

// Change password after forget
export const changeForgetPass = async (email, password, otp) => {
  const res = await api.post("/auth/changeforgetpass", { email, password, otp });
  return res.data;
};

// Change password while logged in
export const changePassword = async (email, oldpass, newpass) => {
  const res = await api.post("/auth/changepass", { email, oldpass, newpass });
  return res.data;
};

// Logout
export const logout = async () => {
  const res = await api.get("/auth/logout");
  return res.data;
};

// Get current logged in user
export const getCurrentUser = async () => {
  const res = await api.get("/auth/currentuser");
  return res.data;
};