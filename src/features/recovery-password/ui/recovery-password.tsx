"use client";

import { cn } from "@/shared/lib";
import { Button, Heading, Input, Modal } from "@/shared/ui";

type RecoveryPasswordProps = {
  onClose: () => void;
  modalRootRef: React.RefObject<HTMLDivElement | null>;
};

const styles = {
  root: cn(
    "max-w-[320px] md:max-w-[603px] max-h-[275px] md:max-h-[unset]",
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
    "text-center text-2xl font-semibold leading-middle text-white",
    "md:text-4xl",
  ),
  description: cn(
    "mt-[5px] text-center text-sm font-medium leading-middle text-white-70",
    "md:text-xl tracking-base",
  ),
  form: "mt-[20px] flex w-full flex-col gap-[10px] md:gap-[20px]",
  inputWrapper: "w-full",
  input: cn(
    "w-full rounded-[16px] border-2 border-additional",
    "px-[30px] py-[20px]",
    "text-base font-medium leading-middle text-white",
    "outline-hidden placeholder:text-white-40 input-interactive",
  ),

  // submit: cn("md:max-w-[unset] 3xl:max-w-[unset]", "button-interactive_fill"),
  submit: cn(
    "md:max-w-[unset] 3xl:max-w-[unset]",
    "mt-[10px] md:mt-[20px] pb-[15px] pt-[14px]",
    "disabled:bg-[#3C2720]/60 disabled:text-white-70 disabled:hover:text-white-70",
    "button-interactive_fill",
  ),
};

const RecoveryPassword = ({ onClose, modalRootRef }: RecoveryPasswordProps) => {
  return (
    <Modal
      modalRootRef={modalRootRef}
      rootClass={styles.root}
      wrapperClass={styles.wrapper}
      closeItemClass={styles.close}
      onClose={onClose}
    >
      <div className={styles.card}>
        <Heading
          className={styles.title}
          level="h2"
          title="Восстановление пароля"
        />
        <p className={styles.description}>
          Введите электронную почту или номер телефона, указанные при
          регистрации
        </p>
        <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
          <Input
            id="recovery-password-contact"
            name="recovery-password-contact"
            type="text"
            placeholder="info@gmail.com"
            autoComplete="username"
            aria-label="Электронная почта или номер телефона"
            wrapperClass={styles.inputWrapper}
            inputClass={styles.input}
          />
          <Button className={styles.submit} type="submit">
            Получить код
          </Button>
        </form>
      </div>
    </Modal>
  );
};

export default RecoveryPassword;
