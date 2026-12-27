export const phoneFormatted = (phone: string): string => {
  if (!phone) {
    return "";
  }

  const digits = phone.replace(/\D/g, "");
  const normalized =
    digits.length === 11 && (digits.startsWith("7") || digits.startsWith("8"))
      ? digits.slice(1)
      : digits;

  if (normalized.length !== 10) {
    return phone;
  }

  const masked = normalized
    .split("")
    .map((item, i) => (i >= 0 && i < normalized.length - 4 ? "*" : item));

  const parts = [
    masked.slice(0, 3).join(""),
    masked.slice(3, 6).join(""),
    masked.slice(6, 8).join(""),
    masked.slice(8, 10).join(""),
  ];

  return `+7 ${parts[0]}-${parts[1]}-${parts[2]}-${parts[3]}`;
};
