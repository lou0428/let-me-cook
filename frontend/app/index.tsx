import {
  TouchableOpacity,
  View,
  StyleSheet,
  Text,
  FlatList,
} from "react-native";
import { useRouter } from "expo-router";
import Fonts from "../styles/fonts";
import GlobalColours from "../styles/colours";
import { Recipe } from "@/api/types";

const DUMMY_DATA: Recipe[] = [
  {
    name: "Raw Egg",
    id: "1",
    cuisine: "French",
    calories: 100,
    cookware: 2,
    difficulty: "Easy",
    cooking_time: 0,
  },
  {
    name: "Raw Egg",
    id: "2",
    cuisine: "French",
    calories: 100,
    cookware: 2,
    difficulty: "Easy",
    cooking_time: 0,
  },
  {
    name: "Raw Egg",
    id: "3",
    cuisine: "French",
    calories: 100,
    cookware: 2,
    difficulty: "Easy",
    cooking_time: 0,
  },
  {
    name: "Raw Egg",
    id: "4",
    cuisine: "French",
    calories: 100,
    cookware: 2,
    difficulty: "Easy",
    cooking_time: 0,
  },
  {
    name: "Raw Egg",
    id: "5",
    cuisine: "French",
    calories: 100,
    cookware: 2,
    difficulty: "Easy",
    cooking_time: 0,
  },
];

function RecipeCard({ recipe }: { recipe: Recipe }) {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/recipe/${recipe.id}`)}
    >
      <Text>{recipe.name}</Text>
    </TouchableOpacity>
  );
}

interface HorizontalScrollRecipesProps {
  heading: string;
  recipes: Recipe[];
}

function HorizontalScrollRecipes({
  heading,
  recipes,
}: HorizontalScrollRecipesProps) {
  return (
    <View>
      <Text style={styles.heading}>{heading}</Text>
      <FlatList
        data={recipes}
        keyExtractor={(r) => r.id}
        renderItem={(r) => <RecipeCard recipe={r.item} />}
        horizontal={true}
      />
    </View>
  );
}

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <HorizontalScrollRecipes heading="Suggested" recipes={DUMMY_DATA} />
      <HorizontalScrollRecipes heading="Recent" recipes={DUMMY_DATA} />

      <TouchableOpacity
        style={[styles.button, { backgroundColor: GlobalColours.beige }]}
        onPress={() => router.push("/pantry")}
      >
        <Text style={styles.buttonText}>Pantry</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: GlobalColours.beige }]}
        onPress={() => router.push("/scan")}
      >
        <Text style={styles.buttonText}>Scan</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: GlobalColours.beige }]}
        onPress={() => router.push("/find")}
      >
        <Text style={styles.buttonText}>Find</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: "center",
    // alignItems: "center",
    backgroundColor: GlobalColours.beige,
    padding: 20,
  },
  button: {
    width: "100%",
    padding: 15,
    marginVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    // justifyContent: "center",
  },
  buttonText: {
    color: GlobalColours.green,
    fontSize: 16,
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
});
