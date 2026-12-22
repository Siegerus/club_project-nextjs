"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { RefObject } from "react";

import type { UserData } from "@/entities/user";
import { cn, LoadingStatus, AuthStatus, AppRoute } from "@/shared/lib";
import { accounLink, balanceLink, settingLink, exitButtonText } from "../lib";

type AccountMenuProps = {
  userAvatar: string;
  userData: UserData;
  loadingStatus: (typeof LoadingStatus)[keyof typeof LoadingStatus];
  authStatus: (typeof AuthStatus)[keyof typeof AuthStatus];
  logout: () => void;
  onClose: () => void;
  wrapperClass?: string;
  modalRootRef: RefObject<HTMLDivElement | null>;
};

const styles = {
  root: cn(
    "flex w-full md:w-[407px] max-w-[calc(100vw_-_40px)] flex-col gap-[40px] md:gap-10",
    "rounded-small md:rounded-base bg-main-bg p-5",
    "backdrop-blur-[72px]",
  ),
  info: cn("flex items-center gap-[14px]", "pb-5 border-b-2 border-white/10"),
  avatar: "w-10 h-10 shrink-0 rounded-full object-cover",
  userInfo: "flex flex-col justify-center",
  userName: "text-lg xl:text-xl leading-main text-white",
  userEmail: "text-lg xl:text-xl leading-main text-white-70",
  menu: "flex flex-col gap-[30px]",
  menuItem: "flex items-center gap-3 text-white",
  menuItemBetween: "flex items-center justify-between gap-3 text-white",
  menuItemGroup: "flex items-center gap-3",
  icon: "w-6 h-6 shrink-0",
  menuText: "text-lg xl:text-xl leading-large",
  balance: "text-lg xl:text-xl leading-large text-white-70",
  logout: cn(
    "flex items-center justify-center w-full",
    "px-5 md:px-[50px] pt-[14px] pb-[16px]",
    "rounded-full border-[1.5px] border-white bg-transparent",
    "text-lg xl:text-xl font-semibold leading-main tracking-base text-white",
    "cursor-pointer duration-[400ms] button-interactive_blank",
  ),
};

const AccountMenu = ({
  userAvatar,
  userData,
  authStatus,
  logout,
  onClose,
  wrapperClass,
  modalRootRef,
}: AccountMenuProps) => {
  const { balance, email, name } = userData;

  const handleButtonClick = () => {
    logout();
  };

  const handleLinkClick = () => {
    onClose();
  };

  const isDisabled = authStatus === AuthStatus.Unknown;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      ref={modalRootRef}
      className={cn(styles.root, wrapperClass)}
      role="dialog"
      aria-label="Меню аккаунта"
      aria-modal="true"
      tabIndex={-1}
    >
      <div className={styles.info}>
        <Image
          className={styles.avatar}
          src={userAvatar}
          width={40}
          height={40}
          alt="Аватар пользователя"
        />
        <div className={styles.userInfo}>
          <span className={styles.userName}>{name}</span>
          <span className={styles.userEmail}>{email}</span>
        </div>
      </div>
      <nav aria-label="Разделы аккаунта">
        <ul className={styles.menu}>
          <li>
            <Link
              className={styles.menuItem}
              href={AppRoute.Account}
              onClick={handleLinkClick}
            >
              <Image
                className={styles.icon}
                src={accounLink.iconPath}
                width={24}
                height={24}
                alt=""
              />
              <span className={styles.menuText}>{accounLink.text}</span>
            </Link>
          </li>
          <li>
            <Link
              className={styles.menuItemBetween}
              href={AppRoute.Balance}
              onClick={handleLinkClick}
            >
              <span className={styles.menuItemGroup}>
                <Image
                  className={styles.icon}
                  src={balanceLink.iconPath}
                  width={24}
                  height={24}
                  alt=""
                />
                <span className={styles.menuText}>{balanceLink.text}</span>
              </span>
              <span className={styles.balance}>{balance}</span>
            </Link>
          </li>
          <li>
            <Link
              className={styles.menuItem}
              href={AppRoute.Security}
              onClick={handleLinkClick}
            >
              <Image
                className={styles.icon}
                src={settingLink.iconPath}
                width={24}
                height={24}
                alt=""
              />
              <span className={styles.menuText}>{settingLink.text}</span>
            </Link>
          </li>
        </ul>
      </nav>
      <button
        className={styles.logout}
        onClick={handleButtonClick}
        type="button"
        disabled={isDisabled}
      >
        {exitButtonText}
      </button>
    </motion.div>
  );
};

export default AccountMenu;
