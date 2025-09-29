import API from "./api";

export const authAPI = {
  // Connexion Admin
  loginAdmin: async (email: string, password: string) => {
    const response = await API.post("/auth/admin/login", {
      email,
      password,
    });
    return response.data;
  },

  // Connexion Driver
  loginDriver: async (email: string, password: string) => {
    const response = await API.post("/auth/driver/login", {
      email,
      password,
    });
    return response.data;
  },

  // Vérification du token
  // verifyToken: async (token: string) => {
  //   const response = await API.get("/auth/verify", {
  //     headers: { Authorization: `Bearer ${token}` },
  //   });
  //   return response.data;
  // },
};
