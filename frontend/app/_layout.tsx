import Header from "@/components/Header";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import GlobalColours from '../styles/colours';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerTitle: "Let Me Cook",
        headerShown: false,
      }}
      screenLayout={({ children }) => (
        <SafeAreaView style={styles.areaView}>
          <Header />
          {children}
        </SafeAreaView>
      )}
    />
  );
}

const styles = StyleSheet.create({
  areaView: {
    flex: 1,
    // This is the colour of top and bottom
    backgroundColor: GlobalColours.green,
  },
});
