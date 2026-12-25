import { AppRoute } from "@/shared/lib";

export type AccountNavItem = {
  iconPath: string;
  text: string;
  path: string;
};

export const accountNavs: AccountNavItem[] = [
  {
    iconPath: "/icons/account-menu-user.svg",
    text: "Аккаунт",
    path: AppRoute.Account,
  },
  {
    iconPath: "/icons/account-menu-security.svg",
    text: "Безопасность",
    path: AppRoute.Security,
  },
  {
    iconPath: "/icons/account-menu-wallet.svg",
    text: "Баланс",
    path: AppRoute.Balance,
  },
  {
    iconPath: "/icons/account-menu-ticket.svg",
    text: "Мои покупки",
    path: AppRoute.Purchases,
  },
];
