"use client";

import { AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";

import { PropsWithChildren } from "react";
import { useModal } from "@/shared/lib";
import { Button } from "@/shared/ui";

const JoinModal = dynamic(() => import("./join-modal"), { ssr: true });

type JoinModalOpenProps = PropsWithChildren<{
  buttonClass?: string;
  buttonText?: string;
  buttonVariant?: "no-bg";
}>;

const JoinModalOpen = ({
  buttonClass,
  buttonText,
  buttonVariant,
  children,
}: JoinModalOpenProps) => {
  const {
    isModalOpen,
    handleOpenModal,
    handleCloseModal,
    modalRootRef,
    toggleNodeRef,
  } = useModal<HTMLDivElement>();

  return (
    <>
      {children}
      <Button
        ref={toggleNodeRef}
        className={buttonClass}
        onClick={handleOpenModal}
        variant={buttonVariant}
        aria-haspopup="dialog"
      >
        <span>{buttonText}</span>
      </Button>
      <AnimatePresence>
        {isModalOpen && (
          <JoinModal onClose={handleCloseModal} modalRootRef={modalRootRef} />
        )}
      </AnimatePresence>
    </>
  );
};

export default JoinModalOpen;
