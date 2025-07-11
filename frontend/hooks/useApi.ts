// NOTE: I just copied this from an assignment so we probably need to change it

import { useCallback, useContext, useState } from "react";
import {
  apiRequest,
  BACKEND_URL,
  CV_BACKEND_URL,
  Method,
  read,
} from "../api/api";
import { useFocusEffect } from "expo-router";
import { GlobalContext } from "@/context/global";

function useApiGeneral<T extends object | undefined, R>(
  endpoint: string,
  method: Method,
) {
  const { uuid } = useContext(GlobalContext);
  return (body: T) => apiRequest<R>(endpoint, method, uuid, body);
}

export function useApi<T extends object | undefined, R>(
  endpoint: string,
  method: Method = "GET",
) {
  return useApiGeneral<T, R>(BACKEND_URL + endpoint, method);
}

export function useCvApi<T extends object | undefined, R>(
  endpoint: string,
  method: Method = "GET",
) {
  return useApiGeneral<T, R>(CV_BACKEND_URL + endpoint, method);
}

/**
 * An error that occurred when trying to fetch data from the API.
 */
export interface FetchError {
  /** The endpoint that the error occurred on. */
  endpoint: string;
  /** The error message. */
  message: string;
}

/**
 * A hook to get data with an API call.
 * This function sets the loading and error states of the ApiContext.
 *
 * @template T The type of the data to fetch.
 * @param apiCall The function to call to get the data.
 * @param fallbackData The data to initially use before the API call succeeds.
 * @param endpoint The endpoint that the API call is for.
 *                 This is used to track errors.
 * @param dependencies The dependencies to watch for changes to refresh the data.
 * @returns The data and a function to refresh the data.
 */
function useApi2<T>(
  apiCall: () => Promise<T>,
  fallbackData: T,
  endpoint: string,
  dependencies: any[] = [],
) {
  let isActive = true; // For ignoring state updates when the component is unmounted

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<FetchError | null>(null);
  const [data, setData] = useState<T>(fallbackData);

  /** Refresh the data from the API. */
  async function refreshData() {
    try {
      setLoading(true);
      if (isActive) {
        setData(await apiCall());
      }
    } catch (err) {
      setError({ message: (err as Error).message, endpoint });
    } finally {
      setLoading(false);
    }
  }

  // TODO: maybe don't use this since it might've been specific to my assignment
  /* useFocusEffect is used instead of useEffect so that the particpant count
   * will update (this rerenders everytime you focus, not just when you first
   * load the page). */
  useFocusEffect(
    useCallback(() => {
      isActive = true;
      refreshData();

      return () => {
        isActive = false;
        setLoading(true);
      };
    }, dependencies),
  );

  return { data, refreshData, loading, error };
}

/**
 * A hook to get all records from an endpoint.
 *
 * @template T The type of the records to fetch.
 * @param endpoint The endpoint to fetch the records from.
 * @param dependencies The dependencies to watch for changes to refresh the data.
 * @returns The records and a function to refresh the records.
 *          The records are initially empty before the API call succeeds.
 */
export function useApiRead<T>(endpoint: string, dependencies: any[] = []) {
  return useApi<T[]>(() => read(endpoint), [], endpoint, dependencies);
}
