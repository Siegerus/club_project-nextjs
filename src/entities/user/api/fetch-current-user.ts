import type { AxiosInstance } from "axios";
import { APIRoute } from "@/shared/lib";
import { type UserData } from "../model";

export const fetchCurrenttUser = async (
  api: AxiosInstance,
): Promise<UserData> => {
  const { data } = await api.get<UserData>(APIRoute.Login);
  return data;
};
