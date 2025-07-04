import { Text, Button, View, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

import Fonts from '../styles/fonts';
import GlobalColours from '../styles/colours';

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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: GlobalColours.beige,
    padding: 20,
  },
  button: {
    width: '80%',
    padding: 15,
    marginVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: GlobalColours.green,
    fontSize: 16,
    fontWeight: '600',
  },
});
