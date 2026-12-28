import type { ReactNode, RefObject } from "react";

import type { UserData } from "@/entities/user";

import type { AccountSecurityContactType } from "../model";
import { phoneFormatted } from "./utils";

export const accountSecurityArrowPath = "/icons/arrow-down-middle.svg";

export const accountSecurityyDetails = {
  title: "Данные аккаунта",
  subTitle: "Видны только вам",
};

export const accountSecurityLoginMethodsTitle = "Способы входа";
export const AccountSecurityModalButtonText = "Получить код";

export type MethodId = "passMethod";

type AccountSecurityMethod = {
  id: MethodId;
  name: string;
  info: string;
};

export const accountSecurityMethodsConfig: AccountSecurityMethod[] = [
  { id: "passMethod", name: "Пароль", info: "обновлён 8 месяцев назад" },
];

export type MethodNode = Record<MethodId, ReactNode>;

type PasswordAction = (props: {
  onClose: () => void;
  modalRootRef: RefObject<HTMLDivElement | null>;
}) => ReactNode;

type CreateMethodNodesParams = {
  onClose: () => void;
  modalRootRef: RefObject<HTMLDivElement | null>;
};

export const createMethodNodes = (
  passwordAction: PasswordAction | undefined,
  params: CreateMethodNodesParams,
): MethodNode => ({
  passMethod: passwordAction ? passwordAction(params) : null,
});

export const getMethodNode = (methodNodes: MethodNode, methodId: MethodId) => {
  return methodNodes[methodId];
};

export type AccountSecurityModalItem = {
  contactType: AccountSecurityContactType;
  rowLabel: string;
  title: string;
  description: string;
  placeholder: string;
  rowValue: string;
  rowButtonText: string;
};

export const getAccountSecurityModalsConfig = (
  userData: UserData,
): AccountSecurityModalItem[] => [
  {
    contactType: "phone",
    rowLabel: "Телефон",
    title: "Новый номер телефона",
    description:
      "Введите новый номер телефона, который будет связан с вашим аккаунтом",
    placeholder: "Номер телефона",
    rowValue: userData?.phone ? phoneFormatted(userData.phone) : "",
    rowButtonText: userData?.phone ? "Изменить" : "Добавить",
  },
  {
    contactType: "email",
    rowLabel: "Электронная почта",
    title: "Новая электронная почта",
    description:
      "Введите новую электронную почту, которая будет связана с аккаунтом",
    placeholder: "Адрес почты",
    rowValue: userData?.email ?? "",
    rowButtonText: userData?.email ? "Изменить" : "Добавить",
  },
];
