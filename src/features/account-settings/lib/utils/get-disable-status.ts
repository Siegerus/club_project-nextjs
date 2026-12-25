export const getDisableStatus = <T extends Record<string, string>>(
  values: T,
  isCouple: boolean,
  genderFieldName: string,
  disabledGenderValue: string,
) => {
  const isFieldEmpty = Object.entries(values).some(([key, value]) => {
    if (key === genderFieldName) {
      if (isCouple) return false;
      return value === disabledGenderValue || value.trim().length === 0;
    }
    return value.trim().length === 0;
  });
  return isFieldEmpty;
};
