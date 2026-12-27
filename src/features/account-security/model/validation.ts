import type { AccountSecurityContactType } from "./types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS_COUNT = 10;

export const normalizePhoneValue = (value: string): string =>
  value.replace(/\D/g, "").slice(0, PHONE_DIGITS_COUNT);

export const validateAccountSecurityContact = (
  type: AccountSecurityContactType,
  value: string,
): string => {
  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return type === "phone"
      ? "Введите номер телефона"
      : "Введите адрес электронной почты";
  }

  if (type === "phone") {
    const digits = normalizePhoneValue(trimmedValue);

    if (digits.length !== PHONE_DIGITS_COUNT) {
      return "Введите корректный номер телефона";
    }

    return "";
  }

  if (!EMAIL_PATTERN.test(trimmedValue)) {
    return "Введите корректный адрес электронной почты";
  }

  return "";
};
