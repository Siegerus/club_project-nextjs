import type {
  AccountSecurityContactInputConfig,
  AccountSecurityContactType,
} from "./types";

export const accountSecurityContactInputsConfig: Record<
  AccountSecurityContactType,
  AccountSecurityContactInputConfig
> = {
  phone: {
    name: "account-security-phone",
    id: "account-security-phone",
    type: "tel",
    label: "Новый номер телефона",
    placeholder: "999 000-00-00",
    autoComplete: "tel",
    prefix: "+7",
  },
  email: {
    name: "account-security-email",
    id: "account-security-email",
    type: "email",
    label: "Электронная почта",
    placeholder: "example@mail.ru",
    autoComplete: "email",
  },
};

export const getAccountSecurityInputConfig = (
  type: AccountSecurityContactType,
) => accountSecurityContactInputsConfig[type];
