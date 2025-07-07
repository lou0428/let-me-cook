import { Stack } from "expo-router";
import Header from "@/components/Header";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet } from "react-native";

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
    backgroundColor: "white",
  },
});
