// Base URL for the main (not CV) backend
export const BACKEND_URL = "http://let-me-cook.trussable.xyz:5151/v1";
export const CV_BACKEND_URL = "localhost:5555/v1";

export type Method = "GET" | "POST" | "PATCH" | "DELETE";

/**
 * Make an API request to the Storypath API.
 *
 * @param endpoint The API endpoint to call.
 * @param method The HTTP method to use.
 * @param uuid The UUID for authorization (get from logging in)
 * @param body The request body to send.
 * @returns The response from the API.
 * @throws An error if the HTTP response is not OK.
 */
export async function apiRequest<T>(
  endpoint: string,
  method: Method,
  uuid?: string,
  body?: object,
): Promise<T> {
  const options = {
    method,
    headers: {
      "Content-Type": "application/json", // Indicate that we are sending JSON data
      ...(uuid ? { Authorization: `Bearer ${uuid}` } : {}), // Include if given
    },
    body: body ? JSON.stringify(body) : null,
  };

  // Make the API request and check if the response is OK
  const response = await fetch(endpoint, options);

  if (!response.ok) {
    const info = await response.text();
    throw new Error(`HTTP error ${response.status}: ${info}`);
  }

  return await response.json();
}

/**
 * Retrieve all records from the given endpoint.
 *
 * @template T The type of the records to retrieve.
 * @param endpoint The API endpoint to retrieve records from.
 * @param uuid The UUID for authorization (get from logging in)
 * @returns A promise that resolves to an array of records.
 * @throws An error if the HTTP response is not OK.
 */
export async function read<T>(endpoint: string, uuid: string): Promise<T[]> {
  return await (await apiRequest(endpoint, "GET", uuid)).json();
}
