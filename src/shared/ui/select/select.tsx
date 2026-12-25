"use client";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState, ChangeEvent, useEffect, useRef, useId } from "react";

import { cn } from "@/shared/lib";
import { notSelectedText } from "./constants";
import type { Radio } from "./types";

type SelectProps = {
  wrapperClass?: string;
  controlClass?: string;
  activeControlClass?: string;
  bodyClass?: string;
  radioClass?: string;
  labelClass?: string;
  controlIconPath?: string;
  controlIconClass?: string;
  iconWidth?: number;
  iconHeight?: number;
  isDisabled?: boolean;
  radios: Radio[];
  formValue?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
};

const styles = {
  control: cn(
    "flex justify-between items-center",
    "px-[20px] py-[18px] md:py-[22px]",
    "text-base text-white-40 leading-[145%] tracking-base text-left",
    "disabled:border-disabled-primary disabled:text-disabled-primary",
  ),
  activeControl: "outline-[6px] outline-focus-input text-white",
  controlIcon: "duration-base",
  body: "flex flex-col bg-select-bg pt-[10px] pb-[10px] pl-[10px] gap-[20px]",
  radio: "sr-only",
  labelWrapper: "relative",
  label: "text-white",
};

const Select = ({
  wrapperClass,
  controlClass,
  activeControlClass,
  bodyClass,
  radioClass,
  labelClass,
  controlIconPath,
  controlIconClass,
  iconWidth = 20,
  iconHeight = 20,
  isDisabled = false,
  radios,
  formValue,
  onChange,
}: SelectProps) => {
  const [isBodyVisible, setIsBodyVisible] = useState<boolean>(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const controlIconClassName = cn(styles.controlIcon, controlIconClass);
  const activeControlClassName = cn(styles.activeControl, activeControlClass);
  const controlClassName = cn(
    styles.control,
    isBodyVisible && activeControlClassName,
  );

  const selectbodyId = useId();

  const handleBodyClose = () => {
    setIsBodyVisible(false);
  };

  const handleRadioChange = (e: ChangeEvent<HTMLInputElement>) => {
    setIsBodyVisible(false);
    if (onChange) onChange(e);
  };

  const handleControlClick = () => {
    setIsBodyVisible((prevState) => !prevState);
  };

  useEffect(() => {
    const handleClose = (e: MouseEvent) => {
      const target = e.target as Node;
      if (rootRef.current && rootRef.current.contains(target)) return;
      handleBodyClose();
    };

    document.addEventListener("click", handleClose);
    return () => {
      document.removeEventListener("click", handleClose);
    };
  }, [rootRef]);

  const activeIndex = radios.findIndex((radio) => radio.value === formValue);

  const controlText =
    activeIndex !== -1 ? radios[activeIndex]?.label : notSelectedText;

  return (
    <div ref={rootRef} className={wrapperClass}>
      <button
        disabled={isDisabled}
        className={cn(controlClassName, controlClass)}
        onClick={handleControlClick}
        type="button"
        aria-controls={`select-body-${selectbodyId}`}
        aria-haspopup="listbox"
        aria-expanded={isBodyVisible}
      >
        <span>{controlText}</span>

        {controlIconPath && (
          <Image
            className={cn(
              controlIconClassName,
              isBodyVisible && "-scale-y-[1]",
              isDisabled && "opacity-0",
            )}
            width={iconWidth}
            height={iconHeight}
            alt=""
            src={controlIconPath}
          />
        )}
      </button>
      <AnimatePresence>
        {isBodyVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className={cn(styles.body, bodyClass)}
            id={`select-body-${selectbodyId}`}
          >
            {radios.map((radio) => {
              return (
                <div className={styles.labelWrapper} key={radio.id}>
                  <input
                    className={cn(styles.radio, radioClass)}
                    type="radio"
                    name={radio.name}
                    id={radio.id}
                    value={radio.value}
                    checked={radio.value === formValue}
                    onChange={handleRadioChange}
                  />

                  <label
                    className={cn(styles.label, labelClass)}
                    htmlFor={radio.id}
                  >
                    {radio.label}
                  </label>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Select;
