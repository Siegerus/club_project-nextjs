import type { Radio } from "@/shared/ui/select";

export const getDaysInMounth = (mounth: number, year: number): number => {
  return new Date(year, mounth, 0).getDate();
};

export const getMounthsRadios = (mounths: string[][]): Radio[] => {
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

export const getYearsRadios = (from: number, to: number): Radio[] => {
  const length = to - from + 1;
  const arr = Array.from({ length }, (_, i) => to - i);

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

export const getDayRadios = (nums: number): Radio[] => {
  const arr = Array.from({ length: nums }, (_, i) => i + 1);

  return arr.map((day) => {
    return {
      id: `account-settings-date-day-${day}`,
      name: "account-settings-date-day",
      label: `${day}`,
      value: `${day}`,
    };
  });
};
