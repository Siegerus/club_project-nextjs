"use client";

import { AnimatePresence } from "framer-motion";

import { useModal } from "@/shared/lib";

import AccountSecurityModal from "./account-security-modal";

type AccountSecurityOpenModalProps = {
  title: string;
  description: string;
  placeholder?: string;
  type: string;
  prefix?: string;
  shortRootHeight?: boolean;
  buttonText: string;
};

const styles = {
  button:
    "shrink-0 text-sm font-semibold leading-middle md:text-xl text-additional cursor-pointer",
};

const AccountSecurityOpenModal = ({
  title,
  description,
  placeholder,
  type,
  prefix,
  shortRootHeight,
  buttonText,
}: AccountSecurityOpenModalProps) => {
  const {
    isModalOpen,
    modalRootRef,
    toggleNodeRef,
    handleCloseModal,
    handleOpenModal,
  } = useModal<HTMLDivElement>();

  return (
    <>
      <button
        ref={toggleNodeRef}
        className={styles.button}
        type="button"
        onClick={handleOpenModal}
        aria-haspopup="dialog"
        aria-expanded={isModalOpen}
      >
        {buttonText}
      </button>
      <AnimatePresence>
        {isModalOpen && (
          <AccountSecurityModal
            title={title}
            description={description}
            placeholder={placeholder ?? ""}
            type={type}
            prefix={prefix}
            modalRootRef={modalRootRef}
            onClose={handleCloseModal}
            shortRootHeight={shortRootHeight}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default AccountSecurityOpenModal;
