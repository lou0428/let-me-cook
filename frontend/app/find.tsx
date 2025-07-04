import { StyleSheet, ScrollView, View, FlatList } from "react-native";
import { useState } from "react";
import RangeSlider from "react-native-sticky-range-slider";
import MultiDropdown from "@/components/MultiDropdown";
import RecipeCard from "@/components/RecipeCard";
import ButtonModal from "@/components/ButtonModal";
import { Recipe } from "@/api/types";
import Slider from "@/components/Slider";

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
  const [minDifficulty, setMinDifficulty] = useState(0);
  const [maxDifficulty, setMaxDifficulty] = useState(2);
  const [minCalories, setMinCalories] = useState(0);
  const [maxCalories, setMaxCalories] = useState(1000);
  const [minTime, setMinTime] = useState(0);
  const [maxTime, setMaxTime] = useState(180);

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

      <FlatList
        data={DUMMY_DATA}
        keyExtractor={(r) => r.id}
        renderItem={({ item }) => <RecipeCard recipe={item} />}
      />
    </View>
  );
}
