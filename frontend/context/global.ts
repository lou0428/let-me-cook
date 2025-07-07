import { createContext } from "react";

interface GlobalContextInterface {
  uuid: string;
  /** Set the username of the user. */
  setUuid: (username: string) => void;
}

export const GlobalContext = createContext<GlobalContextInterface>(null!);
