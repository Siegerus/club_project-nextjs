import type {
  AccountSecurityFormValues,
  AccountSecurityContactType,
} from "./types";

export const initialFormValues: Record<
  AccountSecurityContactType,
  Partial<AccountSecurityFormValues>
> = {
  phone: {
    "account-security-phone": "",
  },
  email: {
    "account-security-email": "",
  },
};

export const getInitialFormValues = (type: AccountSecurityContactType) => {
  return initialFormValues[type];
};
