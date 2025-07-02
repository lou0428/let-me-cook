import { Text, Button, View } from "react-native";
import { useRouter } from "expo-router";

interface HorizontalScrollRecipesProps {
  heading: string;
}

function HorizontalScrollRecipes({ heading }: HorizontalScrollRecipesProps) {
  return (
    <View>
      <Text>{heading}</Text>
    </View>
  );
}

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
      <Button onPress={() => router.push("/scan")} title="Scan" />
      <Button onPress={() => router.push("/find")} title="Find" />
    </View>
  );
}
