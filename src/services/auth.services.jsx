import service from "../api/service";

const authService = {
  login: async (credentials) => {
    return await service.post(
      "/auth/login",
      credentials
    );
  },

  register: async (userData) => {
    return await service.post(
      "/auth/register",
      userData
    );
  },

  logout: async () => {
    return await service.post(
      "/auth/logout"
    );
  },

  getProfile: async () => {
    return await service.get(
      "/auth/profile"
    );
  },

  forgotPassword: async (email) => {
    return await service.post(
      "auth/forgot-password",
      { email }
    );
  },

  resetPassword: async (
    token,
    password
  ) => {
    return await service.post(
      `auth/reset-password/${token}`,
      { password }
    );
  },
};

export default authService;