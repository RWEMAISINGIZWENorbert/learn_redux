export const useAuthStore = () => {
  return {
    isAuthenticated: false,
    user: {
      isVerified: false,
      name: "Guest",
      email: "guest@example.com",
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
    },
    isCheckingAuth: false,
    checkAuth: () => {},
    isLoading: false,
    error: null,
    login: async () => {},
    signup: async () => {},
    logout: () => {},
  };
};
