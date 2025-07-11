import { Recipe, RecipeResponse } from "@/api/types";
import LinkView from "@/components/LinkView";
import Ionicons from "@expo/vector-icons/Ionicons";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import GlobalColours from "../styles/colours";
import { useGet } from "@/hooks/useApi";

const DUMMY_DATA: Recipe[] = [
  {
    name: "Raw Egg",
    id: "1",
    cuisine: "French",
    calories: 100,
    cookware: 2,
    difficulty: "Easy",
    cooking_time: 0,
    image:
      "https://www.australianeggs.org.au/assets/tiles/eggs-on-plate__FocusFillWyIwLjAwIiwiMC4wMCIsMTIwMCw2Mjhd.png",
  },
  {
    name: "Raw Egg",
    id: "2",
    cuisine: "French",
    calories: 100,
    cookware: 2,
    difficulty: "Easy",
    cooking_time: 0,
    image:
      "https://www.australianeggs.org.au/assets/tiles/eggs-on-plate__FocusFillWyIwLjAwIiwiMC4wMCIsMTIwMCw2Mjhd.png",
  },
  {
    name: "Raw Egg",
    id: "3",
    cuisine: "French",
    calories: 100,
    cookware: 2,
    difficulty: "Easy",
    cooking_time: 0,
    image:
      "https://www.australianeggs.org.au/assets/tiles/eggs-on-plate__FocusFillWyIwLjAwIiwiMC4wMCIsMTIwMCw2Mjhd.png",
  },
  {
    name: "Raw Egg",
    id: "4",
    cuisine: "French",
    calories: 100,
    cookware: 2,
    difficulty: "Easy",
    cooking_time: 0,
    image:
      "https://www.australianeggs.org.au/assets/tiles/eggs-on-plate__FocusFillWyIwLjAwIiwiMC4wMCIsMTIwMCw2Mjhd.png",
  },
  {
    name: "Raw Egg",
    id: "5",
    cuisine: "French",
    calories: 100,
    cookware: 2,
    difficulty: "Easy",
    cooking_time: 0,
    image:
      "https://www.australianeggs.org.au/assets/tiles/eggs-on-plate__FocusFillWyIwLjAwIiwiMC4wMCIsMTIwMCw2Mjhd.png",
  },
];

const NO_RECIPES = {
  recipes: [],
};

function RecipePreview({ recipe }: { recipe: Recipe }) {
  return (
    <LinkView style={styles.card} href={`/recipe/${recipe.id}`}>
      <Image src={recipe.image} style={styles.previewImage} />
      <Text style={styles.previewText}>{recipe.name}</Text>
    </LinkView>
  );
}

interface HorizontalScrollRecipesProps {
  heading: string;
  recipeEndpoint: string;
}

function HorizontalScrollRecipes({
  heading,
  recipeEndpoint,
}: HorizontalScrollRecipesProps) {
  const { data, loading, error } = useGet<RecipeResponse>(
    recipeEndpoint,
    NO_RECIPES,
  );

  if (loading) {
    return <Text>Loading...</Text>;
  }

  if (error) {
    return <Text>Error: {error}</Text>;
  }

  return (
    <View>
      <Text style={styles.heading}>{heading}</Text>
      <FlatList
        data={data.recipes}
        keyExtractor={(r) => r.id}
        renderItem={(r) => <RecipePreview recipe={r.item} />}
        horizontal={true}
      />
    </View>
  );
}

export default function Home() {
  return (
    <View style={styles.container}>
      <HorizontalScrollRecipes
        heading="Suggested"
        recipeEndpoint="/recipes/recommendations"
      />
      <HorizontalScrollRecipes
        heading="Recent"
        recipeEndpoint="/recipes/recent"
      />

      <LinkView
        style={[styles.button, { backgroundColor: GlobalColours.darkGreen }]}
        href="/pantry"
      >
        <Ionicons
          name="nutrition"
          size={26}
          color={GlobalColours.lightGreen}
          style={styles.buttonIcon}
        />
        <Text style={styles.buttonText}>Pantry</Text>
      </LinkView>

      <LinkView
        style={[styles.button, { backgroundColor: GlobalColours.darkGreen }]}
        href="/scan"
      >
        <Ionicons
          name="camera"
          size={26}
          color={GlobalColours.lightGreen}
          style={styles.buttonIcon}
        />
        <Text style={styles.buttonText}>Scan</Text>
      </LinkView>

      <LinkView
        style={[styles.button, { backgroundColor: GlobalColours.darkGreen }]}
        href="/find"
      >
        <Ionicons
          name="search"
          size={26}
          color={GlobalColours.lightGreen}
          style={styles.buttonIcon}
        />
        <Text style={styles.buttonText}>Find</Text>
      </LinkView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalColours.beige,
    padding: 20,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    padding: 10,
    marginVertical: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: GlobalColours.green,
    fontSize: 20,
    fontWeight: "600",
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
  },
  card: {
    backgroundColor: GlobalColours.white,
    padding: 10,
    borderRadius: 8,
    margin: 5,
    width: 150,
    height: 100,
  },
  previewImage: {
    flex: 1,
  },
  previewText: {
    width: "100%",
    textAlign: "center",
  },
  buttonIcon: {
    marginRight: 10,
  },
});
