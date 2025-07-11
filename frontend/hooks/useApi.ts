import { useCallback, useContext, useState } from "react";
import { apiRequest, BACKEND_URL, CV_BACKEND_URL, Method } from "../api/api";
import { useFocusEffect } from "expo-router";
import { GlobalContext } from "@/context/global";

function useApiGeneral<T extends object | undefined, R>(
  endpoint: string,
  method: Method,
) {
  const { uuid } = useContext(GlobalContext);
  console.log(uuid);
  return (body: T) => apiRequest<R>(endpoint, method, uuid, body);
}

export function useApi<T extends object | undefined, R>(
  endpoint: string,
  method: Method,
) {
  return useApiGeneral<T, R>(BACKEND_URL + endpoint, method);
}

export function useCvApi<T extends object | undefined, R>(endpoint: string) {
  return useApiGeneral<T, R>(CV_BACKEND_URL + endpoint, "POST");
}

/**
 * A hook to get data with an API call.
 * This function sets the loading and error states of the ApiContext.
 *
 * @template T The type of the data to fetch.
 * @param fallbackData The data to initially use before the API call succeeds.
 * @param endpoint The endpoint that the API call is for (from the normal backend).
 * @returns The data and a function to refresh the data.
 */
export function useGet<T>(endpoint: string, fallbackData: T) {
  let isActive = true; // For ignoring state updates when the component is unmounted

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const request = useApi<undefined, T>(endpoint, "GET");
  const [data, setData] = useState<T>(fallbackData);

  /** Refresh the data from the API. */
  async function refreshData() {
    try {
      setLoading(true);
      if (isActive) {
        setData(await request(undefined));
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  /* useFocusEffect is used instead of useEffect so this rerenders everytime you focus,
   * not just when you first load the page. */
  useFocusEffect(
    useCallback(() => {
      isActive = true;
      refreshData();

      return () => {
        isActive = false;
        setLoading(true);
      };
    }, []),
  );

  return { data, refreshData, loading, error };
}
