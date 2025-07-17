import { Recipe } from "@/api/types";
import { Image, StyleSheet, Text, View } from "react-native";
import LinkView from "./LinkView";

interface Props {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: Props) {
  console.log(Object.keys(recipe));
  return (
    <LinkView href={`/recipe/${recipe.id}`} style={styles.card}>
      <Image style={styles.image} src={recipe.image_url} />
      <View>
        <Text style={styles.title}>{recipe.name}</Text>
        <Text>
          {recipe.cuisine} | {recipe.calories} Calories
        </Text>
        <Text>{recipe.time} minutes</Text>
        <Text>{recipe.difficulty}</Text>
      </View>
    </LinkView>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  card: {
    padding: 10,
    backgroundColor: "#f0f0f0",
    margin: 5,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    flexDirection: "row",
  },
  image: {
    width: 150,
    height: 100,
    borderRadius: 8,
    marginRight: 10,
  },
});
