"use client";

import { AnimatePresence } from "framer-motion";

import { useModal } from "@/shared/lib";
import AccountConfirmationCard from "./account-confirmation-card";
import AccountSettingsModal from "./account-settings-modal";

const AccountSettingsOpenModal = () => {
  const {
    isModalOpen,
    handleCloseModal,
    handleOpenModal,
    modalRootRef,
    toggleNodeRef,
  } = useModal<HTMLDivElement>();

  const handleOpenButtonClick = () => {
    handleOpenModal();
  };

  return (
    <>
      <AccountConfirmationCard
        onClick={handleOpenButtonClick}
        buttonRef={toggleNodeRef}
      />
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
