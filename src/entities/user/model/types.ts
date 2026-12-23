export type UserData = {
  id: number;
  token: string;
  email: string;
  name: string;
  avatar: string;
  balance: number;
  confirmStatus: boolean;
};

export type AuthData = {
  email: string;
  password: string;
};
