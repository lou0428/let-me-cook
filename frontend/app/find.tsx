import { Recipe } from "@/api/types";
import ButtonModal from "@/components/ButtonModal";
import MultiDropdown from "@/components/MultiDropdown";
import RecipeCard from "@/components/RecipeCard";
import Slider from "@/components/Slider";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import GlobalColours from "../styles/colours";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { useNavigation } from "@react-navigation/native";
import { useGet } from "@/hooks/useApi";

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

const Thumb = (type: "high" | "low") => (
  <View
    style={[
      styles.thumb,
      { backgroundColor: type === "high" ? "pink" : GlobalColours.lightGreen },
    ]}
  />
);
const Rail = () => <View style={styles.rail} />;
const RailSelected = () => <View style={styles.railSelected} />;

export default function Find() {
  const [cuisines, setCuisines] = useState(CUISINES);
  const [minDifficulty, setMinDifficulty] = useState(0);
  const [maxDifficulty, setMaxDifficulty] = useState(2);
  const [minCalories, setMinCalories] = useState(0);
  const [maxCalories, setMaxCalories] = useState(1000);
  const [minTime, setMinTime] = useState(0);
  const [maxTime, setMaxTime] = useState(180);

  const { data, loading, error } = useGet<Recipe[]>("/recipes/search", []);

  // Map difficulty string to a number for filtering
  const difficultyMap: { [key: string]: number } = {
    Easy: 0,
    Medium: 1,
    Hard: 2,
  };
  const difficultyMapSlider = ["Easy", "Medium", "Hard"];

  // console.log("Selected cuisines:", cuisines);

  const navigation = useNavigation();

  // Filter recipes based on selected filters
  const filteredRecipes = data.filter(
    (recipe) =>
      (recipe.cuisine === "N/A" ||
        cuisines.length === 0 ||
        cuisines.includes(recipe.cuisine)) &&
      ((difficultyMap[recipe.difficulty] >= minDifficulty &&
        difficultyMap[recipe.difficulty] <= maxDifficulty) ||
        recipe.difficulty === "N/A") &&
      (recipe.calories === "N/A" ||
        (recipe.calories >= minCalories && recipe.calories <= maxCalories)) &&
      (recipe.time === "N/A" ||
        (recipe.time >= minTime && recipe.time <= maxTime))
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <MaterialIcons
          name="arrow-back-ios-new"
          size={30}
          color={GlobalColours.darkGreen}
          style={styles.backButton}
        />
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.headingText}>Find Recipes</Text>
      </View>

      <View style={styles.filtering}>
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
              renderLowValue={(value) => (
                <Text style={styles.sliderText}>
                  {difficultyMapSlider[value]}
                </Text>
              )}
              renderHighValue={(value) => (
                <Text style={styles.sliderText}>
                  {difficultyMapSlider[value]}
                </Text>
              )}
              style={styles.slider}
              renderThumb={Thumb}
              renderRail={Rail}
              renderRailSelected={RailSelected}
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
              renderLowValue={(value) => (
                <Text style={styles.sliderText}>{value}</Text>
              )}
              renderHighValue={(value) => (
                <Text style={styles.sliderText}>{value}</Text>
              )}
              style={styles.slider}
              renderThumb={Thumb}
              renderRail={Rail}
              renderRailSelected={RailSelected}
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
              renderLowValue={(value) => (
                <Text style={styles.sliderText}>{value}</Text>
              )}
              renderHighValue={(value) => (
                <Text style={styles.sliderText}>{value}</Text>
              )}
              style={styles.slider}
              renderThumb={Thumb}
              renderRail={Rail}
              renderRailSelected={RailSelected}
            />
          </ButtonModal>
        </ScrollView>

        <View style={styles.button}>
          <Ionicons
            name="trash-bin"
            size={30}
            color={GlobalColours.darkGreen}
            paddingRight={3}
            paddingLeft={3}
            onPress={() => {
              setCuisines(CUISINES); // Reset cuisines to all
              setMinDifficulty(0); // Reset difficulty
              setMaxDifficulty(2);
              setMinCalories(0); // Reset calories
              setMaxCalories(1000);
              setMinTime(0); // Reset time
              setMaxTime(180);
            }}
          />
        </View>
      </View>

      <FlatList
        data={filteredRecipes}
        keyExtractor={(r) => r.id}
        renderItem={({ item }) => <RecipeCard recipe={item} />}
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const THUMB_RADIUS = 10;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: GlobalColours.lightGreen,
    width: "90%",
    alignSelf: "center",
    borderRadius: 16,
  },
  header: {
    width: "90%",
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    justifyContent: "center",
  },
  headingText: {
    textAlign: "center",
    fontSize: 28,
    color: GlobalColours.darkGreen,
    fontWeight: "bold",
  },
  backButton: {
    position: "absolute",
    top: 5,
  },
  recipeContainer: {
    flex: 1,
  },
  filtering: {
    flexDirection: "row",
  },
  filterButtons: {
    padding: 5,
    height: 50,
  },
  button: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: 50,
    marginLeft: 5,
  },
  buttonText: {
    color: "black",
    fontSize: 15,
    fontWeight: "600",
  },
  slider: {
    margin: 20,
    paddingTop: 10,
  },
  sliderText: {
    textAlign: "left",
    color: "black",
    width: 80,
  },
  thumb: {
    width: THUMB_RADIUS * 2,
    height: THUMB_RADIUS * 2,
    borderRadius: THUMB_RADIUS,
    borderWidth: 3,
    borderColor: "black",
  },
  rail: {
    flex: 1,
    height: 3,
    borderRadius: 3,
    backgroundColor: GlobalColours.lightGreen,
  },
  railSelected: {
    height: 3,
    backgroundColor: GlobalColours.darkGreen,
  },
});
