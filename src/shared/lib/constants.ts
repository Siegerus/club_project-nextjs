export const SliceNameSpace = {
  Session: "session",
  Event: "events",
  Comments: "comments",
} as const;

export const LoadingStatus = {
  Idle: "Idle",
  Loading: "Loading",
  Success: "Success",
  Failed: "Failed",
} as const;

export const APIRoute = {
  Login: "/login",
  Logout: "/logout",
  Events: "/mocks/events/events.json",
  ActiveEvent: "/mocks/events/active-event.json",
  Comments: "/mocks/events/comments.json",
} as const;

export const UserMessage = {
  LoginError: "Ошибка авторизации",
  LoginSuccess: "Вы успешно авторизовались",
  LoginFailed: "Неправильный логин или пароль",
  LoadingProgress: "Загрузка...",
  LoadingError: "Ошибка загрузки данных...",
  EmptyData: "Нет актуальных данных...",
} as const;

export const requestTimeout = 5000;

export const STORAGE_AGREEMENT_KEY = "adult-agree";
