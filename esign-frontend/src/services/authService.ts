import api from "./api";
import type { User } from "../context/AuthContext";

type AuthResponse = {
  access: string;
  refresh: string;
  user?: User;
};

export const loginUser = async (
  username: string,
  password: string
): Promise<AuthResponse> => {
  const response = await api.post("/auth/login/", { username, password });
  return response.data;
};

export const registerUser = async (
  username: string,
  email: string,
  password: string
): Promise<AuthResponse> => {
  const response = await api.post("/auth/register/", {
    username,
    email,
    password,
  });
  return response.data;
};
