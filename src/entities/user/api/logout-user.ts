import type { AxiosInstance } from "axios";
import { APIRoute } from "@/shared/lib";

export const logoutUser = async (api: AxiosInstance) => {
  return await api.delete(APIRoute.Login);
};
