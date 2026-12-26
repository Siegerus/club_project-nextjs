import Image from "next/image";

import { cn } from "@/shared/lib";
import { Heading } from "@/shared/ui";

import { accountSecurityArrowPath } from "../lib";

const styles = {
  card: cn(
    "flex w-full flex-col gap-[20px]",
    "rounded-[20px] bg-main-bg p-[20px] backdrop-blur-[12px]",
    "md:rounded-[30px] md:p-[30px]",
  ),
  title: "text-2xl font-medium leading-middle text-white md:text-4xl",
  rows: "flex flex-col gap-[20px]",
  row: "flex items-center justify-between gap-[20px] cursor-pointer",
  rowInfo: "flex flex-col items-start gap-[10px] ",
  rowLabel: "text-sm font-semibold leading-middle text-white md:text-xl",
  rowValue: "text-sm font-medium leading-middle text-white-70 md:text-xl",
  arrow: "h-[20px] w-[20px] shrink-0 md:h-[24px] md:w-[24px] -rotate-90",
};

const AccountSecurityLoginMethods = () => {
  return (
    <section className={styles.card}>
      <Heading className={styles.title} level="h2" title="Способы входа" />
      <ul className={styles.rows}>
        <li className={styles.row}>
          <div className={styles.rowInfo}>
            <span className={styles.rowLabel}>Пароль</span>
            <span className={styles.rowValue}>обновлён 8 месяцев назад</span>
          </div>
          <Image
            className={styles.arrow}
            src={accountSecurityArrowPath}
            width={24}
            height={24}
            alt=""
          />
        </li>
        {/* <li className={styles.row}>
          <div className={styles.rowInfo}>
            <span className={styles.rowLabel}>
              Двухфакторная аутентификация
            </span>
            <span className={styles.rowValue}>Не подключено</span>
          </div>
          <Image
            className={styles.arrow}
            src={accountSecurityArrowPath}
            width={24}
            height={24}
            alt=""
          />
        </li> */}
      </ul>
    </section>
  );
};

export default AccountSecurityLoginMethods;
