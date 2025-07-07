import { useLocalSearchParams } from "expo-router";
import { Text, View, StyleSheet, Image, FlatList, Button } from "react-native";

import recipeImage from "../../assets/images/recipe_images/rawEggRecipeImg.png";

import Fonts from "../../styles/fonts";
import GlobalColours from "../../styles/colours";
import { RecipeFull } from "@/api/types";

const DUMMY_DATA: RecipeFull = {
  name: "Raw Egg",
  id: "1",
  cuisine: "French",
  calories: 100,
  cookware: 2,
  difficulty: "Easy",
  cooking_time: 0,
  image:
    "https://www.australianeggs.org.au/assets/tiles/eggs-on-plate__FocusFillWyIwLjAwIiwiMC4wMCIsMTIwMCw2Mjhd.png",
  ingredients: [{ name: "Egg", quantity: 1 }],
  description: "A simple recipe for a raw egg dish.",
  instructions: "Crack the egg into a bowl. Enjoy the raw egg.",
};

export default function RecipePage() {
  const { id } = useLocalSearchParams();
  const recipe = DUMMY_DATA;

  return (
    <View style={styles.container}>
      <Image source={recipeImage} style={{ width: 200, height: 200 }} />

      <Text style={styles.heading}>{recipe.name}</Text>

      <Text style={styles.heading}>Ingredients</Text>
      <View>
        <FlatList
          data={recipe.ingredients}
          keyExtractor={(item) => item.name}
          renderItem={(item) => (
            <Text>
              {item.item.name} x{item.item.quantity}
            </Text>
          )}
        />
      </View>
      <Text style={styles.heading}>Directions</Text>
      <Text>{recipe.instructions}</Text>

      <Button title="Finished!" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalColours.lightGreen,
    padding: 10,
  },
  heading: {
    fontFamily: Fonts.titleBold,
    fontSize: 24,
    marginBottom: 10,
  },
});
