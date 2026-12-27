import { cn } from "@/shared/lib";
import { Button, Modal, Heading, Input } from "@/shared/ui";

type AccountSecurityModalProps = {
  title: string;
  description: string;
  placeholder: string;
  type: string;
  prefix?: string;
  shortRootHeight?: boolean;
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
    "min-h-[unset]  h-[unset] px-[20px] py-[20px] md:px-[40px] md:py-[40px]",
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
  field: cn(
    "flex w-full items-center gap-[10px] mt-[20px]",
    "rounded-[16px] border-2 border-additional",
    "px-[30px] py-[20px]",
  ),
  input: cn(
    "w-full bg-transparent text-base font-medium leading-middle text-white",
    "outline-hidden placeholder:text-white-40",
  ),
  inputStandalone: cn(
    "w-full rounded-[16px] border-2 border-additional",
    "mt-[20px]   px-[30px] py-[20px]",
    "text-base font-medium leading-middle text-white",
    "outline-hidden placeholder:text-white-40 input-interactive",
  ),
  prefix: "text-base font-medium leading-middle text-white",
  submit: cn(
    "md:max-w-[unset] 3xl:max-w-[unset]",
    "mt-[20px] pb-[15px] pt-[14px]",
    "disabled:bg-[#3C2720]/60 disabled:text-white-70 disabled:hover:text-white-70",
    "button-interactive_fill",
  ),
};

const AccountSecurityModal = ({
  title,
  description,
  placeholder,
  type,
  prefix,
  shortRootHeight = false,
  onClose,
  modalRootRef,
}: AccountSecurityModalProps) => {
  const rootClassName = cn(
    styles.root,
    shortRootHeight ? "max-h-[270px]" : "max-h-[305px]",
  );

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
        {prefix ? (
          <div className={styles.field}>
            <span className={styles.prefix}>{prefix}</span>
            <Input
              id=""
              className={styles.input}
              type={type}
              placeholder={placeholder}
            />
          </div>
        ) : (
          <Input
            id=""
            className={styles.inputStandalone}
            type={type}
            placeholder={placeholder}
          />
        )}
        <Button className={styles.submit} disabled={true}>
          Получить код
        </Button>
      </div>
    </Modal>
  );
};

export default AccountSecurityModal;
