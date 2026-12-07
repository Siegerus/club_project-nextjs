"use client";

import { useCallback, useEffect } from "react";

import { useAppDispatch, useAppSelector } from "@/shared/lib";
import {
  eventSliceActions,
  selectEventsData,
  selectEventsError,
  selectEventsLoadingStatus,
} from "../event-slice";

export const useEvents = () => {
  const dispatch = useAppDispatch();

  const events = useAppSelector(selectEventsData);
  const status = useAppSelector(selectEventsLoadingStatus);
  const errorText = useAppSelector(selectEventsError);

  useEffect(() => {
    dispatch(eventSliceActions.getEventsData());
  }, [dispatch]);

  const reload = useCallback(() => {
    dispatch(eventSliceActions.getEventsData());
  }, [dispatch]);

  return { events, status, errorText, reload };
};
