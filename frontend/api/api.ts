// NOTE: I just copied this from an assignment so we need to change it

// Base URL for the Storypath RESTful API
const API_BASE_URL = "https://0b5ff8b0.uqcloud.net/api";

// JWT token for authorization
const JWT_TOKEN = "";

type Method = "GET" | "POST" | "PATCH" | "DELETE";

/**
 * Make an API request to the Storypath API.
 *
 * @param endpoint The API endpoint to call.
 * @param method The HTTP method to use.
 * @param body The request body to send.
 * @returns The response from the API.
 * @throws An error if the HTTP response is not OK.
 */
async function apiRequest(endpoint: string, method: Method, body?: object) {
  const options = {
    method,
    headers: {
      "Content-Type": "application/json", // Indicate that we are sending JSON data
      Authorization: `Bearer ${JWT_TOKEN}`, // Include the JWT token for authentication
    },
    body: body ? JSON.stringify(body) : null,
  };

  // Make the API request and check if the response is OK
  const response = await fetch(`${API_BASE_URL}${endpoint}`, options);

  if (!response.ok) {
    const info = await response.json();
    throw new Error(
      `HTTP error ${response.status}: ${info.message}. ${info.hint || ""}`,
    );
  }

  return response;
}

/**
 * Retrieve all records from the given endpoint.
 *
 * @template T The type of the records to retrieve.
 * @param endpoint The API endpoint to retrieve records from.
 * @returns A promise that resolves to an array of records.
 * @throws An error if the HTTP response is not OK.
 */
export async function read<T>(endpoint: string): Promise<T[]> {
  return await (await apiRequest(endpoint, "GET")).json();
}

/**
 * Create a new record in the given endpoint.
 *
 * @template T The type of the record to create.
 * @param endpoint The API endpoint to create the record in.
 * @param record The record to create.
 * @throws An error if the HTTP response is not OK.
 */
export async function create<T>(endpoint: string, record: Omit<T, "id">) {
  await apiRequest(endpoint, "POST", record);
}
