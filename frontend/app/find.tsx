import { StyleSheet, ScrollView, View } from "react-native";
import { useState } from "react";
import MultiDropdown from "@/components/MultiDropdown";
import RecipeCard from "@/components/RecipeCard";
import ButtonModal from "@/components/ButtonModal";

const CUISINES = ["Italian", "Chinese", "Indian", "Mexican", "Japanese"];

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

      <RecipeCard />
    </View>
  );
}
