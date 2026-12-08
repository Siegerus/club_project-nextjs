"use client";

import { motion } from "framer-motion";
import { RefObject } from "react";

import { cn, LoadingStatus, UserMessage } from "@/shared/lib";

type AccountMenuSkeletonProps = {
  status: (typeof LoadingStatus)[keyof typeof LoadingStatus];
  wrapperClass?: string;
  modalRootRef: RefObject<HTMLDivElement | null>;
};

const styles = {
  root: cn(
    "flex w-full md:w-[407px] max-w-[calc(100vw_-_40px)] flex-col",
    "rounded-small md:rounded-base bg-main-bg p-5",
    "backdrop-blur-[72px]",
  ),
  message: "text-lg xl:text-xl leading-main text-white-70 text-center",
};

const statusMessageMap = {
  [LoadingStatus.Idle]: UserMessage.LoadingProgress,
  [LoadingStatus.Loading]: UserMessage.LoadingProgress,
  [LoadingStatus.Failed]: UserMessage.LoadingError,
  [LoadingStatus.Success]: UserMessage.EmptyData,
} as const;

const AccountMenuSkeleton = ({
  status,
  wrapperClass,
  modalRootRef,
}: AccountMenuSkeletonProps) => {
  const message = statusMessageMap[status];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      ref={modalRootRef}
      className={cn(styles.root, wrapperClass)}
      role="status"
      aria-label="Статус загрузки меню аккаунта"
      aria-live="polite"
      tabIndex={-1}
    >
      <span className={styles.message}>{message}</span>
    </motion.div>
  );
};

export default AccountMenuSkeleton;
