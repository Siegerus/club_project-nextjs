import { ADULT_AGREEMENT_COOKIE_KEY } from "@/shared/lib/constants";

export const getAgreementCookie = (): boolean | null => {
  if (typeof document === "undefined") return null;

  const cookies = document.cookie ? document.cookie.split("; ") : [];

  let targetCookie: string | null = null;

  for (const item of cookies) {
    if (item.startsWith(`${ADULT_AGREEMENT_COOKIE_KEY}=`)) {
      targetCookie = item;
      break;
    }
  }
  const result = targetCookie
    ? decodeURIComponent(
        targetCookie.slice(`${ADULT_AGREEMENT_COOKIE_KEY}=`.length),
      )
    : null;

  switch (result) {
    case "true":
      return true;

    case "false":
      return false;

    default:
      return null;
  }
};
