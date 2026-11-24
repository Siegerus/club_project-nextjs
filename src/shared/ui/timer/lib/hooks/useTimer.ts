"use client";

import { useEffect, useCallback, useState } from "react";

import { useClient } from "@/shared/lib";
import { zeroTimeValues } from "../constants";
import type { TimeValue } from "../types";
import { targetValueValidate } from "../utils";

const useTimer = (deadline: string): TimeValue => {
  const targetDate = Date.parse(deadline);

  const getTimeObject = useCallback(() => {
    const difference = Math.max(targetDate - Date.now(), 0);
    const formatted = (num: number) => String(num).padStart(2, "0");

    return {
      seconds: formatted(Math.floor((difference / 1000) % 60)),
      minutes: formatted(Math.floor((difference / 1000 / 60) % 60)),
      hours: formatted(Math.floor((difference / 1000 / 60 / 60) % 24)),
      days: formatted(Math.floor(difference / 1000 / 60 / 60 / 24)),
    };
  }, [targetDate]);

  const [times, setTimes] = useState<TimeValue | null>(getTimeObject);
  const isClient = useClient();

  useEffect(() => {
    if (!isClient) return;

    const interval = setInterval(() => setTimes(getTimeObject()), 1000);

    return () => {
      clearInterval(interval);
    };
  }, [getTimeObject, isClient]);

  if (!targetValueValidate(deadline) || !isClient) return zeroTimeValues;

  return times ?? getTimeObject();
};

export default useTimer;

/**
 * Хук таймера обратного отсчёта до deadline.
 *
 * Пошаговый процесс работы:
 * 1. SSR / серверный рендер:
 *    - useClient() основан на useSyncExternalStore и на сервере возвращает false.
 *    - times инициализируется как null.
 *    - Срабатывает ранний return: при невалидном deadline или !isClient хук возвращает
 *      zeroTimeValues. Поэтому на сервере всегда отдаётся zeroTimeValues, а не null
 *      и не результат getTimeObject().
 *
 * 2. Гидратация в браузере:
 *    - Первый hydration-рендер использует серверный snapshot (isClient === false),
 *      чтобы HTML совпал с SSR-разметкой.
 *    - На этом этапе хук снова возвращает zeroTimeValues.
 *
 * 3. Первый клиентский рендер после гидратации:
 *    - useSyncExternalStore видит расхождение клиентского snapshot (true) с серверным
 *      и запускает повторный рендер.
 *    - isClient становится true, times всё ещё null.
 *    - При валидном deadline ранний return не срабатывает, и хук возвращает
 *      times ?? getTimeObject(), то есть актуально вычисленное время getTimeObject().
 *
 * 4. Дальнейшее тиканье на клиенте:
 *    - useEffect запускается, когда isClient === true.
 *    - setInterval каждую секунду вызывает setTimes(getTimeObject()).
 *    - После первого срабатывания интервала times перестаёт быть null, и хук
 *      начинает возвращать состояние times.
 *    - При размонтировании компонента interval очищается в cleanup-функции.
 *
 * Почему times изначально null, а не useState(getTimeObject):
 * - Реальное время нужно только на клиенте. null явно отделяет "значение ещё не
 *   установлено интервалом/клиентским рендером" от SSR/hydration-безопасного
 *   zeroTimeValues, который возвращается ранним return.
 * - Если инициализировать state через getTimeObject, вычисление выполнится во время
 *   инициализации рендера, но на SSR и hydration всё равно вернётся zeroTimeValues из-за
 *   раннего return. Это добавляет лишнее вычисление Date.now() и не меняет HTML.
 * - На первом клиентском рендере после гидратации times ?? getTimeObject() даёт свежее
 *   "текущее" значение именно в момент этого рендера, а не сохранённое ранее значение
 *   state. После замены на useState(getTimeObject) хук вернул бы уже сохранённое
 *   значение, которое может быть чуть старее. На практике разница обычно миллисекунды,
 *   но семантически это будет уже не «посчитать сейчас», а «взять из state».
 *   Оба варианта будут корректны.
 *   null здесь скорее делает намерение явным: «клиентское время ещё не активно»
 */
