import { Recipe } from "@/api/types";
import ButtonModal from "@/components/ButtonModal";
import LinkView from "@/components/LinkView";
import MultiDropdown from "@/components/MultiDropdown";
import RecipeCard from "@/components/RecipeCard";
import Slider from "@/components/Slider";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { FlatList, ScrollView, StyleSheet, View } from "react-native";
import GlobalColours from "../styles/colours";

const CUISINES = [
  "Italian",
  "Chinese",
  "Indian",
  "Mexican",
  "Japanese",
  "French",
];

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
    name: "Pasta",
    id: "2",
    cuisine: "Italian",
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
  {
    name: "Raw Egg",
    id: "6",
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
    id: "7",
    cuisine: "French",
    calories: 100,
    cookware: 2,
    difficulty: "Easy",
    cooking_time: 0,
    image:
      "https://www.australianeggs.org.au/assets/tiles/eggs-on-plate__FocusFillWyIwLjAwIiwiMC4wMCIsMTIwMCw2Mjhd.png",
  },
];

export default function Find() {
  const [cuisines, setCuisines] = useState(CUISINES);
  const [minDifficulty, setMinDifficulty] = useState(0);
  const [maxDifficulty, setMaxDifficulty] = useState(2);
  const [minCalories, setMinCalories] = useState(0);
  const [maxCalories, setMaxCalories] = useState(1000);
  const [minTime, setMinTime] = useState(0);
  const [maxTime, setMaxTime] = useState(180);

  // Map difficulty string to a number for filtering
  const difficultyMap: { [key: string]: number } = { "Easy": 0, "Medium": 1, "Hard": 2 };

  console.log("Selected cuisines:", cuisines);

  // Filter recipes based on selected filters
  const filteredRecipes = DUMMY_DATA.filter(recipe =>
    (cuisines.length === 0 || cuisines.includes(recipe.cuisine)) &&
    difficultyMap[recipe.difficulty] >= minDifficulty &&
    difficultyMap[recipe.difficulty] <= maxDifficulty &&
    recipe.calories >= minCalories &&
    recipe.calories <= maxCalories &&
    recipe.cooking_time >= minTime &&
    recipe.cooking_time <= maxTime
  );

  return (
    <View style={{ padding: 15 }}>
      <ScrollView horizontal style={styles.filterButtons}>
        <ButtonModal title="Cuisine">
          <MultiDropdown
            selected={cuisines}
            setSelected={setCuisines}
            options={CUISINES}
          />
        </ButtonModal>
        <ButtonModal title="Difficulty">
          <Slider
            min={0}
            max={2}
            step={1}
            low={minDifficulty}
            high={maxDifficulty}
            setLow={setMinDifficulty}
            setHigh={setMaxDifficulty}
          />
        </ButtonModal>
        <ButtonModal title="Calories">
          <Slider
            min={0}
            max={1000}
            step={50}
            low={minCalories}
            high={maxCalories}
            setLow={setMinCalories}
            setHigh={setMaxCalories}
          />
        </ButtonModal>
        <ButtonModal title="Time">
          <Slider
            min={0}
            max={180}
            step={5}
            low={minTime}
            high={maxTime}
            setLow={setMinTime}
            setHigh={setMaxTime}
          />
        </ButtonModal>
      </ScrollView>
      <LinkView
        style={[styles.button, { backgroundColor: GlobalColours.darkGreen }]}
        href="/pantry"
      >
        <Ionicons
            name="nutrition"
            size={34}
            color= "beige"
            paddingRight= {5}
        />
        <Text style={styles.buttonText}>Pantry</Text>
      </LinkView>
      <FlatList
        data={filteredRecipes}
        keyExtractor={(r) => r.id}
        renderItem={({ item }) => <RecipeCard recipe={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  filterButtons: {
    padding: 5,
  },
  button: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: GlobalColours.beige,
    fontSize: 18,
    fontWeight: "600",
  },
});
