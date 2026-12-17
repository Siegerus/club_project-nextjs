import Image from "next/image";

import { cn } from "@/shared/lib";
import {
  accountConfirmationStatus,
  accountConfirmationTitle,
  accountSettingsArrowIconPath,
  accountSettingsCheckIconPath,
} from "../lib";

const styles = {
  card: cn(
    "flex items-center justify-between gap-[20px]",
    "rounded-small bg-main-bg py-[20px] pr-[20px] pl-[16px] backdrop-blur-[12px]",
    "md:rounded-base md:p-[30px]",
  ),
  info: "flex items-center gap-[20px]",
  icon: "h-[30px] w-[30px] shrink-0 md:h-[44px] md:w-[44px]",
  textBlock: "flex flex-col gap-[10px]",
  title: cn(
    "text-base font-extrabold leading-middle text-white",
    "md:text-[32px] md:font-semibold md:leading-[0.8]",
  ),
  status:
    "text-sm font-medium leading-middle text-white-70 md:text-base xl:text-xl",
  arrow: "h-[30px] w-[30px] shrink-0 rotate-180",
};

const AccountConfirmationCard = () => {
  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <Image
          className={styles.icon}
          src={accountSettingsCheckIconPath}
          width={44}
          height={44}
          alt=""
        />
        <div className={styles.textBlock}>
          <span className={styles.title}>{accountConfirmationTitle}</span>
          <span className={styles.status}>{accountConfirmationStatus}</span>
        </div>
      </div>
      <Image
        className={styles.arrow}
        src={accountSettingsArrowIconPath}
        width={30}
        height={30}
        alt=""
      />
    </div>
  );
};

export default AccountConfirmationCard;
