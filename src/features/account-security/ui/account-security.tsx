import Image from "next/image";

import { cn } from "@/shared/lib";

import { accountSecurityArrowPath } from "../lib";

const styles = {
  root: "flex w-full flex-col gap-[20px]",
  card: cn(
    "flex w-full flex-col gap-[20px]",
    "rounded-[20px] bg-main-bg p-[20px] backdrop-blur-[12px]",
    "md:rounded-[30px] md:p-[30px]",
  ),
  header: "flex items-start justify-between gap-[20px]",
  title: "text-2xl font-medium leading-middle text-white md:text-4xl",
  subtitle:
    "text-right text-sm font-medium leading-middle text-white-70 md:text-center md:text-xl",
  rows: "flex flex-col gap-[20px]",
  row: "flex items-center justify-between gap-[20px]",
  rowInfo: "flex flex-wrap items-center gap-[10px]",
  rowLabel: "text-sm font-semibold leading-middle text-white md:text-xl",
  rowValue: "text-sm font-medium leading-middle text-white-70 md:text-xl",
  action: "shrink-0 text-sm font-semibold leading-middle md:text-xl",
  actionAccent: "text-additional",
  actionMuted: "text-[#9D9D9D]",
  arrow: "h-[20px] w-[20px] shrink-0 md:h-[24px] md:w-[24px]",
};

const AccountSecurity = () => {
  return (
    <div className={styles.root}>
      <section className={styles.card}>
        <div className={styles.header}>
          <h2 className={styles.title}>Данные аккаунта</h2>
          <span className={styles.subtitle}>Видны только вам</span>
        </div>
        <ul className={styles.rows}>
          <li className={styles.row}>
            <div className={styles.rowInfo}>
              <span className={styles.rowLabel}>Телефон</span>
              <span className={styles.rowValue}>+7 ***-**-00-00</span>
            </div>
            <span className={cn(styles.action, styles.actionAccent)}>
              Изменить
            </span>
          </li>
          <li className={styles.row}>
            <div className={styles.rowInfo}>
              <span className={styles.rowLabel}>Электронная почта</span>
              <span className={styles.rowValue}>in***@gmail.com</span>
            </div>
            <span className={cn(styles.action, styles.actionAccent)}>
              Изменить
            </span>
          </li>
        </ul>
      </section>

      <section className={styles.card}>
        <h2 className={styles.title}>Способы входа</h2>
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
          <li className={styles.row}>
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
          </li>
        </ul>
      </section>

      <section className={styles.card}>
        <h2 className={styles.title}>Способы подтверждения входа</h2>
        <ul className={styles.rows}>
          <li className={styles.row}>
            <span className={styles.rowLabel}>Телефон</span>
            <span className={cn(styles.action, styles.actionAccent)}>
              Подключить
            </span>
          </li>
          <li className={styles.row}>
            <div className={styles.rowInfo}>
              <span className={styles.rowLabel}>Электронная почта</span>
              <span className={styles.rowValue}>in***@gmail.com</span>
            </div>
            <span className={cn(styles.action, styles.actionMuted)}>
              Отключить
            </span>
          </li>
        </ul>
      </section>
    </div>
  );
};

export default AccountSecurity;
