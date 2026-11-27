import { API_Routes } from "./api-routes";
import apiRequest from "./axios";
export type AuthResponse = {
  user: UserType;
  token: string;
};
export type UserType = {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
};

export const loginIntoApp = async (data: {
  email: string;
  password: string;
}) => {
  const loginResponse: AuthResponse = await apiRequest.post(
    API_Routes.AUTH.LOGIN,
    data,
  );
  const converted = JSON.stringify(loginResponse);
  localStorage.setItem("auth", converted);
  return loginResponse;
};
export const registerIntoApp = async (data: {
  email: string;
  name: string;
  password: string;
  confirmPassword: string;
}) => {
  const registerResponse: AuthResponse = await apiRequest.post(
    API_Routes.AUTH.REGISTER,
    data,
  );
  const converted = JSON.stringify(registerResponse);
  localStorage.setItem("auth", converted);
  return registerResponse;
};

export const meRequest = () => {
  return apiRequest.get(API_Routes.AUTH.ME);
};
