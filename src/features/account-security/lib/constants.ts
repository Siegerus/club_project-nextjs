export const accountSecurityArrowPath = "/icons/arrow-down.svg";
import type { UserData } from "@/entities/user";
import { phoneFormatted } from "./utils";

type AccountSecurityModalsConfig = {
  phoneModal: Record<string, string>;
  emailModal: Record<string, string>;
};

export const getAccountSecurityModalsConfig = (
  userData: UserData,
): AccountSecurityModalsConfig => {
  return {
    phoneModal: {
      label: "Телефон",
      title: "Новый номер телефона",
      description:
        "Введите новый номер телефона, который будет связан с вашим аккаунтом",
      type: "tel",
      prefix: "+7",
      placeholder: "Номер телефона",
      rowValue: phoneFormatted(userData?.phone) ?? "",
      rowButtonText: userData?.phone ? "Изменить" : "Добавить",
    },
    emailModal: {
      label: "Электронная почта",
      title: "Новая электронная почта",
      description:
        "Введите новую электронную почту, которая будет связана с аккаунтом",
      type: "email",
      prefix: "",
      placeholder: "Адрес почты",
      rowValue: userData?.email ?? "",
      rowButtonText: userData?.email ? "Изменить" : "Добавить",
    },
  };
};
