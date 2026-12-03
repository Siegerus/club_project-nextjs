"use client";

import Image from "next/image";
import { useState } from "react";

import { Button } from "@/shared/ui";
import AccountMenu from "./account-menu";

type OpenAccountMenuProps = {
  buttonClass?: string;
  accountMenuClass?: string;
};

const styles = {
  innerWrapper: "flex items-center justify-between w-full",
  buttonAvatar: "w-[40px] h-[40px]  rounded-full bg-main-bg",
  buttonText: "tracking-tight text-xl",
  buttonIcon: "w-[16px] h-[18px]",
};

const OpenAccountMenu = ({
  buttonClass,
  accountMenuClass,
}: OpenAccountMenuProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleButtonClick = () => {
    setIsOpen((prevState) => !prevState);
  };

  return (
    <>
      <Button className={buttonClass} onClick={handleButtonClick}>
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
      {isOpen && <AccountMenu wrapperClass={accountMenuClass} />}
    </>
  );
};

export default OpenAccountMenu;
