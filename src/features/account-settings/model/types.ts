import { HTMLInputTypeAttribute } from "react";
import type { Radio } from "@/shared/ui/select";

export type AccountSettingsInputName =
  | "account-settings-name"
  | "account-settings-nickname"
  | "account-settings-gender"
  | "account-settings-couple-variant"
  | "account-settings-date-day"
  | "account-settings-date-mounth"
  | "account-settings-date-year";

export type AccountSettingsInput = {
  name: AccountSettingsInputName;
  id: string;
  type: HTMLInputTypeAttribute;
  label: string;
  placeholder: string;
  autoComplete: string;
};

export type AccountSettingsFormValues = {
  [K in AccountSettingsInputName]: string;
};

export type AccountSettingsRadio = Radio & {
  name: AccountSettingsInputName;
};

export type AccountSettingsDateRadio = {
  days: (num: number) => AccountSettingsRadio[];
  mounths: (mounths: string[][]) => AccountSettingsRadio[];
  years: (from: number, to: number) => AccountSettingsRadio[];
};
