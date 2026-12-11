"use client";
import { AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";

import { useModal } from "@/shared/lib";
import { Hamburger } from "@/shared/ui";
const NavMobile = dynamic(() => import("./nav-mobile"), { ssr: false });

const MobileMenuToggle = () => {
  const {
    isModalOpen,
    handleCloseModal,
    handleOpenModal,
    modalRootRef,
    toggleNodeRef,
  } = useModal<HTMLDivElement>(true);

  return (
    <>
      <Hamburger
        isActive={isModalOpen}
        onClose={handleOpenModal}
        ref={toggleNodeRef}
      />
      <AnimatePresence>
        {isModalOpen && (
          <NavMobile onClose={handleCloseModal} ref={modalRootRef}>
            <Hamburger isActive={isModalOpen} onClose={handleCloseModal} />
          </NavMobile>
        )}
      </AnimatePresence>
    </>
  );
};

export default MobileMenuToggle;
