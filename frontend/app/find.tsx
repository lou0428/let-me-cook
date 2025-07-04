import { StyleSheet, ScrollView, View, FlatList } from "react-native";
import { useState } from "react";
import MultiDropdown from "@/components/MultiDropdown";
import RecipeCard from "@/components/RecipeCard";
import ButtonModal from "@/components/ButtonModal";
import { Recipe } from "@/api/types";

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
  return (
    <View style={{ padding: 10 }}>
      <ScrollView horizontal>
        <ButtonModal title="Cuisine">
          <MultiDropdown
            selected={cuisines}
            setSelected={setCuisines}
            options={CUISINES}
          />
        </ButtonModal>
        <ButtonModal title="Difficulty" />
      </ScrollView>

      <FlatList
        data={DUMMY_DATA}
        keyExtractor={(r) => r.id}
        renderItem={({ item }) => <RecipeCard recipe={item} />}
      />
    </View>
  );
}
