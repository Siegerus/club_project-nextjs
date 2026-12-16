import AccountHelp from "./account-help";
import AccountSidebar from "./account-sidebar";

const styles = {
  root: "flex flex-col md:flex-row items-start justify-between pt-[20px]",
};

const AccountSection = () => {
  return (
    <section className={styles.root}>
      <AccountSidebar />
      <div className=""></div>
      <AccountHelp />
    </section>
  );
};

export default AccountSection;
