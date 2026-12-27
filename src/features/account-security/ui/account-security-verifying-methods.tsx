import { cn } from "@/shared/lib";

const styles = {
  card: cn(
    "flex w-full flex-col gap-[20px]",
    "rounded-[20px] bg-main-bg p-[20px] backdrop-blur-[12px]",
    "md:rounded-[30px] md:p-[30px]",
  ),
  title: "text-2xl font-medium leading-middle text-white md:text-4xl",
  rows: "flex flex-col gap-[20px]",
  row: "flex items-center justify-between gap-[20px]",
  rowInfo: "flex flex-wrap items-center gap-[10px]",
  rowLabel: "text-sm font-semibold leading-middle text-white md:text-xl",
  rowValue: "text-sm font-medium leading-middle text-white-70 md:text-xl",
  action: "shrink-0 text-sm font-semibold leading-middle md:text-xl",
  actionAccent: "text-additional",
  actionMuted: "text-[#9D9D9D]",
};

const AccountSecurityVerifyingMethods = () => {
  return (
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
  );
};

export default AccountSecurityVerifyingMethods;
