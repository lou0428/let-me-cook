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
import GlobalColours from "@/styles/colours";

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
      <TouchableOpacity style={styles.profileSection}>
        <View style={{ marginLeft: 10 }}>
          <Text style={styles.usernameText}>Klaus</Text>
        </View>
      </TouchableOpacity>

      {/*Calorie Button */}
      <View style={styles.slider}>
        <ButtonModal title={`Calorie Range: ${calLow}-${calHigh} kcal`}>
          <Slider
            low={calLow}
            high={calHigh}
            setLow={setCalLow}
            setHigh={setCalHigh}
            min={1000}
            max={4000}
            step={200}
          />
        </ButtonModal>
      </View>

      {/*Cusine*/}
      <Text style={styles.heading}>Cuisines</Text>
      <View style={styles.dropdown}>
        <MultiSelectComponent
          selected={cuisines}
          setSelected={setCuisines}
          options={cuisineOptions}
        />
      </View>

      {/*Dietary */}
      <Text style={styles.heading}>Dietary Requirements</Text>
      <View style={styles.dropdown}>
        <MultiSelectComponent
          selected={dietary}
          setSelected={setDietary}
          options={dietaryOptions}
        />
      </View>

      {/*Cooking Appliances */}
      <Text style={styles.heading}>Cooking Appliances</Text>
      <View style={styles.dropdown}>
        <MultiSelectComponent
          selected={appliances}
          setSelected={setAppliances}
          options={appliancesOptions}
        />
      </View>

      {/* Cooking Time */}
      <View style={styles.slider}>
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
          />
        </ButtonModal>
      </View>

      <View style={styles.logoutButton}>
        <Button title="Logout" onPress={onLogout} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: GlobalColours.lightGreen,
    padding: 16,
    borderRadius: 16,
    width: '90%',
    alignSelf: 'center',
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  usernameText: {
    fontSize: 24,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 10,
  },
  dropdown: {
    borderRadius: 16,
    backgroundColor: GlobalColours.beige,
  },
  slider: {
    marginTop: 20,
    marginBottom: 10,
  },
  logoutButton: {
    marginTop: 20,
  }
});
