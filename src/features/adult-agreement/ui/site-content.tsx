"use client";

import { ReactNode, useEffect, useSyncExternalStore } from "react";

import { selectAgreementState, sessionSliceActions } from "@/entities/session";
import { useClient, STORAGE_AGREEMENT_KEY } from "@/shared/lib";
import { useAppSelector, useAppDispatch } from "@/shared/lib";
import AdultAgreement from "./adult-agreement";

type SiteContentProps = {
  children: ReactNode;
};

const SiteContent = ({ children }: SiteContentProps) => {
  const isAgree = useAppSelector(selectAgreementState);
  const dispatch = useAppDispatch();
  const isClient = useClient();

  useEffect(() => {
    const storageAgree = localStorage.getItem(STORAGE_AGREEMENT_KEY);
    if (storageAgree)
      dispatch(
        sessionSliceActions.setAgreementState(JSON.parse(`${storageAgree}`)),
      );
  }, [dispatch]);

  if (!isClient) return null;

  if (!isAgree) return <AdultAgreement />;

  return children;
};

export default SiteContent;
