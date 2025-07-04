import { StyleSheet, ScrollView, View } from "react-native";
import { useState } from "react";
import MultiDropdown from "@/components/MultiDropdown";
import Select from "@/components/Select";
import RecipeCard from "@/components/RecipeCard";

const DUMMY_DATA = [
  { label: "No Preference", value: "No Preference" },
  { label: "Italian", value: "Italian" },
  { label: "Chinese", value: "Chinese" },
  { label: "Indian", value: "Indian" },
];

export default function Find() {
  const [cuisine, setCuisine] = useState("No Preference");
  return (
    <View style={{ padding: 10 }}>
      <ScrollView horizontal>
        <Select
          value={cuisine}
          setValue={setCuisine}
          label="Cuisine"
          data={DUMMY_DATA}
        />
        <Select
          value={cuisine}
          setValue={setCuisine}
          label="Thing"
          data={DUMMY_DATA}
        />
        <Select
          value={cuisine}
          setValue={setCuisine}
          label="Cuisine"
          data={DUMMY_DATA}
        />
        <Select
          value={cuisine}
          setValue={setCuisine}
          label="Cuisine"
          data={DUMMY_DATA}
        />
        <Select
          value={cuisine}
          setValue={setCuisine}
          label="Cuisine"
          data={DUMMY_DATA}
        />
      </ScrollView>

      <RecipeCard />

      <MultiDropdown />
    </View>
  );
}
