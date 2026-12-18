import { API_Routes } from "./api-routes";
import apiRequest from "./axios";
export type UserEntity = {
  id: number;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
  createdAt: string;
};
export const listUsersRequest = async () => {
  const listUsersResponse: UserEntity[] = await apiRequest.get(
    API_Routes.USERS.LIST,
    { params: {} },
  );

  return listUsersResponse;
};
