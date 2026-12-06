import type { AxiosInstance } from "axios";
import { APIRoute } from "@/shared/lib";
import { UserData, AuthData } from "../model";

type Request = "post" | "get";

export const fetchUserData = async (
  api: AxiosInstance,
  request: Request = "post",
  authData?: AuthData,
): Promise<UserData> => {
  if (request === "get") {
    const { data } = await api.get<UserData>(APIRoute.Login);
    return data;
  }

  const { data } = await api.post<UserData>(APIRoute.Login, authData);
  return data;
};
