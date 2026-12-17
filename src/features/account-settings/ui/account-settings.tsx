import AccountConfirmationCard from "./account-confirmation-card";
import AccountSettingsForm from "./account-settings-form";

const styles = {
  root: "flex w-full flex-col gap-[20px]",
};

const AccountSettings = () => {
  return (
    <div className={styles.root}>
      <AccountSettingsForm />
      <AccountConfirmationCard />
    </div>
  );
};

export default AccountSettings;
