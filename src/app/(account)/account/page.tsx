import { permanentRedirect } from "next/navigation";
import { AppRoute } from "@/shared/lib";

const AccontPage = () => {
  permanentRedirect(AppRoute.Account);
};

export default AccontPage;
