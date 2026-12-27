"use client";

import { useState, ChangeEvent, SubmitEvent } from "react";

import { cn } from "@/shared/lib";
import { Button, Heading, Input, Modal } from "@/shared/ui";
import { AccountSecurityModalButtonText } from "../lib";
import type {
  AccountSecurityContactType,
  AccountSecurityFormValues,
} from "../model";
import { getAccountSecurityInputConfig, getInitialFormValues } from "../model";

type AccountSecurityModalProps = {
  title: string;
  description: string;
  contactType: AccountSecurityContactType;
  placeholder: string;
  onClose: () => void;
  modalRootRef: React.RefObject<HTMLDivElement | null>;
};

const styles = {
  root: cn(
    "max-w-[320px] md:max-w-[603px] md:max-h-[unset]",
    "rounded-[20px] md:rounded-[40px]",
    "bg-main-modal box-shadow-main overflow-x-hidden md:overflow-x-visible",
  ),
  wrapper:
    "min-h-[unset] h-[unset] px-[20px] py-[20px] md:px-[40px] md:py-[40px]",
  close: cn(
    "hidden md:block top-[15px] right-0 md:-right-[82px] md:top-0",
    "h-[55px] w-[55px] md:h-[62px] md:w-[62px]",
    "before:h-[21px] before:w-[3px] after:h-[3px] after:w-[21px]",
    "bg-main-modal",
  ),
  card: "flex w-full flex-col",
  title: cn(
    "text-center text-2xl font-semibold leading-main text-white",
    "md:text-4xl",
  ),
  description: cn(
    "mt-[5px] text-center text-sm font-medium leading-middle text-white-70",
    "md:text-xl tracking-base",
  ),
  form: "mt-[20px] flex w-full flex-col",
  field: cn(
    "flex w-full items-center gap-[10px]",
    "rounded-[16px] border-2 border-additional",
    "px-[30px] py-[20px] input-interactive",
    "focus-within:[outline:6px_solid_var(--color-focus-input)]",
  ),
  inputWrapper: "w-full",
  input: cn(
    "w-full bg-transparent text-base font-medium leading-middle text-white",
    "outline-hidden placeholder:text-white-40 p-0",
    "focus:placeholder:text-transparent",
  ),
  inputStandalone: cn(
    "w-full rounded-[16px] border-2 border-additional",
    "px-[30px] py-[20px]",
    "text-base font-medium leading-middle text-white",
    "outline-hidden placeholder:text-white-40 input-interactive",
  ),
  prefix: "text-base font-medium leading-middle text-white",
  submit: cn(
    "md:max-w-[unset] 3xl:max-w-[unset]",
    "mt-[10px] md:mt-[20px] pb-[15px] pt-[14px]",
    "disabled:bg-[#3C2720]/60 disabled:text-white-70 disabled:hover:text-white-70",
    "button-interactive_fill",
  ),
};

const AccountSecurityModal = ({
  title,
  description,
  contactType,
  placeholder,
  onClose,
  modalRootRef,
}: AccountSecurityModalProps) => {
  const inputsConfig = getAccountSecurityInputConfig(contactType);

  const rootClassName = cn(
    styles.root,
    contactType === "phone" ? "max-h-[270px]" : "max-h-[305px]",
  );

  const [formValue, setFormValue] = useState<
    Partial<AccountSecurityFormValues>
  >(getInitialFormValues(contactType));

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormValue({
      ...formValue,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    console.log("submit");
  };

  return (
    <Modal
      modalRootRef={modalRootRef}
      rootClass={rootClassName}
      wrapperClass={styles.wrapper}
      closeItemClass={styles.close}
      onClose={onClose}
    >
      <div className={styles.card}>
        <Heading className={styles.title} level="h2" title={title} />
        <p className={styles.description}>{description}</p>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {inputsConfig.prefix ? (
            <div className={styles.field}>
              <span className={styles.prefix}>{inputsConfig.prefix}</span>
              <input
                id={inputsConfig.id}
                name={inputsConfig.name}
                type={inputsConfig.type}
                value={formValue[inputsConfig.id]}
                onChange={handleInputChange}
                placeholder={placeholder}
                autoComplete={inputsConfig.autoComplete}
                inputMode="tel"
                aria-label={inputsConfig.label}
                className={styles.input}
              />
            </div>
          ) : (
            <Input
              id={inputsConfig.id}
              name={inputsConfig.name}
              type={inputsConfig.type}
              value={formValue[inputsConfig.id]}
              onChange={handleInputChange}
              placeholder={placeholder}
              autoComplete={inputsConfig.autoComplete}
              aria-label={inputsConfig.label}
              wrapperClass={styles.inputWrapper}
              inputClass={styles.inputStandalone}
            />
          )}
          <Button className={styles.submit} type="submit" disabled={true}>
            <span>{AccountSecurityModalButtonText}</span>
          </Button>
        </form>
      </div>
    </Modal>
  );
};

export default AccountSecurityModal;
