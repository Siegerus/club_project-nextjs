export const getDaysInMounth = (mounth: number, year: number): number => {
  return new Date(year, mounth, 0).getDate();
};
