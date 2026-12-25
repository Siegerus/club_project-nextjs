import { cn } from "@/shared/lib";
import { Button } from "@/shared/ui";

const styles = {
  card: cn(
    "flex w-full max-w-[320px] flex-col gap-[20px]",
    "rounded-[20px] bg-main-bg p-[20px] backdrop-blur-[50px]",
    "md:max-w-[603px] md:rounded-[40px] md:p-[40px]",
  ),
  title: cn(
    "text-center text-2xl font-semibold leading-middle text-white",
    "md:text-4xl",
  ),
  description: cn(
    "text-center text-sm font-medium leading-middle text-white-70",
    "md:text-xl",
  ),
  field: cn(
    "flex w-full items-center gap-[10px]",
    "rounded-[16px] border-2 border-additional",
    "px-[30px] py-[20px]",
  ),
  prefix: "text-base font-medium leading-middle text-white",
  input: cn(
    "w-full bg-transparent text-base font-medium leading-middle text-white",
    "outline-hidden placeholder:text-white-40",
  ),
  submit: cn(
    "button-interactive_fill",
    "disabled:bg-[#3C2720]/60 disabled:text-white-70 disabled:hover:text-white-70",
  ),
};

const NewPhoneModal = () => {
  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Новый номер телефона</h2>
      <p className={styles.description}>
        Введите новый номер телефона, который будет связан с вашим аккаунтом
      </p>
      <div className={styles.field}>
        <span className={styles.prefix}>+7</span>
        <input
          className={styles.input}
          type="tel"
          placeholder="*** ***-00-00"
        />
      </div>
      <Button className={styles.submit} disabled>
        Получить код
      </Button>
    </div>
  );
};

export default NewPhoneModal;
