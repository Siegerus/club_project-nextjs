import { ReactNode, RefObject } from "react";

import AccountSecurityDetails from "./account-security-details";
import AccountSecurityLoginMethods from "./account-security-login-methods";
import AccountSecurityVerifyingMethods from "./account-security-verifying-methods";

type AccountSecurityProps = {
  passwordAction?: (props: {
    onClose: () => void;
    modalRootRef: RefObject<HTMLDivElement | null>;
  }) => ReactNode;
};

const styles = {
  root: "flex w-full flex-col gap-[10px] md:gap-[20px]",
};

const AccountSecurity = ({ passwordAction }: AccountSecurityProps) => {
  return (
    <div className={styles.root}>
      <AccountSecurityDetails />
      <AccountSecurityLoginMethods passwordAction={passwordAction} />
      {/* <AccountSecurityVerifyingMethods /> */}
    </div>
  );
};

export default AccountSecurity;
