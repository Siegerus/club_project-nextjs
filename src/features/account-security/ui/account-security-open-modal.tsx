import { useModal } from "@/shared/lib";
import { Modal } from "@/shared/ui";

type AccountSecurityOpenModalProps = { "": "" };

const styles = {
  button:
    "shrink-0 text-sm font-semibold leading-middle md:text-xl text-additional",
};

const AccountSecurityOpenModal = ({}: AccountSecurityOpenModalProps) => {
  const {
    isModalOpen,
    modalRootRef,
    toggleNodeRef,
    handleCloseModal,
    handleOpenModal,
  } = useModal();
  return (
    <>
      {/* {isModalOpen && } */}
      <button className={styles.button}>Изменить</button>
    </>
  );
};

export default AccountSecurityOpenModal;
