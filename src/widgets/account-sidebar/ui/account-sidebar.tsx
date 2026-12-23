"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/shared/lib";
import { accountNavs } from "../lib";

const styles = {
  root: cn(
    "w-full bg-main-bg p-[20px] 2xl:p-[25px] 3xl:p-[30px] backdrop-blur-[12px]",
    "h-[60px] md:h-[62px] lg:h-auto xl:w-[22%]",
    "overflow-x-scroll md:overflow-x-auto rounded-full xl:rounded-base ",
  ),
  list: cn(
    "flex h-full min-w-[496px] md:min-w-[unset] flex-row items-center justify-between lg:gap-[30px]",
    "lg:h-auto xl:flex-col xl:items-start xl:gap-[20px]",
  ),
  item: cn(
    "flex shrink-0 items-center gap-[12px]",
    "text-sm leading-middle font-medium text-white-70",
    "duration-base transition-colors hover:text-white",
    "md:text-base lg:text-xl xl:text-lg 3xl:text-xl",
  ),
  activeItem: "font-extrabold text-white",
  icon: "h-[20px] w-[20px] shrink-0",
};

export const AccountSidebar = () => {
  const pathname = usePathname();

  return (
    <nav className={styles.root} aria-label="Разделы аккаунта">
      <ul className={styles.list}>
        {accountNavs.map((item) => {
          const isActive = pathname === item.path;

          return (
            <li key={item.path}>
              <Link
                href={item.path}
                className={cn(styles.item, isActive && styles.activeItem)}
                aria-current={isActive ? "page" : undefined}
              >
                <Image
                  className={styles.icon}
                  src={item.iconPath}
                  width={20}
                  height={20}
                  alt=""
                />
                <span>{item.text}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
