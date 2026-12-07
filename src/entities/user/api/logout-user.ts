import type { AxiosInstance } from "axios";
import { APIRoute } from "@/shared/lib";

export const logoutUser = async (api: AxiosInstance) => {
  await api.delete(APIRoute.Login);
};
