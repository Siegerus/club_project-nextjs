import { KeyboardEvent, RefObject } from "react";

const useTabKeys = (
  refs: RefObject<HTMLButtonElement[]>,
  setCallback: (index: number) => void,
) => {
  const handleKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (!refs.current) return;

    let newIndex = index;

    switch (e.key) {
      case "ArrowRight":
      case "ArrowUp":
        e.preventDefault();
        newIndex = Math.min(index + 1, refs.current.length - 1);
        break;
      case "ArrowLeft":
      case "ArrowDown":
        e.preventDefault();
        newIndex = Math.max(index - 1, 0);
        break;
      case "Home":
        e.preventDefault();
        newIndex = 0;
        break;
      case "End":
        e.preventDefault();
        newIndex = refs.current.length - 1;
        break;
      default:
        return;
    }

    if (newIndex === index) return;

    setCallback(newIndex);
    if (refs.current.length) refs.current[newIndex]?.focus();
  };
  return handleKeyDown;
};

export default useTabKeys;
