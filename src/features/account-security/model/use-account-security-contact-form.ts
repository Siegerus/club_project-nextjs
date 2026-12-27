import { useState, type ChangeEvent, type FormEvent } from "react";

import type { AccountSecurityContactType } from "./types";
import {
  normalizePhoneValue,
  validateAccountSecurityContact,
} from "./validation";

type UseAccountSecurityContactFormParams = {
  type: AccountSecurityContactType;
  onSuccess?: () => void;
};

type RequestAccountSecurityCodeParams = {
  type: AccountSecurityContactType;
  value: string;
};

export const requestAccountSecurityCode = async ({
  type,
  value,
}: RequestAccountSecurityCodeParams): Promise<void> => {
  // TODO: заменить на вызов API-метода смены контакта/запроса кода подтверждения.
  void type;
  void value;
};

export const useAccountSecurityContactForm = ({
  type,
  onSuccess,
}: UseAccountSecurityContactFormParams) => {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const nextValue =
      type === "phone" ? normalizePhoneValue(e.target.value) : e.target.value;

    setValue(nextValue);

    if (error) {
      setError("");
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationError = validateAccountSecurityContact(type, value);

    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const normalizedValue =
        type === "phone" ? normalizePhoneValue(value) : value.trim();

      await requestAccountSecurityCode({ type, value: normalizedValue });
      setValue("");
      onSuccess?.();
    } catch {
      setError("Не удалось отправить код. Попробуйте ещё раз.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isSubmitDisabled =
    isSubmitting || Boolean(validateAccountSecurityContact(type, value));

  return {
    value,
    error,
    isSubmitting,
    isSubmitDisabled,
    handleChange,
    handleSubmit,
  };
};
