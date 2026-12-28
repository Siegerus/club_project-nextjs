"use client";

import { AccountSecurity } from "@/features/account-security";
import { ResetPassword } from "@/features/reset-password";

const SecuritySection = () => {
  return (
    <>
      <AccountSecurity
        passwordAction={({ onClose, modalRootRef }) => (
          <ResetPassword onClose={onClose} modalRootRef={modalRootRef} />
        )}
      />
    </>
  );
};

export default SecuritySection;
