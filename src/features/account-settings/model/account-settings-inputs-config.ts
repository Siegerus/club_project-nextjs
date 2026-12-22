import type { Radio } from "@/shared/ui/select";
import { MOUNTHS } from "../lib";
import { AccountSettingsInputName, AccountSettingsInput } from "./types";

export type AccountSettingsRadio = Radio & {
  name: AccountSettingsInputName;
};

type DateField = "days" | "mounths" | "years";

export type AccountSettingsDateRadio = {
  [K in DateField]: AccountSettingsRadio[];
};
// Эквивалентная короткая форма через встроенный утилитарный тип:
// export type AccountSettingsDateRadio = Record<DateField, AccountSettingsRadio[]>;

export const accountSettingsSexRadios: AccountSettingsRadio[] = [
  {
    id: "account-settings-female",
    name: "account-settings-sex",
    label: "Девушка",
    value: "female",
  },
  {
    id: "account-settings-male",
    name: "account-settings-sex",
    label: "Парень",
    value: "male",
  },
];

export const accountSettingsVariantRadios: AccountSettingsRadio[] = [
  {
    id: "account-settings-couple",
    name: "account-settings-variant",
    label: "Мы пара",
    value: "couple",
  },
  {
    id: "account-settings-single",
    name: "account-settings-variant",
    label: "Я одиночка",
    value: "single",
  },
];

export const getDaysInMounth = (mounth: number, year: number): number => {
  const date = new Date(year, mounth, 0).getDate();

  return mounth && year ? date : 31;
};

// почему, если возвращать res, то есть ошибка, а нсли сразу return {}, то нет?
export const getMounthsRadios = (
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
export const getYearsRadios = (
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

export const getDayRadios = (nums: number): AccountSettingsRadio[] => {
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

// console.log(getYearsRadios(2020, 2026));
// console.log(getMounthsRadios(MOUNTHS));
// getDayRadios
export const accountSettingsDateRadios: AccountSettingsDateRadio = {
  days: [
    {
      id: "account-settings-date-day-1",
      name: "account-settings-date-day",
      label: "1",
      value: "1",
    },
    {
      id: "account-settings-date-day-2",
      name: "account-settings-date-day",
      label: "2",
      value: "2",
    },
    {
      id: "account-settings-date-day-3",
      name: "account-settings-date-day",
      label: "3",
      value: "3",
    },
  ],
  mounths: [
    {
      id: "account-settings-date-mounth-1",
      name: "account-settings-date-mounth",
      label: "Янв",
      value: "Январь",
    },
    {
      id: "account-settings-date-mounth-2",
      name: "account-settings-date-mounth",
      label: "Фев",
      value: "Февраль",
    },
    {
      id: "account-settings-date-mounth-3",
      name: "account-settings-date-mounth",
      label: "Мар",
      value: "Март",
    },
  ],
  years: [
    {
      id: "account-settings-date-year-2024",
      name: "account-settings-date-year",
      label: "2024",
      value: "2024",
    },
    {
      id: "account-settings-date-year-2025",
      name: "account-settings-date-year",
      label: "2025",
      value: "2025",
    },
    {
      id: "account-settings-date-year-2026",
      name: "account-settings-date-year",
      label: "2026",
      value: "2026",
    },
  ],
};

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
