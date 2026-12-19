import { AppRoute } from "@/shared/lib";

export type AccountNavItem = {
  iconPath: string;
  text: string;
  path: string;
  isActive: boolean;
};

export const accountNavs: AccountNavItem[] = [
  {
    iconPath: "/icons/account-menu-user.svg",
    text: "Аккаунт",
    path: AppRoute.Account,
    isActive: true,
  },
  {
    iconPath: "/icons/account-menu-security.svg",
    text: "Безопасность",
    path: AppRoute.Security,
    isActive: false,
  },
  {
    iconPath: "/icons/account-menu-wallet.svg",
    text: "Баланс",
    path: AppRoute.Balance,
    isActive: false,
  },
  {
    iconPath: "/icons/account-menu-ticket.svg",
    text: "Мои покупки",
    path: AppRoute.Purchases,
    isActive: false,
  },
];

export const accountHelpTitle = "Онлайн-помощь";

export const accountHelpArrowIconPath = "/icons/arrow-down.svg";
