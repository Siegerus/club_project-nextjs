"use client";

import { AnimatePresence } from "framer-motion";
import Image from "next/image";

import { useModal } from "@/shared/lib";
import { Button } from "@/shared/ui";
import AccountMenu from "./account-menu";

type OpenAccountMenuProps = {
  buttonClass?: string;
  accountMenuClass?: string;
};

const styles = {
  innerWrapper: "flex items-center justify-between w-full",
  buttonAvatar:
    "w-[24px] h-[24px] md:w-[40px] md:h-[40px] rounded-full bg-main-bg",
  buttonText: "hidden md:inline tracking-tight text-base lg:text-xl",
  buttonIcon: "hidden md:block w-[16px] h-[18px]",
};

const OpenAccountMenu = ({
  buttonClass,
  accountMenuClass,
}: OpenAccountMenuProps) => {
  const { isModalOpen, handleToggleModal, modalRootRef, toggleNodeRef } =
    useModal(false);

  const handleButtonClick = () => {
    handleToggleModal();
  };

  return (
    <>
      <Button
        className={buttonClass}
        onClick={handleButtonClick}
        ref={toggleNodeRef}
      >
        <div className={styles.innerWrapper}>
          <div className={styles.buttonAvatar}>
            <Image
              className="w-full h-full rounded-full"
              width={40}
              height={40}
              src="/"
              alt=""
            />
          </div>
          <span className={styles.buttonText}>Аккаунт</span>
          <div className={styles.buttonIcon}>
            <Image
              className="w-full h-full"
              width={16}
              height={18}
              src="/icons/nav-account-arrow.svg"
              alt=""
            />
          </div>
        </div>
      </Button>
      <AnimatePresence>
        {isModalOpen && (
          <AccountMenu
            wrapperClass={accountMenuClass}
            modalRootRef={modalRootRef}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default OpenAccountMenu;
