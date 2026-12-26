import { cn } from "@/shared/lib";

import AccountSecurityOpenModal from "./account-security-open-modal";

const styles = {
  card: cn(
    "z-10 flex w-full flex-col gap-[20px]",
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
};

const AccountSecurityDetails = () => {
  return (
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
          <AccountSecurityOpenModal
            title="Новый номер телефона"
            description="Введите новый номер телефона, который будет связан с вашим аккаунтом"
            placeholder="*** ***-00-00"
            type="tel"
            prefix="+7"
          />
        </li>
        <li className={styles.row}>
          <div className={styles.rowInfo}>
            <span className={styles.rowLabel}>Электронная почта</span>
            <span className={styles.rowValue}>in***@gmail.com</span>
          </div>
          <AccountSecurityOpenModal
            title="Новая электронная почта"
            description="Введите новую электронную почту, которая будет связана с аккаунтом"
            placeholder="info@gmail.com"
            type="email"
          />
        </li>
      </ul>
    </section>
  );
};

export default AccountSecurityDetails;
