"use client";

import { AnimatePresence } from "framer-motion";
import Image from "next/image";

import { useCurrentUser } from "@/entities/user";
import { useModal, cn, LoadingStatus } from "@/shared/lib";
import { avatarPlaceholderPath } from "@/shared/lib";
import { Button } from "@/shared/ui";
import { openButtonText, openButtonIconPath } from "../lib";
import AccountMenu from "./account-menu";
import AccountMenuSkeleton from "./account-menu-skeleton";

type OpenAccountMenuProps = {
  buttonClass?: string;
  accountMenuClass?: string;
};

const styles = {
  innerWrapper: "flex items-center justify-between w-full",
  buttonAvatar:
    "w-[24px] h-[24px] md:w-[40px] md:h-[40px] rounded-full bg-main-bg",
  buttonText: "hidden md:inline tracking-tight text-base lg:text-xl",
  buttonIcon: "hidden md:block w-[16px] h-[18px] duration-base",
};

const OpenAccountMenu = ({
  buttonClass,
  accountMenuClass,
}: OpenAccountMenuProps) => {
  const {
    isModalOpen,
    handleToggleModal,
    handleCloseModal,
    modalRootRef,
    toggleNodeRef,
  } = useModal<HTMLDivElement>(false);
  const { userData, loadingStatus, logout, authStatus } = useCurrentUser();

  const avatarIcon = userData?.avatar || avatarPlaceholderPath;

  const handleButtonClick = () => {
    handleToggleModal();
  };

  return (
    <>
      <Button
        className={buttonClass}
        onClick={handleButtonClick}
        ref={toggleNodeRef}
        aria-label={
          isModalOpen ? "Закрыть меню аккаунта" : "Открыть меню аккаунта"
        }
        aria-haspopup="dialog"
        aria-expanded={isModalOpen}
      >
        <div className={styles.innerWrapper}>
          <div className={styles.buttonAvatar}>
            <Image
              className="w-full h-full rounded-full"
              width={40}
              height={40}
              src={avatarIcon}
              alt=""
            />
          </div>
          <span className={styles.buttonText}>{openButtonText}</span>
          <div className={cn(styles.buttonIcon, isModalOpen && "rotate-x-180")}>
            <Image
              className="w-full h-full"
              width={16}
              height={18}
              src={openButtonIconPath}
              alt=""
            />
          </div>
        </div>
      </Button>
      <AnimatePresence>
        {isModalOpen && userData && loadingStatus === LoadingStatus.Success && (
          <AccountMenu
            userAvatar={avatarIcon}
            userData={userData}
            logout={logout}
            loadingStatus={loadingStatus}
            authStatus={authStatus}
            onClose={handleCloseModal}
            wrapperClass={accountMenuClass}
            modalRootRef={modalRootRef}
            key="account-menu"
          />
        )}
        {isModalOpen &&
          !(userData && loadingStatus === LoadingStatus.Success) && (
            <AccountMenuSkeleton
              status={loadingStatus}
              wrapperClass={accountMenuClass}
              modalRootRef={modalRootRef}
              key="account-menu-skeleton"
            />
          )}
      </AnimatePresence>
    </>
  );
};

export default OpenAccountMenu;
