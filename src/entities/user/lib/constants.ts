import type { UserData } from "../model";

export const emptyUserData: UserData = {
  id: 0,
  token: "",
  email: "",
  name: "",
  nickName: "",
  birthday: { day: "", mounth: "", year: "" },
  phone: "",
  isCouple: false,
  avatar: "",
  balance: 0,
  confirmStatus: false,
};
