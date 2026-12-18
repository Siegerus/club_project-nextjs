import type { Radio } from "@/shared/ui/select";

export type AccountSettingsRadio = Radio;

// type DateField = "days" | "mounths" | "years";

// type DateField = {
//   days: string;
//   mounths: string;
//   years: string;
// };

// export type AccountSettingsDateRadio = {
//   [key: DateField]: AccountSettingsSexRadio[];
// };

export type AccountSettingsDateRadio = {
  days: AccountSettingsRadio[];
  mounths: AccountSettingsRadio[];
  years: AccountSettingsRadio[];
};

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
      label: "январь",
      value: "январь",
    },
    {
      id: "account-settings-date-mounth-2",
      name: "account-settings-date-mounth",
      label: "февраль",
      value: "февраль",
    },
    {
      id: "account-settings-date-mounth-3",
      name: "account-settings-date-mounth",
      label: "март",
      value: "март",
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
