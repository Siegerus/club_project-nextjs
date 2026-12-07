import type { AxiosInstance } from "axios";
import { APIRoute } from "@/shared/lib";
import type { UserData, AuthData } from "../model";

export const sendLoginData = async (
  api: AxiosInstance,
  authData: AuthData,
): Promise<UserData> => {
  const { data } = await api.post<UserData>(APIRoute.Login, authData);
  return data;
};
