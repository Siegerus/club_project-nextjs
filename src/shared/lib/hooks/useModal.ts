"use client";
import { useEffect, useRef, useState } from "react";

function useModal(scrollLocked: boolean = true) {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const modalRootRef = useRef<HTMLDivElement | null>(null);
  const toggleNodeRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleToggleModal = () => {
    setIsModalOpen((prevState) => !prevState);
  };

  useEffect(() => {
    if (!isModalOpen) return;

    const handleClickClose = (e: MouseEvent | KeyboardEvent) => {
      const target = e.target as Node | null;
      if (target && modalRootRef.current?.contains(target)) return;
      if (target && toggleNodeRef.current?.contains(target)) return;

      handleCloseModal();
    };

    const handleKeyClose = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleCloseModal();
    };

    document.body.addEventListener("click", handleClickClose);
    document.body.addEventListener("keydown", handleKeyClose);

    return () => {
      document.body.removeEventListener("click", handleClickClose);
      document.body.removeEventListener("keydown", handleKeyClose);
    };
  }, [isModalOpen]);

  useEffect(() => {
    if (!isModalOpen || !scrollLocked) return;
    document.body.style.overflow = "hidden";
    document.body.classList.add("modal-open");

    return () => {
      document.body.style.overflow = "auto";
      document.body.classList.remove("modal-open");
    };
  }, [isModalOpen, scrollLocked]);

  return {
    isModalOpen,
    handleOpenModal,
    handleCloseModal,
    handleToggleModal,
    modalRootRef,
    toggleNodeRef,
  };
}

export default useModal;
