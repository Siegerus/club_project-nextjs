import AccountSecurityDetails from "./account-security-details";
import AccountSecurityLoginMethods from "./account-security-login-methods";
import AccountSecurityVerifyingMethods from "./account-security-verifying-methods";

const styles = {
  root: "flex w-full flex-col gap-[10px] md:gap-[20px]",
};

const AccountSecurity = () => {
  return (
    <div className={styles.root}>
      <AccountSecurityDetails />
      <AccountSecurityLoginMethods />
      {/* <AccountSecurityVerifyingMethods /> */}
    </div>
  );
};

export default AccountSecurity;
