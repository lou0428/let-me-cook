import { Button, View } from "react-native";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Button onPress={() => router.push("/pantry")} title="Pantry" />
      <Button
        onPress={() => router.push("/add-ingredients")}
        title="Add Ingredients"
      />
      <Button onPress={() => router.push("/find")} title="Find" />
    </View>
  );
}
