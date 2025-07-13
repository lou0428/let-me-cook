import { ScanningResult } from "expo-camera";
import { createContext } from "react";

interface GlobalContextInterface {
  uuid: string;
  /** Set the username of the user. */
  setUuid: (username: string) => void;
  scanningResult: Promise<ScanningResult> | null;
  setScanningResult: (result: Promise<ScanningResult> | null) => void;
}

export const GlobalContext = createContext<GlobalContextInterface>(null!);
