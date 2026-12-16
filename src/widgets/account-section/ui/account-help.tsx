import Image from "next/image";

import { cn } from "@/shared/lib";
import {
  accountHelpArrowIconPath,
  accountHelpContact,
  accountHelpTitle,
} from "../lib";

const styles = {
  root: cn(
    "flex w-full lg:w-[22%] flex-col gap-[20px]",
    "rounded-small bg-main-bg p-[20px] backdrop-blur-[12px]",
    "lg:rounded-base lg:p-[30px]",
  ),
  header: cn(
    "flex items-center justify-between gap-[20px]",
    "border-b-2 border-white/20 pb-[10px]",
  ),
  title: "text-sm font-extrabold leading-middle text-white md:text-xl",
  arrow: "h-[24px] w-[24px] shrink-0",
  contact: "flex items-center gap-[12px]",
  contactIcon: "h-[24px] w-[24px] shrink-0",
  contactText: "text-sm leading-middle text-white md:text-base lg:text-xl",
};

const AccountHelp = () => {
  return (
    <section className={styles.root} aria-label={accountHelpTitle}>
      <div className={styles.header}>
        <h2 className={styles.title}>{accountHelpTitle}</h2>
        <Image
          className={styles.arrow}
          src={accountHelpArrowIconPath}
          width={24}
          height={24}
          alt=""
        />
      </div>
      <div className={styles.contact}>
        <Image
          className={styles.contactIcon}
          src={accountHelpContact.iconPath}
          width={24}
          height={24}
          alt=""
        />
        <span className={styles.contactText}>{accountHelpContact.text}</span>
      </div>
    </section>
  );
};

export default AccountHelp;
