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
import { GlobalContext } from "@/context/global";
import { useApi, useGet } from "@/hooks/useApi";
import { UserFull } from "@/api/types";
import GlobalColours from "@/styles/colours";
import { useNavigation } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { setItemAsync } from "expo-secure-store";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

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

export default function UserProfile() {
  const router = useRouter();
  const { setUuid } = useContext(GlobalContext);
  const logout = useApi<undefined, void>("/user/logout", "POST");
  const { data, error } = useGet<UserFull | null>("/user", null);

  console.warn(error);
  const navigation = useNavigation();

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
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <MaterialIcons
          name="arrow-back-ios-new"
          size={30}
          color={GlobalColours.darkGreen}
          style={styles.backButton}
        />
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.headingText}>Profile</Text>
      </View>

      <TouchableOpacity style={styles.profileSection}>
        <View style={styles.profileSection}>
          <MaterialIcons
            name="account-circle"
            size={58}
            color={GlobalColours.darkGreen}
            style={styles.accountIcon}
          />
          <Text style={styles.usernameText}>{data?.name}</Text>
        </View>
      </TouchableOpacity>

      {/*Calorie Button */}
      <View style={styles.sliderView}>
        <ButtonModal title={`Calorie Range: ${calLow}-${calHigh} kcal`}>
          <Slider
            low={calLow}
            high={calHigh}
            setLow={setCalLow}
            setHigh={setCalHigh}
            min={1000}
            max={4000}
            step={200}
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
      <View style={styles.sliderView}>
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
      </View>

      <View style={styles.logoutSection}>
        <TouchableOpacity onPress={onLogout}>
          <View style={styles.logoutButton}>
            <Text style={styles.logoutText}>Logout</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const THUMB_RADIUS = 10;

const styles = StyleSheet.create({
  container: {
    backgroundColor: GlobalColours.lightGreen,
    padding: 16,
    borderRadius: 16,
    width: "90%",
    alignSelf: "center",
  },
  header: {
    width: "90%",
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    marginTop: 0,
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
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  accountIcon: {
    marginRight: 10,
  },
  usernameText: {
    fontWeight: "bold",
    fontSize: 24,
    textAlign: "center",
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
  sliderView: {
    marginTop: 20,
    marginBottom: 10,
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
  logoutSection: {
    marginTop: 20,
  },
  logoutButton: {
    backgroundColor: GlobalColours.darkGreen,
    borderRadius: 16,
    alignItems: "center",
    textAlign: "center",
    width: "100%",
    paddingTop: 10,
    paddingBottom: 10,
  },
  logoutText: {
    color: GlobalColours.beige,
    fontWeight: "bold",
    fontSize: 18,
  },
});
