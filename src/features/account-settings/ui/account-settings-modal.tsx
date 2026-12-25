import { socialConfigs } from "@/entities/company";
import { cn } from "@/shared/lib";
import { Modal, Heading, LinkButton } from "@/shared/ui";
import {
  accountSettingsModalTitle,
  accountSettingsModalDescr,
  accountSettingsModalContact,
  accountSettingsModalButtonText,
} from "../lib";
type AccountSettingsModalProps = {
  modalRootRef: React.RefObject<HTMLDivElement | null>;
  onClose: () => void;
};
const textCommon =
  "text-sm md:text-xl leading-main md:leading-middle tracking-base text-center";

const styles = {
  rootModal: cn(
    "max-w-[320px] min-[450px]:max-w-[400px] md:max-w-[603px] max-h-[356px] md:max-h-[unset]",
    "rounded-small md:rounded-middle bg-main-modal box-shadow-main overflow-x-hidden md:overflow-x-visible",
  ),
  wrapper: cn(
    "w-full md:max-w-[603px] max-h-[356px] md:max-h-[unset] min-h-[unset] md:min-h-auto md:-top-[3%]",
    "px-[20px] min-[450px]:px-[25px] md:px-[40px] py-[20px] min-[450px]:py-[30px] md:py-[40px]",
  ),
  close: cn(
    "top-[15px] right-0 md:-right-[82px] md:top-0 w-[55px] h-[55px] md:w-[62px] md:h-[62px]",
    "before:h-[21px] before:w-[3px] after:w-[21px] after:h-[3px] bg-main-modal",
  ),
  title:
    "title text-center text-2xl md:text-4xl leading-main md:leading-middle tracking-base md:tracking-none",
  describtion: cn(textCommon, "mt-[20px] text-white-70"),
  contact: cn(textCommon, "mt-[40px] text-white"),
  button:
    "w-full md:max-w-[unset] mt-[20px] min-[450px]:mt-[40px] md:mt-[20px]",
};

const AccountSettingsModal = ({
  modalRootRef,
  onClose,
}: AccountSettingsModalProps) => {
  const { telegram } = socialConfigs;
  return (
    <Modal
      modalRootRef={modalRootRef}
      rootClass={styles.rootModal}
      wrapperClass={styles.wrapper}
      closeItemClass={styles.close}
      onClose={onClose}
    >
      <Heading
        level="h2"
        title={accountSettingsModalTitle}
        gradientType="white"
        className={styles.title}
      />
      <p className={styles.describtion}>{accountSettingsModalDescr}</p>
      <p className={styles.contact}>{accountSettingsModalContact}</p>
      <LinkButton className={styles.button} path={telegram.href}>
        <span>{accountSettingsModalButtonText}</span>
      </LinkButton>
    </Modal>
  );
};

export default AccountSettingsModal;
