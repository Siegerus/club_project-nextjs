"use client";
import { useCurrentUser, emptyUserData } from "@/entities/user";
import { cn } from "@/shared/lib";
import { Heading } from "@/shared/ui";
import { getAccountSecurityModalsConfig } from "../lib";
import AccountSecurityOpenModal from "./account-security-open-modal";

const styles = {
  card: cn(
    "z-10 flex w-full flex-col gap-[20px]",
    "rounded-[20px] bg-main-bg p-[20px]",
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
  const { userData } = useCurrentUser();

  const data = userData || emptyUserData;

  const modals = Object.entries(getAccountSecurityModalsConfig(data));

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <Heading className={styles.title} level="h2" title="Данные аккаунта" />
        <p className={styles.subtitle}>Видны только вам</p>
      </div>
      <ul className={styles.rows}>
        {modals.map(([key, value], i) => {
          const keyValue = `${key}-${i}`;
          const prefix = key === "phoneModal" ? "+7" : undefined;
          const isShort = key === "phoneModal";
          return (
            <li className={styles.row} key={keyValue}>
              <div className={styles.rowInfo}>
                <span className={styles.rowLabel}>{value.label}</span>
                <span className={styles.rowValue}>{value.rowValue}</span>
              </div>
              <AccountSecurityOpenModal
                title={value.title}
                description={value.description}
                type={value.type}
                prefix={prefix}
                buttonText={value.rowButtonText}
                shortRootHeight={isShort}
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default AccountSecurityDetails;
