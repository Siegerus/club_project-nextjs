"use client";

import { AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ReactNode, RefObject } from "react";

import { cn, useModal } from "@/shared/lib";
import { Heading } from "@/shared/ui";

import {
  accountSecurityArrowPath,
  accountSecurityLoginMethodsTitle,
  accountSecurityMethodsConfig,
  createMethodNodes,
  getMethodNode,
} from "../lib";

type AccountSecurityLoginMethodsProps = {
  passwordAction?: (props: {
    onClose: () => void;
    modalRootRef: RefObject<HTMLDivElement | null>;
  }) => ReactNode;
};

const styles = {
  card: cn(
    "flex w-full flex-col gap-[20px]",
    "rounded-[20px] bg-main-bg p-[20px]",
    "md:rounded-[30px] md:p-[30px]",
  ),
  title: "text-2xl font-medium leading-middle text-white md:text-4xl",
  rows: "flex flex-col gap-[20px]",
  rowItem: "cursor-pointer",
  rowButton:
    "flex items-center justify-between w-full gap-[20px] cursor-pointer",
  rowInfo: "flex flex-col items-start gap-[10px] ",
  rowLabel: "text-sm font-semibold leading-middle text-white md:text-xl",
  rowValue: "text-sm font-medium leading-middle text-white-70 md:text-xl",
  arrow: "h-[24px] w-[24px] shrink-0 md:h-[30px] md:w-[30px]",
};

const AccountSecurityLoginMethods = ({
  passwordAction,
}: AccountSecurityLoginMethodsProps) => {
  const { isModalOpen, modalRootRef, handleCloseModal, handleOpenModal } =
    useModal<HTMLDivElement>();

  const methodNodes = createMethodNodes(passwordAction, {
    onClose: handleCloseModal,
    modalRootRef,
  });

  return (
    <section className={styles.card}>
      <Heading
        className={styles.title}
        level="h2"
        title={accountSecurityLoginMethodsTitle}
      />
      <ul className={styles.rows}>
        {accountSecurityMethodsConfig.map((method, i) => {
          const keyValue = `${method.name}-${i}`;
          return (
            <li className={styles.rowItem} key={keyValue}>
              <button
                className={styles.rowButton}
                type="button"
                onClick={handleOpenModal}
                aria-haspopup="dialog"
                aria-expanded={isModalOpen}
              >
                <div className={styles.rowInfo}>
                  <span className={styles.rowLabel}>{method.name}</span>
                  <span className={styles.rowValue}>{method.info}</span>
                </div>
                <Image
                  className={styles.arrow}
                  src={accountSecurityArrowPath}
                  width={24}
                  height={24}
                  alt=""
                />
              </button>
              <AnimatePresence>
                {isModalOpen && getMethodNode(methodNodes, method.id)}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default AccountSecurityLoginMethods;

{
  /* <li className={styles.row}>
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
        </li> */
}
