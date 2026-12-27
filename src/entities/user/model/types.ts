type BirthdayDate = {
  day: string;
  mounth: string;
  year: string;
};

type Gender = "male" | "female";

export type UserData = {
  id: number;
  token: string;
  email: string;
  name: string;
  nickName: string;
  birthday: BirthdayDate;
  phone: string;
  gender?: Gender;
  isCouple: boolean;
  avatar: string;
  balance: number;
  confirmStatus: boolean;
};

export type AuthData = {
  email: string;
  password: string;
};
