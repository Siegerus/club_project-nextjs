"use client";

import Image from "next/image";

import { selectUserData } from "@/entities/user";
import { cn, useAppSelector } from "@/shared/lib";
import {
  accountConfirmationTitle,
  accountSettingsArrowMiddlePath,
  accountSettingsCheckIconPath,
  confirmationText,
} from "../lib";

type AccountConfirmationCardProps = {
  buttonRef: React.RefObject<HTMLButtonElement | null>;
  onClick: () => void;
};

const styles = {
  card: cn(
    "flex items-start md:items-center justify-between gap-[20px]",
    "rounded-small bg-main-bg py-[20px] pr-[20px] pl-[16px] backdrop-blur-[12px]",
    "md:rounded-base md:p-[30px] cursor-pointer",
  ),
  info: "flex items-start gap-[20px]",
  icon: "h-[27px] w-[27px] shrink-0 md:h-[39px] md:w-[39px]",
  textBlock: "flex flex-col justify-start gap-[10px]",
  title: cn(
    "text-base text-left tracking-base md:tracking-none font-extrabold leading-middle text-white",
    "md:text-[32px] md:font-semibold md:leading-[0.8]",
  ),
  status:
    "text-sm md:text-xl font-medium leading-middle text-left text-white-70 ",
  arrow: "h-[30px] w-[30px] shrink-0",
};

const AccountConfirmationCard = ({
  onClick,
  buttonRef,
}: AccountConfirmationCardProps) => {
  const isConfirmed = useAppSelector(selectUserData)?.confirmStatus;
  const confirmationStatus = isConfirmed
    ? confirmationText.true
    : confirmationText.false;

  const handleButtonClick = () => {
    onClick();
  };

  return (
    <button
      ref={buttonRef}
      className={styles.card}
      type="button"
      onClick={handleButtonClick}
      aria-label="Открыть окно подтверждения личности"
      aria-haspopup="dialog"
    >
      <div className={styles.info}>
        <Image
          className={cn(styles.icon, "block md:hidden")}
          src={accountSettingsCheckIconPath.mobile}
          width={27}
          height={27}
          alt=""
        />
        <Image
          className={cn(styles.icon, "hidden md:block")}
          src={accountSettingsCheckIconPath.desktop}
          width={39}
          height={39}
          alt=""
        />
        <div className={styles.textBlock}>
          <span className={styles.title}>{accountConfirmationTitle}</span>
          <span className={styles.status}>{confirmationStatus}</span>
        </div>
      </div>
      <Image
        className={styles.arrow}
        src={accountSettingsArrowMiddlePath}
        width={30}
        height={30}
        alt=""
      />
    </button>
  );
};

export default AccountConfirmationCard;
