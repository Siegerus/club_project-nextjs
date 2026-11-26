"use client";

import { ReactNode, useEffect } from "react";

import { selectAgreementState, sessionSliceActions } from "@/entities/session";
import { useAppSelector, useAppDispatch } from "@/shared/lib";
import AdultAgreement from "./adult-agreement";

type SiteContentProps = {
  children: ReactNode;
  initialAgreeValue: boolean;
};

const SiteContent = ({ children, initialAgreeValue }: SiteContentProps) => {
  const isAgree = useAppSelector(selectAgreementState);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(sessionSliceActions.setAgreementState(initialAgreeValue));
  }, [dispatch, initialAgreeValue]);

  if (isAgree || initialAgreeValue) return children;

  return <AdultAgreement />;
};

export default SiteContent;
