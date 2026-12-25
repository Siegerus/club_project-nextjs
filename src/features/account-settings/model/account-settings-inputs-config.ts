import type { AccountSettingsInput, AccountSettingsRadio } from "./types";

export const accountSettingsGenderRadios: AccountSettingsRadio[] = [
  {
    id: "account-settings-female",
    name: "account-settings-gender",
    label: "Девушка",
    value: "female",
  },
  {
    id: "account-settings-male",
    name: "account-settings-gender",
    label: "Парень",
    value: "male",
  },
];

export const accountSettingsVariantRadios: AccountSettingsRadio[] = [
  {
    id: "account-settings-couple",
    name: "account-settings-couple-variant",
    label: "Мы пара",
    value: "true",
  },
  {
    id: "account-settings-single",
    name: "account-settings-couple-variant",
    label: "Я одиночка",
    value: "false",
  },
];

export const accountSettingsInputsConfig: AccountSettingsInput[] = [
  {
    name: "account-settings-name",
    id: "account-settings-name",
    type: "text",
    label: "Ваше имя",
    placeholder: "Имя",
    autoComplete: "name",
  },
  {
    name: "account-settings-nickname",
    id: "account-settings-nickname",
    type: "text",
    label: "Никнейм",
    placeholder: "Придумайте никнейм",
    autoComplete: "name",
  },
];
export const buildMounthsRadios = (
  mounths: string[][],
): AccountSettingsRadio[] => {
  return mounths.map(([_, mounthName], i) => {
    const value = String(i + 1);
    const label = mounthName.split("").splice(0, 3).join("");
    return {
      id: `account-settings-date-mounth-${value}`,
      name: "account-settings-date-mounth",
      label,
      value,
    };
  });
};
export const buildYearsRadios = (
  from: number,
  to: number,
): AccountSettingsRadio[] => {
  const length = to - from + 1;
  const arr = Array.from({ length }, (_, i) => to - i); // по убыванию

  return arr.map((item) => {
    const year = String(item);
    return {
      id: `account-settings-date-year-${year}`,
      name: "account-settings-date-year",
      label: year,
      value: year,
    };
  });
};

export const buildDayRadios = (nums: number): AccountSettingsRadio[] => {
  const arr = Array.from({ length: nums }, (_, i) => i + 1);
  return arr.map((item) => {
    const day = String(item);
    return {
      id: `account-settings-date-day-${day}`,
      name: "account-settings-date-day",
      label: day,
      value: day,
    };
  });
};
