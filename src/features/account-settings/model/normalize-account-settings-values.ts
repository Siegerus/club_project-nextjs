import { DISABLED_GENDER_VALUE, getDaysInMounth } from "../lib";
import type { AccountSettingsFormValues } from "./types";

type NormalizeAccountSettingsValuesParams = {
  name: string;
  value: string;
  prevState: AccountSettingsFormValues;
};

export const normalizeAccountSettingsValues = ({
  name,
  value,
  prevState,
}: NormalizeAccountSettingsValuesParams): AccountSettingsFormValues => {
  const nextState: AccountSettingsFormValues = {
    ...prevState,
    [name]: value,
  };

  if (name === "account-settings-couple-variant") {
    nextState["account-settings-gender"] =
      value === "true"
        ? DISABLED_GENDER_VALUE
        : prevState["account-settings-gender"];
  }

  if (
    name === "account-settings-date-mounth" ||
    name === "account-settings-date-day" ||
    name === "account-settings-date-year"
  ) {
    const maxDay = getDaysInMounth(
      Number(nextState["account-settings-date-mounth"]),
      Number(nextState["account-settings-date-year"]),
    );

    if (Number(nextState["account-settings-date-day"]) > maxDay) {
      nextState["account-settings-date-day"] = String(maxDay);
    }
  }

  return nextState;
};
