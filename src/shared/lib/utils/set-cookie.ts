type SetCookieOptions = {
  path?: string;
  maxAge?: number;
  sameSite?: "Lax" | "Strict" | "None";
  secure?: boolean;
};

export const setCookie = (
  name: string,
  value: string,
  options: SetCookieOptions = {},
) => {
  const { path = "/", maxAge, sameSite = "Lax", secure = true } = options;

  let cookie = `${name}=${encodeURIComponent(value)}; path=${path}; samesite=${sameSite}`;

  if (maxAge !== undefined) {
    cookie += `; max-age=${maxAge}`;
  }

  if (secure) {
    cookie += "; secure";
  }

  document.cookie = cookie;
};
