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
  input: cn(
    "w-full rounded-[16px] border-2 border-additional",
    "px-[30px] py-[20px]",
    "text-base font-medium leading-middle text-white",
    "outline-hidden placeholder:text-white-40 input-interactive",
  ),
  submit: cn(
    "button-interactive_fill",
    "disabled:bg-[#3C2720]/60 disabled:text-white-70 disabled:hover:text-white-70",
  ),
};

const NewEmailModal = () => {
  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Новая электронная почта</h2>
      <p className={styles.description}>
        Введите новую электронную почту, которая будет связана с аккаунтом
      </p>
      <input
        className={styles.input}
        type="email"
        placeholder="info@gmail.com"
      />
      <Button className={styles.submit} disabled>
        Получить код
      </Button>
    </div>
  );
};

export default NewEmailModal;
