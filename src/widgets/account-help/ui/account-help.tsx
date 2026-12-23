"use client";

import Image from "next/image";
import { useState } from "react";

import { accountHelpItems } from "@/entities/company";
import { cn } from "@/shared/lib";
import { accountHelpArrowIconPath, accountHelpTitle } from "../lib";

const styles = {
  root: cn(
    "flex w-full xl:w-[22%] flex-col gap-[20px]",
    "p-[20px] 2xl:p-[25px] 3xl:p-[30px] mt-[10px] md:mt-[20px] xl:mt-0",
    "rounded-small xl:rounded-base backdrop-blur-[12px] bg-main-bg ",
  ),
  button: cn(
    "flex items-center justify-between gap-[20px]",
    "border-b-2 border-white/20 pb-[10px]",
    "cursor-pointer",
  ),
  title:
    "text-sm font-extrabold leading-middle text-white md:text-xl xl:text-lg 3xl:text-xl",
  arrow: "h-[24px] w-[24px] shrink-0 duration-base",
  contactList: "flex items-center",
  contactItem: "h-0 overflow-hidden opacity-0 duration-base",
  contactIcon: "h-[24px] w-[24px] shrink-0",
  contactText:
    "text-sm leading-middle text-white md:text-base lg:text-xl xl:text-lg 3xl:text-xl",
};

export const AccountHelp = () => {
  const [isListVisible, setIsListVisible] = useState<boolean>(true);

  const handleButtonClick = () => {
    setIsListVisible((prevState) => !prevState);
  };

  const helpItems = accountHelpItems.length ? accountHelpItems : [];

  return (
    <section className={styles.root} aria-label={accountHelpTitle}>
      <button className={styles.button} onClick={handleButtonClick}>
        <h2 className={styles.title}>{accountHelpTitle}</h2>
        <Image
          className={cn(styles.arrow, isListVisible && "rotate-x-180")}
          src={accountHelpArrowIconPath}
          width={24}
          height={24}
          alt=""
        />
      </button>
      <ul className={styles.contactList}>
        {helpItems.map((item, i) => {
          const keyValue = `${item.label}-${i}`;
          return (
            <li
              key={keyValue}
              className={cn(
                styles.contactItem,
                isListVisible && "max-h-[unset] h-auto opacity-[1]",
              )}
            >
              <a
                className="flex items-center gap-[12px]"
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  className={styles.contactIcon}
                  src={item.iconPath}
                  width={24}
                  height={24}
                  alt=""
                />
                <span className={styles.contactText}>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
