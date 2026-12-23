"use client";

import Image from "next/image";

import { selectUserData } from "@/entities/user";
import { cn, useAppSelector } from "@/shared/lib";
import {
  accountConfirmationStatus,
  accountConfirmationTitle,
  accountSettingsArrowMiddlePath,
  accountSettingsCheckIconPath,
} from "../lib";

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

const AccountConfirmationCard = () => {
  const confirmationStatus = useAppSelector(selectUserData)?.confirmStatus;
  const isConfirmed = confirmationStatus ? "Подтверждён" : "Не подтверждён";

  return (
    <>
      <div className={styles.card}>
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
            <span className={styles.status}>{isConfirmed}</span>
          </div>
        </div>
        <Image
          className={styles.arrow}
          src={accountSettingsArrowMiddlePath}
          width={30}
          height={30}
          alt=""
        />
      </div>
    </>
  );
};

export default AccountConfirmationCard;
