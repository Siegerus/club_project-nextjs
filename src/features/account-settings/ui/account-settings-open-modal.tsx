"use client";

import { AnimatePresence } from "framer-motion";

import { useModal } from "@/shared/lib";
import AccountSettingsModal from "./account-settings-modal";

type AccountSettingsModaProps = {
  children: React.ReactNode;
};

const AccountSettingsOpenModal = ({ children }: AccountSettingsModaProps) => {
  const { isModalOpen, handleCloseModal, handleOpenModal, modalRootRef } =
    useModal<HTMLDivElement>();

  const handleOpenButtonClick = () => {
    handleOpenModal();
  };

  return (
    <>
      <button
        type="button"
        onClick={handleOpenButtonClick}
        aria-label="Открыть окно подтверждения личности"
        aria-haspopup="dialog"
      >
        {children}
      </button>
      <AnimatePresence>
        {isModalOpen && (
          <AccountSettingsModal
            modalRootRef={modalRootRef}
            onClose={handleCloseModal}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default AccountSettingsOpenModal;
