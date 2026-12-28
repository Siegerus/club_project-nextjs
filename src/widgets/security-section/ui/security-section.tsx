import { AccountSecurity } from "@/features/account-security";
import { ResetPassword } from "@/features/reset-password";

const SecuritySection = () => {
  return (
    <>
      <AccountSecurity passwordAction={<ResetPassword />} />
    </>
  );
};

export default SecuritySection;
