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
// export type VariantType = "couple" | "single";

// export type AccountSettingsFormValues = {
//   "account-settings-name": string;
//   "account-settings-nickname": string;
//   "account-settings-sex": string;
//   "account-settings-variant": string;
//   "account-settings-date-day": string;
//   "account-settings-date-mounth": string;
//   "account-settings-date-year": string;
// };
