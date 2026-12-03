"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/shared/lib";
import { Button } from "@/shared/ui";
import AccountMenu from "./account-menu";
type OpenAccountMenuProps = {
  buttonClass: string;
};

const styles = {
  accountInner: "",
  accountAvatar: "",
  buttonText: "",
  accountIcon: "",
};

const OpenAccountMenu = ({ buttonClass }: OpenAccountMenuProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleButtonClick = () => {
    setIsOpen((prevState) => !prevState);
  };

  return (
    <>
      <Button className={buttonClass} onClick={handleButtonClick}>
        <div className={styles.accountInner}>
          <div className={styles.accountAvatar}>
            <Image
              className="w-full h-full rounded-full"
              width={40}
              height={40}
              src="/"
              alt=""
            />
          </div>
          <span className={styles.buttonText}>Аккаунт</span>
          <div className={styles.accountIcon}>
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
      {isOpen && <AccountMenu />}
    </>
  );
};

export default OpenAccountMenu;
