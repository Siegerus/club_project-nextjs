import { cn } from "@/shared/lib";
import { Modal } from "@/shared/ui";

type AccountSettingsModalProps = {
  modalRootRef: React.RefObject<HTMLDivElement | null>;
  onClose: () => void;
};

const styles = {
  rootModal:
    "w-full md:max-w-[603px] rounded-0 md:rounded-middle bg-main-modal box-shadow-main",
  wrapper: "w-full md:max-w-[603px] min-h-[700px] md:min-h-auto md:-top-[3%]",
  close: cn(
    "top-[15px] right-[15px] md:-right-[82px] md:top-0 w-[55px] h-[55px] md:w-[62px] md:h-[62px]",
    "before:h-[21px] before:w-[3px] after:w-[21px] after:h-[3px] bg-main-modal",
  ),
};

const AccountSettingsModal = ({
  modalRootRef,
  onClose,
}: AccountSettingsModalProps) => {
  return (
    <Modal
      modalRootRef={modalRootRef}
      rootClass={styles.rootModal}
      closeItemClass={styles.close}
      onClose={onClose}
    >
      <div>accountSettingsModal</div>;
    </Modal>
  );
};

export default AccountSettingsModal;
