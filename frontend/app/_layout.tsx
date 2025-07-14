import Header from "@/components/Header";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { GlobalContext } from "@/context/global";
import { useState } from "react";

import GlobalColours from "../styles/colours";
import { ImageResult } from "expo-image-manipulator";

export default function RootLayout() {
  const [uuid, setUuid] = useState("");
  const [image, setImage] = useState<ImageResult | null>(null);

  return (
    <GlobalContext.Provider value={{ uuid, setUuid, image, setImage }}>
      <Stack
        screenOptions={{ headerShown: false }}
        screenLayout={({ children }) => (
          <SafeAreaView style={styles.areaView}>
            <Header />
            {children}
          </SafeAreaView>
        )}
      />
    </GlobalContext.Provider>
  );
}

const styles = StyleSheet.create({
  areaView: {
    flex: 1,
    // This is the colour of top and bottom
    backgroundColor: GlobalColours.green,
  },
});
