import type { AccountSettingsFormValues } from "../../model";

export const getDisableStatus = (
  values: AccountSettingsFormValues,
  isCouple: boolean,
) => {
  const isFieldEmpty = Object.entries(values).some(([key, value]) => {
    if (key === "account-settings-sex") {
      if (isCouple) return false;
      return value === "disabled" || value.trim().length === 0;
    }
    return value.trim().length === 0;
  });
  return isFieldEmpty;
};
