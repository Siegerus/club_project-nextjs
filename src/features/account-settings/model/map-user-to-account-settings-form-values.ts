import type { UserData } from "@/entities/user";

import { initialFormValues } from "./initial-form-values";
import type { AccountSettingsFormValues } from "./types";

export const mapUserToAccountSettingsFormValues = (
  userData: UserData | null,
): AccountSettingsFormValues => {
  if (!userData) {
    return initialFormValues;
  }

  return {
    "account-settings-name":
      userData.name || initialFormValues["account-settings-name"],
    "account-settings-nickname":
      userData.nickName || initialFormValues["account-settings-nickname"],
    "account-settings-gender":
      userData.gender ?? initialFormValues["account-settings-gender"],
    "account-settings-couple-variant": String(userData.isCouple),
    "account-settings-date-day":
      userData.birthday?.day ?? initialFormValues["account-settings-date-day"],
    "account-settings-date-mounth":
      userData.birthday?.mounth ??
      initialFormValues["account-settings-date-mounth"],
    "account-settings-date-year":
      userData.birthday?.year ??
      initialFormValues["account-settings-date-year"],
  };
};
