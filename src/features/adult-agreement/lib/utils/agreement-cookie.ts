import {
  ADULT_AGREEMENT_COOKIE_KEY,
  ADULT_AGREEMENT_COOKIE_MAX_AGE,
} from "@/shared/lib/constants";

export const setAgreementCookie = (value: boolean) => {
  document.cookie = `${ADULT_AGREEMENT_COOKIE_KEY}=${encodeURIComponent(String(value))}; path=/; max-age=${ADULT_AGREEMENT_COOKIE_MAX_AGE}; samesite=lax; secure;`;
};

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
