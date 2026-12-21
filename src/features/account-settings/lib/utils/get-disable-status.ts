export const getDisableStatus = <T extends Record<string, string>>(
  values: T,
  isCouple: boolean,
  sexFieldName: string,
  disabledSexValue: string,
) => {
  const isFieldEmpty = Object.entries(values).some(([key, value]) => {
    if (key === sexFieldName) {
      if (isCouple) return false;
      return value === disabledSexValue || value.trim().length === 0;
    }
    return value.trim().length === 0;
  });
  return isFieldEmpty;
};
