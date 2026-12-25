import { ChangeEvent, SubmitEvent, useState } from "react";

import { useCurrentUser } from "@/entities/user";
import { LoadingStatus } from "@/shared/lib";

import {
  DISABLED_GENDER_VALUE,
  MOUNTHS,
  avatarPlaceholderPath,
  getDaysInMounth,
  getDisableStatus,
  rangeDateYears,
} from "../lib";
import {
  buildDayRadios,
  buildMounthsRadios,
  buildYearsRadios,
} from "./account-settings-inputs-config";
import { initialFormValues } from "./initial-form-values";
import { mapUserToAccountSettingsFormValues } from "./map-user-to-account-settings-form-values";
import { normalizeAccountSettingsValues } from "./normalize-account-settings-values";
import type { AccountSettingsFormValues } from "./types";

export const useAccountSettingsForm = () => {
  const { userData, loadingStatus } = useCurrentUser();
  const [formValues, setFormValues] =
    useState<AccountSettingsFormValues>(initialFormValues);
  const [prevUserData, setPrevUserData] = useState<typeof userData>(null);

  const userDataMapedValues = mapUserToAccountSettingsFormValues(userData);

  if (
    loadingStatus === LoadingStatus.Success &&
    userData &&
    prevUserData !== userData
  ) {
    setPrevUserData(userData);
    setFormValues(userDataMapedValues);
  }

  const isCoupleVariant =
    formValues["account-settings-couple-variant"] === "true";

  const daysInMounth = getDaysInMounth(
    Number(formValues["account-settings-date-mounth"]),
    Number(formValues["account-settings-date-year"]),
  );

  const dateObject = {
    days: buildDayRadios(daysInMounth),
    mounths: buildMounthsRadios(MOUNTHS),
    years: buildYearsRadios(rangeDateYears.from, rangeDateYears.to),
  };
  const dateRadios = Object.entries(dateObject);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormValues((prevState) =>
      normalizeAccountSettingsValues({ name, value, prevState }),
    );
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(formValues);
  };

  const isButtonDisabled = getDisableStatus<AccountSettingsFormValues>(
    formValues,
    isCoupleVariant,
    "account-settings-gender",
    DISABLED_GENDER_VALUE,
  );

  const userName = userData?.name ?? "";
  const userEmail = userData?.email ?? "";
  const avatarIcon = userData?.avatar ?? avatarPlaceholderPath;

  return {
    dateRadios,
    formValues,
    handleInputChange,
    handleSubmit,
    isButtonDisabled,
    isCoupleVariant,
    userName,
    userEmail,
    avatarIcon,
  };
};
