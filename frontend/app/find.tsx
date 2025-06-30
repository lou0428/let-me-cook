import { Button, Text, View } from "react-native";

export default function Find() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Find Ingredients</Text>
      <Button
        onPress={() => console.log("Find Ingredient")}
        title="Find Ingredient"
      />
    </View>
  );
}
