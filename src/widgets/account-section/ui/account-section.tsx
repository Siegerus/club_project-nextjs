import AccountHelp from "./account-help";
import AccountSidebar from "./account-sidebar";

const styles = {
  root: "flex flex-col xl:flex-row items-start justify-between pt-[10px] md:pt-[20px]",
};

const AccountSection = () => {
  return (
    <section className={styles.root}>
      <AccountSidebar />
      <div className="mt-[10px] md:mt-[20px] lg:mt-0 "></div>
      <AccountHelp />
    </section>
  );
};

export default AccountSection;
