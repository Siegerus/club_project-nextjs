export const SliceNameSpace = {
  Session: "session",
  Event: "events",
  Comments: "comments",
  User: "user",
} as const;

export const LoadingStatus = {
  Idle: "Idle",
  Loading: "Loading",
  Success: "Success",
  Failed: "Failed",
} as const;

export const AuthStatus = {
  Unknown: "Unknown",
  Auth: "Auth",
  NoAuth: "NoAuth",
} as const;

export const APIRoute = {
  Login: "/mocks/user/user.json",
  Logout: "/logout",
  Events: "/mocks/events/events.json",
  ActiveEvent: "/mocks/events/active-event.json",
  Comments: "/mocks/events/comments.json",
} as const;

export const UserMessage = {
  LoginEmpty: "Нет авторизации",
  LoginError: "Ошибка авторизации",
  LoginSuccess: "Вы успешно авторизовались",
  LoginFailed: "Неправильный логин или пароль",
  LoadingProgress: "Загрузка...",
  LoadingError: "Ошибка загрузки данных...",
  EmptyData: "Нет актуальных данных...",
} as const;

export const requestTimeout = 5000;

export const avatarPlaceholderPath = "/icons/user-avatar.svg";

export const ADULT_AGREEMENT_COOKIE_KEY = "adult-agree";
export const ADULT_AGREEMENT_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
