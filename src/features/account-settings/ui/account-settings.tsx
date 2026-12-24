import AccountSettingsForm from "./account-settings-form";
import AccountSettingsOpenModal from "./account-settings-open-modal";

const styles = {
  root: "flex w-full flex-col gap-[20px]",
};

const AccountSettings = () => {
  return (
    <div className={styles.root}>
      <AccountSettingsForm />
      <AccountSettingsOpenModal />
    </div>
  );
};

export default AccountSettings;
