"use client";

import { AccountSecurity } from "@/features/account-security";
import { RecoveryPassword } from "@/features/recovery-password";

const SecuritySection = () => {
  return (
    <>
      <AccountSecurity
        passwordAction={({ onClose, modalRootRef }) => (
          <RecoveryPassword onClose={onClose} modalRootRef={modalRootRef} />
        )}
      />
    </>
  );
};

export default SecuritySection;
