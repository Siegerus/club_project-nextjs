import { AccountSettings } from "@/features/account-settings";
import { cn } from "@/shared/lib";

import AccountHelp from "./account-help";
import AccountSidebar from "./account-sidebar";

const styles = {
  root: cn(
    "flex flex-col xl:flex-row items-start justify-between",
    "pt-[10px] md:pt-[20px] pb-[56px] md:pb-[85px] xl:pb-[210px]",
  ),

  content: "w-full xl:max-w-[53.8%] mt-[10px] md:mt-[20px] xl:mt-0 xl:flex-1",
};

const AccountSection = () => {
  return (
    <section className={styles.root}>
      <AccountSidebar />
      <div className={styles.content}>
        <AccountSettings />
      </div>
      <AccountHelp />
    </section>
  );
};

export default AccountSection;
