import React, { useContext, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import ButtonModal from "@/components/ButtonModal";
import MultiSelectComponent from "@/components/MultiDropdown";
import Slider from "@/components/Slider";
import { Button } from "react-native";
import { useApi } from "@/hooks/useApi";
import { setItemAsync } from "expo-secure-store";
import { GlobalContext } from "@/context/global";
import { useRouter } from "expo-router";

export default function UserProfile() {
  const router = useRouter();
  const { setUuid } = useContext(GlobalContext);
  const logout = useApi<undefined, void>("/user/logout", "POST");

  // Calorie Range
  const [calLow, setCalLow] = useState(1000);
  const [calHigh, setCalHigh] = useState(4000);

  //Cooking Time Range
  const [cookTimeLow, setCookTimeLow] = useState(10);
  const [cookTimeHigh, setcookTimeHigh] = useState(240);

  //MutliSelect States
  const [cuisines, setCuisines] = useState<string[]>([]);
  const [dietary, setDietary] = useState<string[]>([]);
  const [appliances, setAppliances] = useState<string[]>([]);

  async function onLogout() {
    try {
      await logout(undefined);
    } catch {
      console.log("Logout failed");
    }
    await setItemAsync("session_token", "");
    setUuid("");
    router.dismissTo("/");
  }

  const cuisineOptions = [
    "Italian",
    "Chinese",
    "Indian",
    "Mexican",
    "Japanese",
  ];
  const dietaryOptions = ["Vegetarian", "Vegan", "Dairy Free", "Gluten Free"];
  const appliancesOptions = ["Microwave", "Oven", "Airfryer", "Stove"];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity style={styles.ProfileSection}>
        <View style={{ marginLeft: 10 }}>
          <Text style={styles.Username}>Klaus</Text>
        </View>
      </TouchableOpacity>

      {/*Calorie Button */}
      <ButtonModal title={`Calorie Range: ${calLow}-${calHigh} kcal`}>
        <Slider
          low={calLow}
          high={calHigh}
          setLow={setCalLow}
          setHigh={setCalHigh}
          min={1000}
          max={4000}
          step={200}
          style={{ marginTop: 20 }}
        />
      </ButtonModal>

      {/*Cusine*/}
      <Text style={styles.Heading}>Cuisines</Text>
      <MultiSelectComponent
        selected={cuisines}
        setSelected={setCuisines}
        options={cuisineOptions}
      />

      {/*Dietary */}
      <Text style={styles.Heading}>Dietary Requirements</Text>
      <MultiSelectComponent
        selected={dietary}
        setSelected={setDietary}
        options={dietaryOptions}
      />

      {/*Cooking Appliances */}
      <Text style={styles.Heading}>Cooking Appliances</Text>
      <MultiSelectComponent
        selected={appliances}
        setSelected={setAppliances}
        options={appliancesOptions}
      />

      {/* Cooking Time */}
      <ButtonModal
        title={`Cooking Time: ${cookTimeLow}-${cookTimeHigh} minutes`}
      >
        <Slider
          low={cookTimeLow}
          high={cookTimeHigh}
          setLow={setCookTimeLow}
          setHigh={setcookTimeHigh}
          min={10}
          max={180}
          step={5}
          style={{ marginTop: 20 }}
        />
      </ButtonModal>

      <Button title="Logout" onPress={onLogout} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },

  ProfileSection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },

  icon: {},

  Username: {
    fontSize: 15,
    fontWeight: "bold",
  },

  JoinDate: {
    fontSize: 10,
    color: " #658cbb",
  },

  Heading: {
    marginVertical: 12,
    fontSize: 20,
    fontWeight: "bold",
  },
});
