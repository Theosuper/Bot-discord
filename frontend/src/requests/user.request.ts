import { API_Routes } from "./api-routes";
import apiRequest from "./axios";

export const listUsersRequest = async () => {
  const listUsersResponse = await apiRequest.get(API_Routes.USERS.LIST, {
    params: {},
  });
  return listUsersResponse;
};
