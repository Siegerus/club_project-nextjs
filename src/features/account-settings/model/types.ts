export type AccountSettingsInputName =
  | "account-settings-name"
  | "account-settings-nickname"
  | "account-settings-sex"
  | "account-settings-variant"
  | "account-settings-date-day"
  | "account-settings-date-mounth"
  | "account-settings-date-year";

export type AccountSettingsFormValues = {
  [K in AccountSettingsInputName]: string;
};
