import Image from "next/image";
import Link from "next/link";

import { cn } from "@/shared/lib";
import { accountNavs } from "../lib";

const styles = {
  root: cn(
    "w-full rounded-full bg-main-bg p-[20px] backdrop-blur-[12px]",
    "h-[60px] md:h-[62px]",
    "lg:h-auto lg:w-[22%] lg:rounded-base lg:p-[30px]",
  ),
  list: cn(
    "flex h-full flex-row items-center gap-[30px]",
    "lg:h-auto lg:flex-col lg:items-start lg:gap-[20px]",
  ),
  item: cn(
    "flex shrink-0 items-center gap-[12px]",
    "text-sm leading-middle font-medium text-white-70",
    "duration-base transition-colors hover:text-white",
    "md:text-base lg:text-xl",
  ),
  activeItem: "font-extrabold text-white",
  icon: "h-[20px] w-[20px] shrink-0",
};

const AccountSidebar = () => {
  return (
    <nav className={styles.root} aria-label="Разделы аккаунта">
      <ul className={styles.list}>
        {accountNavs.map((item) => (
          <li key={item.path}>
            <Link
              href={item.path}
              className={cn(styles.item, item.isActive && styles.activeItem)}
              aria-current={item.isActive ? "page" : undefined}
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
        ))}
      </ul>
    </nav>
  );
};

export default AccountSidebar;
