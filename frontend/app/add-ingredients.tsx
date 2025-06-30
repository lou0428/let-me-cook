import { Button, Text, View } from "react-native";

export default function AddIngredients() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Add Ingredients</Text>
      <Button
        onPress={() => console.log("Add Ingredient")}
        title="Add Ingredient"
      />
    </View>
  );
}
