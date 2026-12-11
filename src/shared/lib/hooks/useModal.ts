"use client";
import { useEffect, useRef, useState } from "react";

const SELECTOR = `a[href], area[href], button:not(:disabled),
      input:not(:disabled):not([type='hidden']), select:not(:disabled),
      textarea:not(:disabled), iframe, audio[controls], video[controls],
      [contenteditable]:not([contenteditable='false']), [tabindex]:not([tabindex='-1'])`;

const getFocusableElements = (root: HTMLElement | null) => {
  const elements = root?.querySelectorAll<HTMLElement>(SELECTOR);

  if (!elements?.length) return [];

  return Array.from(elements).filter(
    (element) =>
      !element.hasAttribute("disabled") &&
      element.getAttribute("aria-hidden") !== "true" &&
      !element.hidden &&
      element.tabIndex >= 0,
  );
};

function useModal<T extends HTMLElement>(scrollLocked: boolean = true) {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const modalRootRef = useRef<T | null>(null);
  const toggleNodeRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    toggleNodeRef.current?.focus();
  };

  const handleToggleModal = () => {
    setIsModalOpen((prevState) => !prevState);
    toggleNodeRef.current?.focus();
  };

  // Close by body click
  useEffect(() => {
    if (!isModalOpen) return;

    const handleClickClose = (e: MouseEvent | KeyboardEvent) => {
      const target = e.target as Node | null;
      if (target && modalRootRef.current?.contains(target)) return;
      if (target && toggleNodeRef.current?.contains(target)) return;

      handleCloseModal();
    };

    const handleKeyClose = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleCloseModal();
      }
    };

    document.body.addEventListener("click", handleClickClose);
    document.body.addEventListener("keydown", handleKeyClose);

    return () => {
      document.body.removeEventListener("click", handleClickClose);
      document.body.removeEventListener("keydown", handleKeyClose);
    };
  }, [isModalOpen]);

  // Lock scroll
  useEffect(() => {
    if (!isModalOpen || !scrollLocked) return;
    document.body.style.overflow = "hidden";
    document.body.classList.add("modal-open");

    return () => {
      document.body.style.overflow = "auto";
      document.body.classList.remove("modal-open");
    };
  }, [isModalOpen, scrollLocked]);

  // Trap focus
  useEffect(() => {
    if (!isModalOpen) return;

    getFocusableElements(modalRootRef?.current)[0]?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;

      const elements = getFocusableElements(modalRootRef?.current);

      if (!elements.length) {
        e.preventDefault();
        modalRootRef.current?.focus();
        return;
      }

      const firstElement = elements[0];
      const lastElement = elements[elements?.length - 1];
      const activeFocusElement = document.activeElement;
      const isActiveInsideModal =
        !!modalRootRef.current?.contains(activeFocusElement);

      if (
        !e.shiftKey &&
        (activeFocusElement === lastElement || !isActiveInsideModal)
      ) {
        e.preventDefault();
        firstElement.focus();
      }
      if (
        e.shiftKey &&
        (activeFocusElement === firstElement || !isActiveInsideModal)
      ) {
        e.preventDefault();
        lastElement.focus();
      }
    };

    document.body.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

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
