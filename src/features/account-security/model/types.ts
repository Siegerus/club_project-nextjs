export type AccountSecurityContactType = "phone" | "email";

export type AccountSecurityContactFormValues = {
  phone: string;
  email: string;
};

export type AccountSecurityContactInputConfig = {
  name: keyof AccountSecurityFormValues;
  id: keyof AccountSecurityFormValues;
  type: "tel" | "email";
  label: string;
  placeholder: string;
  autoComplete: string;
  prefix?: string;
};

export type AccountSecurityModalConfig = {
  label: string;
  title: string;
  description: string;
  field: AccountSecurityContactInputConfig;
  rowValue: string;
  rowButtonText: string;
};

export type AccountSecurityFormValues = {
  "account-security-phone": string;
  "account-security-email": string;
};
