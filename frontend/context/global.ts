import { ImageResult } from "expo-image-manipulator";
import { createContext } from "react";

interface GlobalContextInterface {
  uuid: string;
  /** Set the username of the user. */
  setUuid: (username: string) => void;
  image: ImageResult | null;
  setImage: (img: ImageResult | null) => void;
}

export const GlobalContext = createContext<GlobalContextInterface>(null!);
