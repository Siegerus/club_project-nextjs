import { AppRoute } from "@/shared/lib";

export const openButtonText = "Аккаунт";
export const exitButtonText = "Выйти";

export const openButtonIconPath = "/icons/nav-account-arrow.svg";

export type AccountMenuItem = {
  href: string;
  iconPath: string;
  text: string;
};

export const accountMenuItems: AccountMenuItem[] = [
  {
    href: AppRoute.Account,
    iconPath: "/icons/account-menu-user.svg",
    text: "Аккаунт",
  },
  {
    href: AppRoute.Balance,
    iconPath: "/icons/account-menu-wallet.svg",
    text: "Баланс притяжений",
  },
  {
    href: AppRoute.Security,
    iconPath: "/icons/account-menu-settings.svg",
    text: "Настройки",
  },
];

export const avatarPlaceholderPath = "/icons/user-avatar.svg";
