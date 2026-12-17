import type { Radio } from "@/shared/ui/select";

export const accountSettingsSexRadios: Radio[] = [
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

export type AccountSettingsRadios = Radio;
